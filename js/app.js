import { DEFAULT_LANG, SUPPORTED_LANGS, TRANSLATIONS } from './i18n.js';

const STORAGE_KEY = 'fmr_portfolio_lang';
const EMAIL_ADDRESS = 'felipemr2003@gmail.com';
const COPY_FEEDBACK_MS = 2200;

let activeLang = DEFAULT_LANG;
let copyResetTimer = null;
let modalCopyResetTimer = null;
let toastHideTimer = null;

/**
 * Normalize a language tag (e.g. "en", "en-GB", "pt") to a supported locale.
 * @param {string | null | undefined} value
 * @returns {string | null}
 */
function normalizeLang(value) {
  if (!value || typeof value !== 'string') return null;
  const lower = value.trim().toLowerCase();
  if (lower === 'en' || lower.startsWith('en-')) return 'en-US';
  if (lower === 'pt' || lower.startsWith('pt-')) return 'pt-BR';
  return SUPPORTED_LANGS.includes(value) ? value : null;
}

/**
 * Safely read persisted language from localStorage.
 * @returns {string | null}
 */
function readSavedLang() {
  try {
    return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

/**
 * Safely persist language choice to localStorage and sync ?lang query param if present.
 * @param {string} lang
 */
function saveLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in private/restricted browsing modes.
  }

  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    }
  } catch {
    // Ignore History API restrictions in sandboxed frames.
  }
}

/**
 * Resolve initial language priority: ?lang query -> localStorage -> navigator.languages -> default.
 * @returns {string}
 */
function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = normalizeLang(params.get('lang'));
    if (queryLang) return queryLang;
  } catch {
    // Ignore malformed URL edge cases.
  }

  const saved = readSavedLang();
  if (saved) return saved;

  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];

  for (const candidate of candidates) {
    const matched = normalizeLang(candidate);
    if (matched) return matched;
  }

  return DEFAULT_LANG;
}

/**
 * Announce status messages politely to screen readers.
 * @param {string} message
 */
function announceLive(message) {
  const liveRegion = document.getElementById('sr-live');
  if (!liveRegion) return;
  liveRegion.textContent = '';
  window.requestAnimationFrame(() => {
    liveRegion.textContent = message;
  });
}

/**
 * Display a non-blocking floating toast notification.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  if (toastHideTimer !== null) {
    window.clearTimeout(toastHideTimer);
  }

  toast.textContent = message;
  toast.setAttribute('aria-hidden', 'false');
  toast.classList.add('is-visible');

  toastHideTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.setAttribute('aria-hidden', 'true');
    toastHideTimer = null;
  }, COPY_FEEDBACK_MS);
}

/**
 * Update localized compose links in the Email modal (Gmail Web, Outlook Web, mailto).
 * @param {Record<string, string>} dict
 */
function updateEmailComposeLinks(dict) {
  const encodedTo = encodeURIComponent(EMAIL_ADDRESS);
  const encodedSubject = encodeURIComponent(dict['emailModal.subject']);

  const gmailLink = document.getElementById('email-link-gmail');
  if (gmailLink instanceof HTMLAnchorElement) {
    gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}`;
  }

  const outlookLink = document.getElementById('email-link-outlook');
  if (outlookLink instanceof HTMLAnchorElement) {
    outlookLink.href = `https://outlook.office.com/mail/deeplink/compose?to=${encodedTo}&subject=${encodedSubject}`;
  }

  const mailtoLink = document.getElementById('email-link-mailto');
  if (mailtoLink instanceof HTMLAnchorElement) {
    mailtoLink.href = `mailto:${EMAIL_ADDRESS}?subject=${encodedSubject}`;
  }
}

/**
 * Apply translations strictly via textContent and setAttribute (safe DOM updates only).
 * @param {string} lang
 * @param {{ announce?: boolean, persist?: boolean }} [options]
 */
function applyLanguage(lang, { announce = false, persist = false } = {}) {
  const resolved = normalizeLang(lang) ?? DEFAULT_LANG;
  const dict = TRANSLATIONS[resolved];
  if (!dict) return;

  activeLang = resolved;
  document.documentElement.lang = resolved;
  document.title = dict['meta.title'];

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', dict['meta.description']);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const spec = el.getAttribute('data-i18n-attr');
    if (!spec) return;
    spec.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (attr && key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute(attr, dict[key]);
      }
    });
  });

  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    const isSelected = btn.getAttribute('data-lang') === resolved;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  updateEmailComposeLinks(dict);

  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  if (copyBtn && copyLabel && copyBtn.classList.contains('is-copied')) {
    copyLabel.textContent = dict['contact.copied'];
  }

  const modalCopyBtn = document.getElementById('modal-copy-email-btn');
  const modalCopyLabel = document.getElementById('modal-copy-email-label');
  if (modalCopyBtn && modalCopyLabel && modalCopyBtn.classList.contains('is-copied')) {
    modalCopyLabel.textContent = dict['contact.copied'];
  }

  if (persist) {
    saveLang(resolved);
  }

  if (announce) {
    announceLive(dict['a11y.langChanged']);
  }
}

