const globalScope = typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : {});
const getStoredItemHelper = typeof globalScope.getStoredItem === "function" ? globalScope.getStoredItem : null;
const setStoredItemHelper = typeof globalScope.setStoredItem === "function" ? globalScope.setStoredItem : null;
const removeStoredItemHelper = typeof globalScope.removeStoredItem === "function" ? globalScope.removeStoredItem : null;
const loadJsonHelper = typeof globalScope.loadJson === "function" ? globalScope.loadJson : null;
const saveJsonHelper = typeof globalScope.saveJson === "function" ? globalScope.saveJson : null;
const ACCOUNT_DATA_KEYS = new Set([
  "testers-guild-bookmarks",
  "testers-guild-quizzes",
  "testers-guild-checklists",
  "testers-guild-unlocked-achievements",
  "testers-guild-certificates",
  "testers-guild-last-lesson",
  "testers-guild-persona",
]);

const safeRun = (callback) => {
  try {
    return callback();
  } catch (error) {
    return undefined;
  }
};

const safeGlobalFn = (fn, ...args) => safeRun(() => (typeof fn === 'function' ? fn(...args) : undefined));

const validateProgress = typeof validateProgressData === "function" ? validateProgressData : (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }
  return Object.values(data).every((value) => value && typeof value === "object" && typeof value.completedAt === "string");
};

function normalizeProgressState(progressState) {
  if (!progressState || typeof progressState !== "object" || Array.isArray(progressState)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(progressState).filter(([, value]) => value && typeof value === "object" && typeof value.completedAt === "string").map(([key, value]) => [key, { completedAt: value.completedAt }]),
  );
}

function normalizeBookmarksState(bookmarksState) {
  if (!Array.isArray(bookmarksState)) {
    return [];
  }

  return bookmarksState.filter((item) => typeof item === "string" && item.trim() !== "");
}

function normalizeQuizzesState(quizzesState) {
  if (!quizzesState || typeof quizzesState !== "object" || Array.isArray(quizzesState)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(quizzesState)
      .filter(([, value]) => value && typeof value === "object" && typeof value.passedAt === "string" && typeof value.score === "number")
      .map(([key, value]) => [key, { passedAt: value.passedAt, score: value.score }]),
  );
}

function getAuthProgress() {
  const auth = typeof window !== "undefined" ? window.NVAuth : null;
  if (!auth || !auth.isAuthenticated || !auth.user || typeof auth.getProgress !== "function") {
    return null;
  }

  return auth.getProgress();
}

function loadProgress() {
  try {
    const authProgress = getAuthProgress();
    return authProgress && validateProgress(authProgress)
      ? normalizeProgressState(authProgress)
      : {};
  } catch (error) {
    return {};
  }
}

function saveProgress(progress) {
  const normalizedProgress = normalizeProgressState(progress);
  const auth = typeof window !== "undefined" ? window.NVAuth : null;

  if (!auth || !auth.isAuthenticated || !auth.user || typeof auth.setProgress !== "function") {
    return false;
  }
  return auth.setProgress(normalizedProgress);
}

function safeGetStoredItem(key) {
  if (ACCOUNT_DATA_KEYS.has(key)) {
    const auth = typeof window !== "undefined" ? window.NVAuth : null;
    return auth && auth.isAuthenticated && auth.user && typeof auth.getData === "function"
      ? auth.getData(key, null)
      : null;
  }
  if (typeof window !== "undefined" && typeof window.getStoredItem === "function") {
    return safeGlobalFn(window.getStoredItem, key);
  }
  if (typeof getStoredItemHelper === "function") {
    return safeGlobalFn(getStoredItemHelper, key);
  }
  return safeRun(() => {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    }
    return null;
  }) || null;
}

function safeSetStoredItem(key, value) {
  if (ACCOUNT_DATA_KEYS.has(key)) {
    const auth = typeof window !== "undefined" ? window.NVAuth : null;
    return auth && auth.isAuthenticated && auth.user && typeof auth.setData === "function"
      ? auth.setData(key, value)
      : false;
  }
  if (typeof window !== "undefined" && typeof window.setStoredItem === "function") {
    return safeGlobalFn(window.setStoredItem, key, value);
  }
  if (typeof setStoredItemHelper === "function") {
    return safeGlobalFn(setStoredItemHelper, key, value);
  }
  return safeRun(() => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    }
    return undefined;
  });
}

