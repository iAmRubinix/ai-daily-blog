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

// Arcade Menu functionality
class ArcadeMenu {
  constructor() {
    console.log('ArcadeMenu: initializing');
    this.isOpen = false;
    this.bindEvents();
    this.initSoundEffects();
  }

  initSoundEffects() {
    // Create audio context for retro beeps (Web Audio API)
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Web Audio API not supported');
    }
  }

  playBeep(frequency = 800, duration = 100) {
    if (!this.audioContext) return;
    
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration / 1000);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + duration / 1000);
  }

  open() {
    this.isOpen = true;
    const overlay = document.getElementById('arcade-overlay');
    if (overlay) {
      overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
      this.playBeep(1200, 150); // High pitched open sound
    }
  }

  close() {
    this.isOpen = false;
    const overlay = document.getElementById('arcade-overlay');
    if (overlay) {
      overlay.classList.remove('show');
      document.body.style.overflow = '';
      this.playBeep(600, 100); // Lower pitched close sound
    }
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  bindEvents() {
    // Toggle button
    const toggle = document.getElementById('arcade-toggle');
    console.log('ArcadeMenu: toggle button found:', toggle);
    if (toggle) {
      toggle.addEventListener('click', (e) => {
        console.log('ArcadeMenu: toggle clicked');
        e.preventDefault();
        e.stopPropagation();
        this.toggle();
      });
    }

    // Close button
    const closeBtn = document.getElementById('arcade-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.close();
      });
    }

    // Close on overlay click (outside content)
    const overlay = document.getElementById('arcade-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.close();
        }
      });
    }

    // Close on Q key
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'q' || e.key === 'Q') && this.isOpen) {
        this.close();
      }
    });

    // Add sound effects to arcade links
    const arcadeLinks = document.querySelectorAll('.arcade-link');
    arcadeLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        this.playBeep(400, 50); // Subtle hover beep
      });
      
      link.addEventListener('click', () => {
        this.playBeep(1000, 120); // Click confirmation beep
      });
    });

    // Konami Code easter egg
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    document.addEventListener('keydown', (e) => {
      konamiCode.push(e.code);
      
      if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
      }
      
      if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        this.activateKonamiMode();
        konamiCode = [];
      }
    });
  }

  activateKonamiMode() {
    // Easter egg: extra glitch effect
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
      glitchText.style.animation = 'glitch 0.1s infinite, rainbow 2s infinite';
      this.playBeep(2000, 300);
      
      setTimeout(() => {
        glitchText.style.animation = 'glitch 3s infinite';
      }, 3000);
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
  new ArcadeMenu();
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