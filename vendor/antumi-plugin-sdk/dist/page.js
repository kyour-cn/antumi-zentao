// ../protocol/src/translation-chain.ts
function translationChain(language) {
  const base = language.split("-")[0] || language;
  const chain = [language];
  if (base !== language) chain.push(base);
  if (base !== "zh" && !chain.includes("en")) chain.push("en");
  return chain;
}
function pickText(texts, locale) {
  for (const tag of translationChain(locale)) {
    const own = Object.hasOwn(texts, tag) ? texts[tag] : void 0;
    if (own !== void 0) return own;
  }
  return texts.en;
}

// src/page-bridge.ts
var EVENT_ANSWER_MS = 3e3;
var MAX_EVENT_NAMES = 14;
function record(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function theme(value) {
  return record(value) && (value.scheme === "light" || value.scheme === "dark") && record(value.variables) && Object.entries(value.variables).every(([key, value2]) => key.length <= 64 && typeof value2 === "string" && value2.length <= 500);
}
function pageFile(value) {
  return record(value) && typeof value.name === "string" && typeof value.extension === "string" && typeof value.size === "number" && typeof value.modifiedAt === "number" && value.bytes instanceof ArrayBuffer;
}
function hostMessage(value) {
  if (!record(value) || typeof value.antumiPluginPage !== "string") return false;
  switch (value.kind) {
    case "init":
      return theme(value.theme) && (value.locale === "zh-CN" || value.locale === "en") && (value.language === void 0 || typeof value.language === "string" && value.language.length > 0 && value.language.length <= 64) && Object.hasOwn(value, "state");
    case "theme":
      return theme(value.theme);
    case "visibility":
      return typeof value.visible === "boolean";
    case "subscribed":
      return names(value.granted) && names(value.refused) && (value.unsupported === void 0 || typeof value.unsupported === "boolean");
    case "event":
      return record(value.event) && typeof value.event.name === "string" && typeof value.event.at === "number" && record(value.event.data);
    case "file":
      return pageFile(value.file);
    case "fileGone":
      return true;
    case "response":
      return typeof value.id === "number" && Number.isInteger(value.id) && (value.error === void 0 || typeof value.error === "string" && value.error.length <= 2e3);
    default:
      return false;
  }
}
function eventNamed(event, name) {
  return record(event) && event.name === name;
}
function names(value) {
  return Array.isArray(value) && value.length <= MAX_EVENT_NAMES && value.every((name) => typeof name === "string");
}
function json(value, limit) {
  const text = JSON.stringify(value);
  if (text === void 0 || new TextEncoder().encode(text).length > limit) throw new Error(`Page JSON exceeds ${limit} bytes or is not JSON`);
  return JSON.parse(text);
}
function applyTheme(theme2, previous) {
  const root = document.documentElement;
  for (const key of Object.keys(previous?.variables ?? {})) if (!Object.hasOwn(theme2.variables, key)) root.style.removeProperty(key);
  for (const [key, value] of Object.entries(theme2.variables)) root.style.setProperty(key, value);
  root.style.colorScheme = theme2.scheme;
  root.dataset.scheme = theme2.scheme;
}
var calls = 0;
var shownByHost = true;
function reportVisibility(visible) {
  let native;
  for (let proto = Object.getPrototypeOf(document); proto && !native; proto = Object.getPrototypeOf(proto)) native = Object.getOwnPropertyDescriptor(proto, "visibilityState")?.get;
  const before = document.visibilityState;
  if (!Object.hasOwn(document, "visibilityState")) {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => shownByHost ? native?.call(document) ?? "visible" : "hidden" });
    Object.defineProperty(document, "hidden", { configurable: true, get: () => document.visibilityState === "hidden" });
  }
  shownByHost = visible;
  if (document.visibilityState !== before) document.dispatchEvent(new Event("visibilitychange"));
}
function pageWorker(path) {
  const script = new URL(path, document.baseURI).href;
  return new Worker(URL.createObjectURL(new Blob([`importScripts(${JSON.stringify(script)})`], { type: "text/javascript" })));
}
function connect() {
  const token = location.hash.slice(1);
  const send = (message) => parent.postMessage(message, "*");
  return new Promise((resolve, reject) => {
    let current;
    const listeners = /* @__PURE__ */ new Set();
    let file;
    const fileListeners = /* @__PURE__ */ new Set();
    const setFile = (next) => {
      file = next;
      for (const listener of fileListeners) {
        try {
          listener(next);
        } catch (error) {
          reportError(error);
        }
      }
    };
    const pending = /* @__PURE__ */ new Map();
    const timer = setTimeout(() => {
      window.removeEventListener("message", receive);
      reject(new Error("Plugin page initialization timed out"));
    }, 1e4);
    function call(method, params = null) {
      if (!method || method.length > 64) return Promise.reject(new Error("Invalid page method"));
      let value;
      try {
        value = json(params, 3 * 1024 * 1024);
      } catch (error) {
        return Promise.reject(error);
      }
      return new Promise((resolve2, reject2) => {
        const id = ++calls;
        const timer2 = setTimeout(() => {
          pending.delete(id);
          reject2(new Error("Plugin page call timed out"));
        }, 6e4);
        pending.set(id, { resolve: resolve2, reject: reject2, timer: timer2 });
        send({ antumiPluginPage: token, kind: "call", id, method, params: value });
      });
    }
    const handlers = /* @__PURE__ */ new Map();
    const statusListeners = /* @__PURE__ */ new Set();
    let status = { state: "idle", granted: [], refused: [] };
    let syncing = false;
    let subscribed = false;
    let answerTimer;
    const setStatus = (next) => {
      status = next;
      for (const listener of statusListeners) {
        try {
          listener(next);
        } catch {
        }
      }
    };
    const waitForAnswer = () => {
      if (answerTimer || status.state !== "pending" || !shownByHost) return;
      answerTimer = setTimeout(() => {
        answerTimer = void 0;
        if (status.state === "pending") setStatus({ state: "unsupported", granted: [], refused: [] });
      }, EVENT_ANSWER_MS);
    };
    const sync = () => {
      syncing = false;
      if (handlers.size === 0) {
        if (subscribed) send({ antumiPluginPage: token, kind: "unsubscribe" });
        subscribed = false;
        clearTimeout(answerTimer);
        answerTimer = void 0;
        if (status.state !== "idle") setStatus({ state: "idle", granted: [], refused: [] });
        return;
      }
      subscribed = true;
      if (status.state !== "active") status = { state: "pending", granted: [], refused: [] };
      send({ antumiPluginPage: token, kind: "subscribe", events: [...handlers.keys()].sort() });
      waitForAnswer();
    };
    const host = {
      call,
      on(name, callback) {
        if (typeof name !== "string" || name.length === 0 || name.length > 64 || typeof callback !== "function") throw new Error("Invalid page event subscription");
        let own = handlers.get(name);
        if (!own) {
          if (handlers.size >= MAX_EVENT_NAMES) throw new Error(`A page listens to at most ${MAX_EVENT_NAMES} different events`);
          own = /* @__PURE__ */ new Set();
          handlers.set(name, own);
          if (!syncing) {
            syncing = true;
            queueMicrotask(sync);
          }
        }
        const listener = (event) => {
          if (eventNamed(event, name)) callback(event);
        };
        own.add(listener);
        return () => {
          const current2 = handlers.get(name);
          if (!current2?.delete(listener) || current2.size > 0) return;
          handlers.delete(name);
          if (!syncing) {
            syncing = true;
            queueMicrotask(sync);
          }
        };
      },
      get eventStatus() {
        return status;
      },
      onEventStatus(listener) {
        statusListeners.add(listener);
        return () => {
          statusListeners.delete(listener);
        };
      },
      onFile(listener) {
        fileListeners.add(listener);
        if (file !== void 0) listener(file);
        return () => {
          fileListeners.delete(listener);
        };
      },
      get theme() {
        return current?.theme ?? { scheme: "light", variables: {} };
      },
      get locale() {
        return current?.locale ?? "en";
      },
      get state() {
        return current?.state ?? null;
      },
      setState(value) {
        const state = json(value, 32 * 1024);
        if (current) current.state = state;
        send({ antumiPluginPage: token, kind: "state", value: state });
      },
      onTheme(listener) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      open(url) {
        if (url.length > 4096 || !["http:", "https:"].includes(new URL(url).protocol)) throw new Error("Page links must use http or https");
        send({ antumiPluginPage: token, kind: "open", url });
      },
      leave() {
        send({ antumiPluginPage: token, kind: "leave" });
      }
    };
    const keydown = (event) => {
      if (event.isComposing || event.repeat || !(event.metaKey || event.ctrlKey || event.altKey || /^F(?:[1-9]|1[0-2])$/.test(event.key))) return;
      if (event.key.length > 32 || event.code.length > 32) return;
      send({ antumiPluginPage: token, kind: "key", key: event.key, code: event.code, meta: event.metaKey, ctrl: event.ctrlKey, alt: event.altKey, shift: event.shiftKey });
    };
    function receive(event) {
      if (event.source !== parent || !hostMessage(event.data) || event.data.antumiPluginPage !== token) return;
      const message = event.data;
      if (message.kind === "init" && !current) {
        applyTheme(message.theme);
        current = { theme: message.theme, locale: message.language ?? message.locale, state: message.state };
        clearTimeout(timer);
        window.addEventListener("keydown", keydown, true);
        resolve(host);
      } else if (message.kind === "theme" && current) {
        applyTheme(message.theme, current.theme);
        current.theme = message.theme;
        for (const listener of listeners) listener(message.theme);
      } else if (message.kind === "visibility" && current) {
        reportVisibility(message.visible);
        if (message.visible) waitForAnswer();
        else {
          clearTimeout(answerTimer);
          answerTimer = void 0;
        }
      } else if (message.kind === "subscribed" && current) {
        clearTimeout(answerTimer);
        answerTimer = void 0;
        if (subscribed) setStatus(message.unsupported ? { state: "unsupported", granted: [], refused: message.refused } : { state: "active", granted: message.granted, refused: message.refused });
      } else if (message.kind === "event" && current) {
        for (const callback of handlers.get(message.event.name) ?? []) {
          try {
            callback(message.event);
          } catch {
          }
        }
      } else if (message.kind === "file" && current) {
        setFile(message.file);
      } else if (message.kind === "fileGone" && current) {
        setFile(null);
      } else if (message.kind === "response" && current) {
        const call2 = pending.get(message.id);
        if (!call2) return;
        pending.delete(message.id);
        clearTimeout(call2.timer);
        if (message.error !== void 0) call2.reject(new Error(message.error));
        else call2.resolve(message.result);
      }
    }
    window.addEventListener("message", receive);
    send({ antumiPluginPage: token, kind: "ready" });
  });
}
export {
  connect,
  pageWorker,
  pickText
};
