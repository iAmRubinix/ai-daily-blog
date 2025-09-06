// Theme toggle functionality
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'light';
    this.initTheme();
    this.bindEvents();
  }

  initTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateThemeToggle();
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.theme);
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateThemeToggle();
  }

  updateThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-label', 
        this.theme === 'light' ? 'Attiva modalità scura' : 'Attiva modalità chiara'
      );
    }
  }

  bindEvents() {
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => this.toggleTheme());
    }
  }
}

// Mobile menu functionality
class MobileMenu {
  constructor() {
    this.isOpen = false;
    this.bindEvents();
  }

  toggle() {
    this.isOpen = !this.isOpen;
    const menu = document.querySelector('.navbar-menu');
    const toggle = document.getElementById('mobile-menu-toggle');
    
    if (menu && toggle) {
      if (this.isOpen) {
        menu.style.display = 'flex';
        menu.style.position = 'absolute';
        menu.style.top = '100%';
        menu.style.left = '0';
        menu.style.right = '0';
        menu.style.background = 'var(--surface)';
        menu.style.flexDirection = 'column';
        menu.style.padding = '1rem';
        menu.style.boxShadow = '0 4px 12px var(--shadow)';
        toggle.classList.add('active');
      } else {
        menu.style.display = 'none';
        toggle.classList.remove('active');
      }
    }
  }

  bindEvents() {
    const toggle = document.getElementById('mobile-menu-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => this.toggle());
    }

    // Close menu on window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        this.isOpen = false;
        const menu = document.querySelector('.navbar-menu');
        const toggle = document.getElementById('mobile-menu-toggle');
        if (menu && toggle) {
          menu.style.display = '';
          toggle.classList.remove('active');
        }
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      const navbar = document.querySelector('.navbar');
      const toggle = document.getElementById('mobile-menu-toggle');
      
      if (this.isOpen && navbar && !navbar.contains(e.target)) {
        this.isOpen = false;
        const menu = document.querySelector('.navbar-menu');
        if (menu && toggle) {
          menu.style.display = 'none';
          toggle.classList.remove('active');
        }
      }
    });
  }
}

// Reading progress bar
class ReadingProgress {
  constructor() {
    this.createProgressBar();
    this.bindEvents();
  }

  createProgressBar() {
    if (document.querySelector('.post')) {
      const progressBar = document.createElement('div');
      progressBar.id = 'reading-progress';
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary), var(--secondary));
        z-index: 1000;
        transition: width 0.3s ease;
      `;
      document.body.appendChild(progressBar);
    }
  }

  updateProgress() {
    const progressBar = document.getElementById('reading-progress');
    if (!progressBar) return;

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    progressBar.style.width = scrolled + '%';
  }

  bindEvents() {
    window.addEventListener('scroll', () => this.updateProgress());
  }
}

// Smooth anchor scrolling
class SmoothScroll {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  }
}

// Code copy functionality
class CodeCopy {
  constructor() {
    this.addCopyButtons();
  }

  addCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach((codeBlock) => {
      const pre = codeBlock.parentNode;
      if (pre.tagName.toLowerCase() === 'pre') {
        const button = document.createElement('button');
        button.className = 'code-copy-btn';
        button.innerHTML = `
          <span class="material-icons">content_copy</span>
        `;
        button.style.cssText = `
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          background: var(--surface-variant);
          border: none;
          border-radius: 4px;
          padding: 0.5rem;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s ease;
          color: var(--on-surface-variant);
        `;
        
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        pre.addEventListener('mouseenter', () => {
          button.style.opacity = '1';
        });
        
        pre.addEventListener('mouseleave', () => {
          button.style.opacity = '0';
        });
        
        button.addEventListener('click', () => {
          navigator.clipboard.writeText(codeBlock.textContent).then(() => {
            button.innerHTML = '<span class="material-icons">check</span>';
            setTimeout(() => {
              button.innerHTML = '<span class="material-icons">content_copy</span>';
            }, 2000);
          });
        });
      }
    });
  }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ThemeManager();
  new MobileMenu();
  new ReadingProgress();
  new SmoothScroll();
  new CodeCopy();
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}