const DEFAULT_LANG = "en";
let currentLang: string = localStorage.getItem("userLanguage") || DEFAULT_LANG;
let dictionary: Record<string, string> = {};

// Объявить глобальные типы для window, чтобы TypeScript не ругался
declare global {
    interface Window {
        toggleLanguage: () => void;
        switchLanguage: (lang: string) => Promise<void>;
        getTranslation: (key: string) => string;
        currentLanguage: string;
    }
}

/**
 * Загрузить словарь переводов для указанного языка.
 */
async function loadLanguage(lang: string): Promise<Record<string, string>> {
    try {
        const response = await fetch(`lang/${lang}.json`);
        if (!response.ok) throw new Error();
        return await response.json();
    } catch {
        if (lang !== DEFAULT_LANG) return loadLanguage(DEFAULT_LANG);
        return {};
    }
}

/**
 * Применить переводы к DOM-элементам.
 */
function applyTranslation(translations: Record<string, string>): void {
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        if (key && translations[key]) {
            if (element.tagName === "A" && element.children.length > 0) {
                const firstText = Array.from(element.childNodes).find(
                    (node) => node.nodeType === 3
                );
                if (firstText) firstText.textContent = translations[key];
            } else {
                element.textContent = translations[key];
            }
        }
    });

    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((element) => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (key && translations[key]) element.placeholder = translations[key];
    });

    document.documentElement.lang = currentLang;

    const langBtn = document.querySelector<HTMLElement>(".language-btn");
    if (langBtn && translations["English"]) {
        langBtn.textContent = translations["English"];
    }
}

/**
 * Переключить язык приложения.
 */
async function switchLanguage(lang: string): Promise<void> {
    if (lang === currentLang) return;

    const translations = await loadLanguage(lang);
    dictionary = translations;
    currentLang = lang;

    applyTranslation(translations);
    localStorage.setItem("userLanguage", lang);

    if (window.self !== window.top) {
        window.parent.postMessage({ type: "languageChange", language: lang }, "*");
    }

    const iframe = document.querySelector<HTMLIFrameElement>("iframe");
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ type: "languageChange", language: lang }, "*");
    }
}

/**
 * Переключить язык на противоположный (RU <-> EN).
 */
function toggleLanguage(): void {
    switchLanguage(currentLang === "ru" ? "en" : "ru");
}

/**
 * Настроить синхронизацию языка между окнами/iframe.
 */
function setupLanguageSync(): void {
    window.addEventListener("message", (event: MessageEvent) => {
        if (event.data && event.data.type === "languageChange") {
            const newLang = event.data.language;
            if (newLang !== currentLang) {
                switchLanguage(newLang).then(() => {
                    console.log(`Language synced from parent/child: ${newLang}`);
                });
            }
        }

        if (event.data && event.data.type === "currentLanguage") {
            const newLang = event.data.language;
            if (newLang !== currentLang) {
                switchLanguage(newLang);
            }
        }

        if (event.data && event.data.type === "getCurrentLanguage" && window.self !== window.top) {
            if (event.source) {
                (event.source as Window).postMessage({ type: "currentLanguage", language: currentLang }, event.origin);
            }
        }
    });
}

/**
 * Инициализировать систему переводов.
 */
async function initTranslation(): Promise<void> {
    setupLanguageSync();

    const savedLang = localStorage.getItem("userLanguage");
    const browserLang = navigator.language.startsWith("ru") ? "ru" : "en";
    const initialLang = savedLang || browserLang || DEFAULT_LANG;

    await switchLanguage(initialLang);

    document.querySelector(".language-btn")?.addEventListener("click", toggleLanguage);

    if (window.self !== window.top) {
        window.parent.postMessage({ type: "getCurrentLanguage" }, "*");
    }
}

window.toggleLanguage = toggleLanguage;
window.switchLanguage = switchLanguage;
window.getTranslation = (key: string) => dictionary[key] || key;
window.currentLanguage = currentLang;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTranslation);
} else {
    initTranslation();
}

export {};