function safeRemoveStoredItem(key) {
  if (ACCOUNT_DATA_KEYS.has(key)) {
    const auth = typeof window !== "undefined" ? window.NVAuth : null;
    return auth && auth.isAuthenticated && auth.user && typeof auth.removeData === "function"
      ? auth.removeData(key)
      : false;
  }
  if (typeof window !== "undefined" && typeof window.removeStoredItem === "function") {
    return safeGlobalFn(window.removeStoredItem, key);
  }
  if (typeof removeStoredItemHelper === "function") {
    return safeGlobalFn(removeStoredItemHelper, key);
  }
  return safeRun(() => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(key);
    }
    return undefined;
  });
}

function safeLoadJson(key, fallback, validator) {
  if (ACCOUNT_DATA_KEYS.has(key)) {
    const auth = typeof window !== "undefined" ? window.NVAuth : null;
    if (!auth || !auth.isAuthenticated || !auth.user || typeof auth.getData !== "function") {
      return fallback;
    }
    const data = auth.getData(key, fallback);
    return validator && !validator(data) ? fallback : data;
  }
  if (typeof window !== "undefined" && typeof window.loadJson === "function") {
    return safeGlobalFn(window.loadJson, key, fallback, validator);
  }
  if (typeof loadJsonHelper === "function") {
    return safeGlobalFn(loadJsonHelper, key, fallback, validator);
  }
  return safeRun(() => {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(key);
      if (raw === null) {
        return fallback;
      }
      const data = JSON.parse(raw);
      if (validator && !validator(data)) {
        return fallback;
      }
      return data;
    }
    return fallback;
  }) || fallback;
}

function safeSaveJson(key, data) {
  if (ACCOUNT_DATA_KEYS.has(key)) {
    const auth = typeof window !== "undefined" ? window.NVAuth : null;
    return auth && auth.isAuthenticated && auth.user && typeof auth.setData === "function"
      ? auth.setData(key, data)
      : false;
  }
  if (typeof saveJsonHelper === "function") {
    return safeGlobalFn(saveJsonHelper, key, data);
  }
  if (typeof window !== "undefined" && typeof window.saveJson === "function") {
    return safeGlobalFn(window.saveJson, key, data);
  }
  return safeRun(() => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data));
    }
    return undefined;
  });
}

function saveLastLesson(id) {
  safeSetStoredItem("testers-guild-last-lesson", id);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    normalizeProgressState,
    normalizeBookmarksState,
    normalizeQuizzesState,
    loadProgress,
    saveProgress,
    saveLastLesson,
    safeGetStoredItem,
    safeSetStoredItem,
    safeRemoveStoredItem,
    safeLoadJson,
    safeSaveJson,
  };
}

// Expose a safe storage API for other modules in the browser environment.
if (typeof window !== "undefined") {
  window.NVAppStorage = window.NVAppStorage || {};
  try {
    window.NVAppStorage.normalizeProgressState = normalizeProgressState;
    window.NVAppStorage.normalizeBookmarksState = normalizeBookmarksState;
    window.NVAppStorage.normalizeQuizzesState = normalizeQuizzesState;
    window.NVAppStorage.loadProgress = loadProgress;
    window.NVAppStorage.saveProgress = saveProgress;
    window.NVAppStorage.saveLastLesson = saveLastLesson;
    window.NVAppStorage.safeLoadJson = safeLoadJson;
    window.NVAppStorage.safeGetStoredItem = safeGetStoredItem;
    window.NVAppStorage.safeSetStoredItem = safeSetStoredItem;
    window.NVAppStorage.safeRemoveStoredItem = safeRemoveStoredItem;
    window.NVAppStorage.safeSaveJson = safeSaveJson;
  } catch (error) {
    // noop - defensive write to window
  }
}
