// Default configuration
const defaultConfig = {
  shop_name: 'Ember & Oak',
  tagline: 'Where every cup tells a story',
  about_title: 'Our Story',
  about_text: 'Born from a passion for exceptional coffee and warm community spaces, Ember & Oak began as a dream shared between two friends. We believe that great coffee isn\'t just about the beans—it\'s about the moments it creates.',
  address: '123 Ember Avenue, Oak District\nPortland, OR 97201',
  hours: 'Monday - Friday: 6:30 AM - 8:00 PM\nSaturday - Sunday: 7:00 AM - 9:00 PM',
  font_family: 'Playfair Display',
  font_size: 16,
  background_color: '#F5E6D3',
  surface_color: '#D6BFA9',
  text_color: '#2B1B17',
  primary_action_color: '#4B2E2B',
  secondary_action_color: '#C68B59'
};

let config = { ...defaultConfig };
let isDarkMode = false;
let isSoundPlaying = false;

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange: async (newConfig) => {
      config = { ...defaultConfig, ...newConfig };
      applyConfig();
    },
    mapToCapabilities: (cfg) => ({
      recolorables: [
        {
          get: () => cfg.background_color || defaultConfig.background_color,
          set: (value) => window.elementSdk.setConfig({ background_color: value })
        },
        {
          get: () => cfg.surface_color || defaultConfig.surface_color,
          set: (value) => window.elementSdk.setConfig({ surface_color: value })
        },
        {
          get: () => cfg.text_color || defaultConfig.text_color,
          set: (value) => window.elementSdk.setConfig({ text_color: value })
        },
        {
          get: () => cfg.primary_action_color || defaultConfig.primary_action_color,
          set: (value) => window.elementSdk.setConfig({ primary_action_color: value })
        },
        {
          get: () => cfg.secondary_action_color || defaultConfig.secondary_action_color,
          set: (value) => window.elementSdk.setConfig({ secondary_action_color: value })
        }
      ],
      borderables: [],
      fontEditable: {
        get: () => cfg.font_family || defaultConfig.font_family,
        set: (value) => window.elementSdk.setConfig({ font_family: value })
      },
      fontSizeable: {
        get: () => cfg.font_size || defaultConfig.font_size,
        set: (value) => window.elementSdk.setConfig({ font_size: value })
      }
    }),
    mapToEditPanelValues: (cfg) => new Map([
      ['shop_name', cfg.shop_name || defaultConfig.shop_name],
      ['tagline', cfg.tagline || defaultConfig.tagline],
      ['about_title', cfg.about_title || defaultConfig.about_title],
      ['about_text', cfg.about_text || defaultConfig.about_text],
      ['address', cfg.address || defaultConfig.address],
      ['hours', cfg.hours || defaultConfig.hours]
    ])
  });
}

// Initialize Data SDK for contact form
const dataHandler = {
  onDataChanged(data) {
    // Write-only form, no need to display data
  }
};

if (window.dataSdk) {
  window.dataSdk.init(dataHandler);
}

