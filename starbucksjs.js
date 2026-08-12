// ===== Mobile navigation toggle =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = navLinks.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    closeMenu();
  }
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// ===== Back to top button =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== Auto-update copyright year =====
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ===== Search bar =====
document.addEventListener('DOMContentLoaded', () => {
  const searchForm = document.querySelector('form[role="search"]');
  if (!searchForm) return;

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = searchForm.querySelector('input[type="search"]');
    const query = (input ? input.value : '').trim();
    const isMenuPage = window.location.pathname.endsWith('menu.html');
    const url = new URL(window.location.href);

    if (isMenuPage) {
      // On the menu page, filter in place
      if (query) {
        url.searchParams.set('search', query);
      } else {
        url.searchParams.delete('search');
      }
      window.history.replaceState({}, '', url);
      // Dispatch a custom event so menujs.js reacts
      window.dispatchEvent(new CustomEvent('menu-search', { detail: query }));
    } else {
      // Redirect to menu page with query
      window.location.href = `menu.html?search=${encodeURIComponent(query)}`;
    }
  });
});

// ===== LOGIN / SIGNUP AUTHENTICATION =====
const USERS_KEY = 'starbucks_users';
const SESSION_KEY = 'starbucks_session';

// Get registered users from localStorage (or seed demo account)
function getUsers() {
  const stored = localStorage.getItem(USERS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return {};
    }
  }
  // Demo account
  return { demo: { email: 'demo@starbucks.com', password: 'demo123' } };
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  return localStorage.getItem(SESSION_KEY);
}

function setSession(username) {
  localStorage.setItem(SESSION_KEY, username);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function updateUsernameDisplay() {
  const display = document.getElementById('usernameDisplay');
  const icon = document.getElementById('userIcon');
  const session = getSession();

  if (session) {
    if (display) {
      display.textContent = `Hi, ${session}`;
      display.style.display = 'inline';
    }
    if (icon) icon.classList.replace('fa-regular', 'fa-solid');
  } else {
    if (display) {
      display.textContent = '';
      display.style.display = 'none';
    }
    if (icon) icon.classList.replace('fa-solid', 'fa-regular');
  }
}

// Modal controls
const authModal = document.getElementById('authModal');
const userIcon = document.getElementById('userIcon');
const modalClose = document.getElementById('modalClose');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginMessage = document.getElementById('loginMessage');
const signupMessage = document.getElementById('signupMessage');

function openModal() {
  authModal.classList.add('active');
  authModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  authModal.classList.remove('active');
  authModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  loginMessage.textContent = '';
  signupMessage.textContent = '';
}

function switchTab(showLogin) {
  loginTab.classList.toggle('active', showLogin);
  signupTab.classList.toggle('active', !showLogin);
  loginForm.classList.toggle('hidden', !showLogin);
  signupForm.classList.toggle('hidden', showLogin);
  loginMessage.textContent = '';
  signupMessage.textContent = '';
}

// Only wire up the auth modal if it exists on this page (home only).
const hasAuthModal = !!authModal;

if (userIcon) {
  userIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal();
  });
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (hasAuthModal) {
  // Close modal when clicking the overlay backdrop
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
  });

  // Close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && authModal.classList.contains('active')) {
      closeModal();
    }
  });

  // Tab switching
  loginTab.addEventListener('click', () => switchTab(true));
  signupTab.addEventListener('click', () => switchTab(false));

  // "Create one" / "Login" links
  document.getElementById('toSignup').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(false);
  });
  document.getElementById('toLogin').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(true);
  });

  // ===== LOGIN SUBMIT =====
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();

    if (!username || !password) {
      loginMessage.textContent = 'Please fill in all fields.';
      loginMessage.className = 'form-message error';
      return;
    }

    const user = users[username.toLowerCase()];
    if (!user || user.password !== password) {
      loginMessage.textContent = 'Invalid username or password.';
      loginMessage.className = 'form-message error';
      return;
    }

    setSession(username.toLowerCase());
    updateUsernameDisplay();
    loginMessage.textContent = 'Login successful!';
    loginMessage.className = 'form-message success';

    setTimeout(() => {
      closeModal();
      loginForm.reset();
    }, 600);
  });

  // ===== SIGNUP SUBMIT =====
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (!username || !email || !password || !confirm) {
      signupMessage.textContent = 'Please fill in all fields.';
      signupMessage.className = 'form-message error';
      return;
    }

    if (password.length < 6) {
      signupMessage.textContent = 'Password must be at least 6 characters.';
      signupMessage.className = 'form-message error';
      return;
    }

    if (password !== confirm) {
      signupMessage.textContent = 'Passwords do not match.';
      signupMessage.className = 'form-message error';
      return;
    }

    const key = username.toLowerCase();
    const users = getUsers();

    if (users[key]) {
      signupMessage.textContent = 'Username already taken.';
      signupMessage.className = 'form-message error';
      return;
    }

    users[key] = { email, password };
    saveUsers(users);
    setSession(key);
    updateUsernameDisplay();
    signupMessage.textContent = 'Account created successfully!';
    signupMessage.className = 'form-message success';

    setTimeout(() => {
      closeModal();
      signupForm.reset();
    }, 600);
  });
}

// ===== LOGOUT POPUP (top-left) =====
const logoutPopup = document.getElementById('logoutPopup');
const logoutConfirm = document.getElementById('logoutConfirm');
const logoutCancel = document.getElementById('logoutCancel');

function openLogoutPopup() {
  if (!logoutPopup) return;
  logoutPopup.classList.add('active');
  logoutPopup.setAttribute('aria-hidden', 'false');
}

function closeLogoutPopup() {
  if (!logoutPopup) return;
  logoutPopup.classList.remove('active');
  logoutPopup.setAttribute('aria-hidden', 'true');
}

if (logoutConfirm) {
  logoutConfirm.addEventListener('click', () => {
    clearSession();
    updateUsernameDisplay();
    closeLogoutPopup();
  });
}

if (logoutCancel) {
  logoutCancel.addEventListener('click', closeLogoutPopup);
}

// Close the logout popup when clicking outside of it
document.addEventListener('click', (e) => {
  if (
    logoutPopup &&
    logoutPopup.classList.contains('active') &&
    !logoutPopup.contains(e.target)
  ) {
    closeLogoutPopup();
  }
});

// Close logout popup on Escape
document.addEventListener('keydown', (e) => {
  if (
    e.key === 'Escape' &&
    logoutPopup &&
    logoutPopup.classList.contains('active')
  ) {
    closeLogoutPopup();
  }
});

// ===== LOGOUT (optional): clicking username when logged in opens logout popup =====
const usernameDisplay = document.getElementById('usernameDisplay');
if (usernameDisplay) {
  usernameDisplay.addEventListener('click', (e) => {
    e.stopPropagation();
    if (getSession()) {
      openLogoutPopup();
    } else {
      openModal();
    }
  });
}

// Restore session on page load
updateUsernameDisplay();
