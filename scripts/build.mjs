// Adapted from flyhero/antumi-plugins scripts/build.mjs and scripts/plugin-package.mjs
// for this standalone ZenTao plugin. Distributed under Apache-2.0.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PluginManifest } from '@antumi/plugin-sdk'
import { build } from 'esbuild'
import { zipSync } from 'fflate'

const root = fileURLToPath(new URL('../', import.meta.url))
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))
const rawManifest = JSON.parse(await readFile(path.join(root, 'manifest.json'), 'utf8'))
const manifest = PluginManifest.parse(rawManifest)

function droppedFields(raw, parsed, at = '') {
  if (Array.isArray(raw)) {
    return Array.isArray(parsed)
      ? raw.flatMap((item, index) => droppedFields(item, parsed[index], `${at}[${index}]`))
      : [at]
  }
  if (!raw || typeof raw !== 'object') return []
  if (!parsed || typeof parsed !== 'object') return [at]
  return Object.keys(raw).flatMap((key) => {
    const field = at ? `${at}.${key}` : key
    return Object.hasOwn(parsed, key) ? droppedFields(raw[key], parsed[key], field) : [field]
  })
}

async function bundledLicenses(inputs) {
  const packageDirectories = new Set()
  for (const input of Object.keys(inputs)) {
    const packageDirectory = /^(?:.*\/)?node_modules\/(?:@[^/]+\/)?[^/]+/.exec(input)?.[0]
    if (packageDirectory) packageDirectories.add(packageDirectory)
    if (input.startsWith('vendor/antumi-plugin-sdk/')) packageDirectories.add('vendor/antumi-plugin-sdk')
  }
  const licenses = await Promise.all([...packageDirectories].sort().map(async (key) => {
    const directory = path.join(root, key)
    const { name, version } = JSON.parse(await readFile(path.join(directory, 'package.json'), 'utf8'))
    const names = (await readdir(directory)).filter((file) => /^(?:licen[cs]e|notice|copying)(?:\.[a-z0-9]+)?$/i.test(file)).sort()
    if (!names.length) throw new Error(`No license files found for bundled dependency ${name}@${version}`)
    const contents = await Promise.all(names.map((file) => readFile(path.join(directory, file), 'utf8')))
    return `${name}@${version}\n\n${contents.map((text) => text.trimEnd()).join('\n\n')}\n`
  }))
  return licenses.join('\n---\n\n')
}

const lost = droppedFields(rawManifest, manifest)
if (lost.length) throw new Error(`The SDK does not recognize manifest fields ${lost.join(', ')}`)
if (pkg.version !== manifest.version) throw new Error('Package and manifest versions must match')
if (manifest.entry?.main !== 'main.mjs') throw new Error('Expected main.mjs entry')
if (manifest.icon?.file !== 'icon.png') throw new Error('Expected icon.png')
const icon = await readFile(path.join(root, 'icon.png'))
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
if (icon.length > 16 * 1024 || !icon.subarray(0, pngSignature.length).equals(pngSignature)) {
  throw new Error('Expected a PNG icon of at most 16 KiB')
}

const bundle = await build({
  absWorkingDir: root,
  entryPoints: ['src/main.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  metafile: true,
  write: false,
})
const files = {
  'manifest.json': Buffer.from(JSON.stringify(manifest, null, 2) + '\n'),
  'main.mjs': bundle.outputFiles[0].contents,
  'icon.png': icon,
  LICENSE: await readFile(path.join(root, 'LICENSE')),
  NOTICE: await readFile(path.join(root, 'NOTICE')),
  'THIRD-PARTY-LICENSES.txt': Buffer.from(await bundledLicenses(bundle.metafile.inputs)),
}
const artifact = path.join(root, 'dist/plugin')
await mkdir(artifact, { recursive: true })
await Promise.all(Object.entries(files).map(([name, bytes]) => writeFile(path.join(artifact, name), bytes)))
const archive = `dist/${pkg.name}-${pkg.version}.zip`
await writeFile(path.join(root, archive), zipSync(files, { mtime: new Date(1980, 0, 1) }))
console.log(`Built ${archive}`)
