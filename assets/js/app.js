const terminalPhrases = {
  en: [
    'Angular + Spring Boot product architecture',
    'React interfaces with FastAPI services',
    'AI workflows, RAG experiments, WebSockets',
    'Learning every day through real builds'
  ],
  fr: [
    'Architecture produit Angular + Spring Boot',
    'Interfaces React avec services FastAPI',
    'Workflows IA, experiences RAG, WebSockets',
    'Progresser chaque jour avec de vrais projets'
  ]
};

const typingState = {
  lang: 'en',
  phraseIndex: 0,
  charIndex: 0,
  deleting: false,
  timeoutId: null
};

function translatePage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-en]').forEach((element) => {
    const translatedValue = element.getAttribute(`data-${lang}`);

    if (translatedValue) {
      element.innerHTML = translatedValue;
    }
  });
}

function setActiveLanguageButton(lang) {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function resetTypingAnimation(lang) {
  typingState.lang = lang;
  typingState.phraseIndex = 0;
  typingState.charIndex = 0;
  typingState.deleting = false;
  clearTimeout(typingState.timeoutId);
  typeTerminalPhrase();
}

function setLanguage(lang) {
  setActiveLanguageButton(lang);
  translatePage(lang);
  resetTypingAnimation(lang);
}

function typeTerminalPhrase() {
  const typed = document.getElementById('typed');

  if (!typed) {
    return;
  }

  const phrases = terminalPhrases[typingState.lang];
  const currentPhrase = phrases[typingState.phraseIndex];

  if (typingState.deleting) {
    typingState.charIndex -= 1;
    typed.textContent = currentPhrase.slice(0, typingState.charIndex);

    if (typingState.charIndex === 0) {
      typingState.deleting = false;
      typingState.phraseIndex = (typingState.phraseIndex + 1) % phrases.length;
      typingState.timeoutId = setTimeout(typeTerminalPhrase, 300);
      return;
    }
  } else {
    typingState.charIndex += 1;
    typed.textContent = currentPhrase.slice(0, typingState.charIndex);

    if (typingState.charIndex === currentPhrase.length) {
      typingState.deleting = true;
      typingState.timeoutId = setTimeout(typeTerminalPhrase, 1800);
      return;
    }
  }

  typingState.timeoutId = setTimeout(typeTerminalPhrase, typingState.deleting ? 35 : 58);
}

function initLanguageToggle() {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function initActiveNavigation() {
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-42% 0px -50% 0px' });

  sections.forEach((section) => observer.observe(section));
}

function initPortfolio() {
  initLanguageToggle();
  typeTerminalPhrase();
  initScrollReveal();
  initActiveNavigation();
}

document.addEventListener('DOMContentLoaded', initPortfolio);