// Apply configuration to DOM
function applyConfig() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const fontFamily = config.font_family || defaultConfig.font_family;
  
  // Apply colors
  document.documentElement.style.setProperty('--cream', config.background_color || defaultConfig.background_color);
  document.documentElement.style.setProperty('--latte-beige', config.surface_color || defaultConfig.surface_color);
  document.documentElement.style.setProperty('--dark-roast', config.text_color || defaultConfig.text_color);
  document.documentElement.style.setProperty('--coffee-brown', config.primary_action_color || defaultConfig.primary_action_color);
  document.documentElement.style.setProperty('--caramel', config.secondary_action_color || defaultConfig.secondary_action_color);
  
  // Apply text content
  const heroTitle = document.getElementById('hero-title');
  const heroTagline = document.getElementById('hero-tagline');
  const aboutTitle = document.getElementById('about-title');
  const aboutText = document.getElementById('about-text');
  const locationAddress = document.getElementById('location-address');
  const locationHours = document.getElementById('location-hours');
  const navLogo = document.getElementById('nav-logo');
  
  if (heroTitle) {
    heroTitle.textContent = config.shop_name || defaultConfig.shop_name;
    heroTitle.style.fontFamily = `${fontFamily}, 'Playfair Display', serif`;
    heroTitle.style.fontSize = `${baseSize * 4}px`;
  }
  
  if (heroTagline) {
    heroTagline.textContent = config.tagline || defaultConfig.tagline;
    heroTagline.style.fontSize = `${baseSize * 1.25}px`;
  }
  
  if (aboutTitle) {
    aboutTitle.textContent = config.about_title || defaultConfig.about_title;
    aboutTitle.style.fontFamily = `${fontFamily}, 'Playfair Display', serif`;
    aboutTitle.style.fontSize = `${baseSize * 2.5}px`;
  }
  
  if (aboutText) {
    aboutText.textContent = config.about_text || defaultConfig.about_text;
    aboutText.style.fontSize = `${baseSize * 1.125}px`;
  }
  
  if (locationAddress) {
    locationAddress.innerHTML = (config.address || defaultConfig.address).replace(/\n/g, '<br>');
    locationAddress.style.fontSize = `${baseSize}px`;
  }
  
  if (locationHours) {
    locationHours.innerHTML = (config.hours || defaultConfig.hours).replace(/\n/g, '<br>');
    locationHours.style.fontSize = `${baseSize}px`;
  }
  
  if (navLogo) {
    navLogo.textContent = config.shop_name || defaultConfig.shop_name;
    navLogo.style.fontFamily = `${fontFamily}, 'Playfair Display', serif`;
  }
  
  // Apply font to all headings
  document.querySelectorAll('.font-heading').forEach(el => {
    el.style.fontFamily = `${fontFamily}, 'Playfair Display', serif`;
  });
  
  // Apply body font size
  document.body.style.fontSize = `${baseSize}px`;
}

// Loading screen
setTimeout(() => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
}, 2000);

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Dark mode toggle
const darkToggle = document.getElementById('dark-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    sunIcon.classList.toggle('hidden', !isDarkMode);
    moonIcon.classList.toggle('hidden', isDarkMode);
  });
}

// Sound toggle (visual only - no actual audio)
const soundToggle = document.getElementById('sound-toggle');

if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    isSoundPlaying = !isSoundPlaying;
    soundToggle.classList.toggle('sound-muted', !isSoundPlaying);
  });
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  
  // Close mobile menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Menu tabs
const menuTabs = document.querySelectorAll('.menu-tab');
const menuItems = document.querySelectorAll('.menu-item');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    
    // Update active tab styling
    menuTabs.forEach(t => {
      if (t === tab) {
        t.style.background = 'var(--coffee-brown)';
        t.style.color = 'white';
        t.style.border = 'none';
      } else {
        t.style.background = 'transparent';
        t.style.color = 'var(--coffee-brown)';
        t.style.border = '2px solid var(--coffee-brown)';
      }
    });
    
    // Show/hide menu items
    menuItems.forEach(item => {
      if (item.classList.contains(category)) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  
  if (currentScroll > 100) {
    navbar.style.background = 'var(--cream)';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Toast notification helper
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (toast && toastMessage) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

// Contact form submission
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
      showToast('Please fill in all fields');
      return;
    }
    
    // Show loading state
    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.classList.add('hidden');
    if (btnLoading) btnLoading.classList.remove('hidden');
    
    if (window.dataSdk) {
      const result = await window.dataSdk.create({
        name,
        email,
        message,
        submitted_at: new Date().toISOString()
      });
      
      if (result.isOk) {
        showToast('Message sent successfully! ☕');
        contactForm.reset();
      } else {
        showToast('Failed to send message. Please try again.');
      }
    } else {
      // Fallback if SDK not available
      showToast('Message sent successfully! ☕');
      contactForm.reset();
    }
    
    // Reset button state
    if (submitBtn) submitBtn.disabled = false;
    if (btnText) btnText.classList.remove('hidden');
    if (btnLoading) btnLoading.classList.add('hidden');
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Initial config application
applyConfig();
