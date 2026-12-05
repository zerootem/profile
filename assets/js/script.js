'use strict';

/* ============================================================
   Theme (persisted; respects system preference on first visit)
   ============================================================ */
const root = document.documentElement;

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  try { localStorage.setItem('theme', theme); } catch (_) { /* storage blocked */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f4f7' : '#0a0a0e');
};

document.getElementById('themeToggle')?.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});

/* ============================================================
   Sidebar (mobile contact drawer)
   ============================================================ */
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

sidebarBtn?.addEventListener('click', () => {
  const open = sidebar.classList.toggle('active');
  sidebarBtn.setAttribute('aria-expanded', String(open));
});

/* ============================================================
   Page navigation
   ============================================================ */
const navLinks = [...document.querySelectorAll('[data-nav-link]')];
const pages = [...document.querySelectorAll('[data-page]')];
const pageNames = pages.map((page) => page.dataset.page);
const defaultTitle = document.title;

const showPage = (name, { updateHash = true } = {}) => {
  if (!pageNames.includes(name)) return;
  pages.forEach((page) => page.classList.toggle('active', page.dataset.page === name));
  navLinks.forEach((link) => {
    const active = link.dataset.target === name;
    link.classList.toggle('active', active);
    link.setAttribute('aria-current', active ? 'page' : 'false');
  });
  if (updateHash && window.location.hash.slice(1) !== name) {
    history.replaceState(null, '', `#${name}`);
  }
  const label = navLinks.find((link) => link.dataset.target === name)?.textContent?.trim();
  document.title = name === 'about' || !label ? defaultTitle : `${label} — محمد الذاهبي`;
  if (window.scrollY > 120) window.scrollTo({ top: 0, behavior: 'smooth' });
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => showPage(link.dataset.target));
});

window.addEventListener('hashchange', () => showPage(window.location.hash.slice(1), { updateHash: false }));

/* ============================================================
   Portfolio filters
   ============================================================ */
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectItems = [...document.querySelectorAll('[data-category]')];

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    projectItems.forEach((item) => {
      item.hidden = filter !== 'all' && item.dataset.category !== filter;
    });
  });
});

/* ============================================================
   Copy helpers
   ============================================================ */
const toast = document.getElementById('toast');
let toastTimer;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
};

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const value = button.dataset.copy || '';
    try {
      await navigator.clipboard.writeText(value);
      showToast('تم نسخ البريد الإلكتروني');
    } catch (_) {
      showToast(value);
    }
  });
});

/* ============================================================
   Contact form → mailto (no third-party server)
   ============================================================ */
const form = document.querySelector('[data-form]');
const formInputs = [...document.querySelectorAll('[data-form-input]')];
const formBtn = document.querySelector('[data-form-btn]');

const syncFormState = () => {
  if (!formBtn) return;
  const complete = formInputs.every((input) => input.value.trim() !== '') && formInputs[1].checkValidity();
  formBtn.disabled = !complete;
};

formInputs.forEach((input) => {
  input.addEventListener('input', syncFormState);
  input.addEventListener('change', syncFormState);
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (formBtn?.disabled) return;
  const data = new FormData(form);
  const name = String(data.get('fullname') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subject = String(data.get('subject') || '').trim();
  const type = String(data.get('type') || '').trim();
  const message = String(data.get('message') || '').trim();

  const body = `${message}\n\n—\nالاسم: ${name}\nالبريد: ${email}\nالنوع: ${type}`;
  const mailto = `mailto:modweeb3@gmail.com?subject=${encodeURIComponent(`[${type}] ${subject}`)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  showToast('جارٍ فتح تطبيق البريد برسالتك');
});

/* ============================================================
   Article page: reading progress
   ============================================================ */
const progressBar = document.querySelector('.progress-bar');
if (progressBar) {
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ============================================================
   Boot
   ============================================================ */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

if (pages.length) {
  const initial = window.location.hash.slice(1);
  showPage(pageNames.includes(initial) ? initial : 'about', { updateHash: Boolean(initial) });
  syncFormState();
}