/**
 * Copy text using modern Clipboard API with an iOS-safe, non-scrolling textarea fallback.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback.
    }
  }

  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.setAttribute('aria-hidden', 'true');
  textarea.className = 'copy-buffer';
  document.body.appendChild(textarea);

  let copied = false;
  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
    if (previousFocus && document.contains(previousFocus)) {
      previousFocus.focus({ preventScroll: true });
    }
  }
  return copied;
}

/**
 * Wire a native <dialog> modal with trigger, close button, backdrop click, and focus return.
 * @param {string} triggerId
 * @param {string} dialogId
 */
function wireModal(triggerId, dialogId) {
  const trigger = document.getElementById(triggerId);
  const dialog = document.getElementById(dialogId);
  if (!(trigger instanceof HTMLButtonElement) || !(dialog instanceof HTMLDialogElement)) return;

  let lastFocused = null;

  trigger.addEventListener('click', () => {
    if (trigger.disabled || dialog.open) return;
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : trigger;
    document.body.classList.add('modal-open');
    dialog.showModal();
    const closeBtn = dialog.querySelector('[data-modal-close]');
    if (closeBtn instanceof HTMLElement) {
      closeBtn.focus({ preventScroll: true });
    }
  });

  dialog.querySelectorAll('[data-modal-close]').forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => {
      if (dialog.open) dialog.close();
    });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && dialog.open) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
  });
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (!targetLang || targetLang === activeLang) return;
      applyLanguage(targetLang, { announce: true, persist: true });
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const success = await copyText(EMAIL_ADDRESS);
      const dict = TRANSLATIONS[activeLang];

      if (!success) {
        showToast(dict['contact.toastError']);
        announceLive(dict['contact.toastError']);
        return;
      }

      if (copyResetTimer !== null) {
        window.clearTimeout(copyResetTimer);
      }

      copyBtn.classList.add('is-copied');
      copyLabel.textContent = dict['contact.copied'];
      showToast(dict['contact.toastCopied']);
      announceLive(dict['contact.toastCopied']);

      copyResetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = TRANSLATIONS[activeLang]['contact.copyEmail'];
        copyResetTimer = null;
      }, COPY_FEEDBACK_MS);
    });
  }

  const modalCopyBtn = document.getElementById('modal-copy-email-btn');
  const modalCopyLabel = document.getElementById('modal-copy-email-label');
  if (modalCopyBtn && modalCopyLabel) {
    modalCopyBtn.addEventListener('click', async () => {
      const success = await copyText(EMAIL_ADDRESS);
      const dict = TRANSLATIONS[activeLang];

      if (!success) {
        announceLive(dict['contact.toastError']);
        return;
      }

      if (modalCopyResetTimer !== null) {
        window.clearTimeout(modalCopyResetTimer);
      }

      modalCopyBtn.classList.add('is-copied');
      modalCopyLabel.textContent = dict['contact.copied'];
      announceLive(dict['contact.toastCopied']);

      modalCopyResetTimer = window.setTimeout(() => {
        modalCopyBtn.classList.remove('is-copied');
        modalCopyLabel.textContent = TRANSLATIONS[activeLang]['emailModal.copy.title'];
        modalCopyResetTimer = null;
      }, COPY_FEEDBACK_MS);
    });
  }
}

function initAvatarFallback() {
  const avatar = document.getElementById('profile-avatar');
  const avatarTrigger = document.getElementById('avatar-trigger');
  const modalAvatar = document.getElementById('avatar-modal-img');
  if (!(avatar instanceof HTMLImageElement)) return;

  const applyFallback = () => {
    if (avatar.dataset.fallbackApplied === 'true') return;
    avatar.dataset.fallbackApplied = 'true';
    avatar.src = './assets/avatar-fallback.svg';
    if (avatarTrigger instanceof HTMLButtonElement) {
      avatarTrigger.disabled = true;
    }
    if (modalAvatar instanceof HTMLImageElement) {
      modalAvatar.src = './assets/avatar-fallback.svg';
    }
  };

  avatar.addEventListener('error', applyFallback);
  if (avatar.complete && avatar.naturalWidth === 0) {
    applyFallback();
  }
}

function init() {
  initAvatarFallback();
  initLanguageSwitcher();
  initCopyEmail();
  wireModal('avatar-trigger', 'avatar-dialog');
  wireModal('email-modal-trigger', 'email-dialog');
  applyLanguage(detectInitialLang(), { announce: false, persist: false });
}

init();
