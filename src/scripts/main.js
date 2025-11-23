// Corefinity Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.nav-content') && navMenu.classList.contains('active')) {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Mobile Dropdown Toggles
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown, .nav-item.has-mega');
  
  dropdownItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    
    // Only apply to mobile
    if (window.innerWidth <= 992) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        item.classList.toggle('active');
        
        // Close other dropdowns
        dropdownItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });
      });
    }
  });
  
  // Reapply mobile logic on window resize
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (window.innerWidth > 992) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
        dropdownItems.forEach(item => item.classList.remove('active'));
      }
    }, 250);
  });
  
  // Sticky Header on Scroll
  const header = document.querySelector('.header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') {
        e.preventDefault();
        return;
      }
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
          mobileToggle.classList.remove('active');
          navMenu.classList.remove('active');
          document.body.style.overflow = '';
        }
        
        // Smooth scroll to target
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Form Submission Handling (with validation)
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get all required fields
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = 'var(--error)';
          
          // Remove error style on input
          field.addEventListener('input', function() {
            this.style.borderColor = '';
          }, { once: true });
        }
      });
      
      if (isValid) {
        // Show success message (in a real app, this would submit to a server)
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
          submitButton.textContent = '✓ Sent Successfully!';
          submitButton.style.backgroundColor = 'var(--success)';
          
          // Reset form
          setTimeout(() => {
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.backgroundColor = '';
          }, 2000);
        }, 1000);
      } else {
        // Show error message
        alert('Please fill in all required fields.');
      }
    });
  });
  
  // Search Functionality (Basic Implementation)
  const searchInput = document.querySelector('.support-search-input');
  const searchButton = document.querySelector('.support-search-btn');
  
  if (searchInput && searchButton) {
    searchButton.addEventListener('click', function() {
      const searchQuery = searchInput.value.trim();
      
      if (searchQuery) {
        // In a real app, this would search the knowledge base
        console.log('Searching for:', searchQuery);
        alert(`Searching for: "${searchQuery}"\n\nThis is a demo. In production, this would search the knowledge base.`);
      } else {
        searchInput.focus();
      }
    });
    
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchButton.click();
      }
    });
  }
  
  // Animate elements on scroll (fade in)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe cards and other elements
  const animatedElements = document.querySelectorAll('.card, .solution-card, .pricing-card, .testimonial-card, .tier-card, .contact-method-card, .topic-category, .doc-card');
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
  
  // Logo Slider Animation (Optional Enhancement)
  const logoSlider = document.querySelector('.logo-slider');
  
  if (logoSlider) {
    // Add hover pause functionality
    logoSlider.addEventListener('mouseenter', function() {
      this.style.animationPlayState = 'paused';
    });
    
    logoSlider.addEventListener('mouseleave', function() {
      this.style.animationPlayState = 'running';
    });
  }
  
  // Pricing Toggle (if needed for monthly/annual pricing)
  const pricingToggles = document.querySelectorAll('.pricing-toggle');
  
  pricingToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
      const isAnnual = this.classList.toggle('annual');
      
      // Update pricing display
      const priceAmounts = document.querySelectorAll('.price-amount');
      priceAmounts.forEach(amount => {
        const monthlyPrice = parseInt(amount.dataset.monthly || amount.textContent);
        const annualPrice = Math.floor(monthlyPrice * 12 * 0.8 / 12); // 20% discount
        
        amount.textContent = isAnnual ? annualPrice : monthlyPrice;
      });
    });
  });
  
  // Add Copy to Clipboard functionality for code blocks (if any)
  const codeBlocks = document.querySelectorAll('pre code');
  
  codeBlocks.forEach(codeBlock => {
    const copyButton = document.createElement('button');
    copyButton.textContent = 'Copy';
    copyButton.className = 'copy-code-btn';
    copyButton.style.cssText = 'position: absolute; top: 10px; right: 10px; padding: 5px 10px; background: var(--primary); color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;';
    
    const pre = codeBlock.parentElement;
    pre.style.position = 'relative';
    pre.appendChild(copyButton);
    
    copyButton.addEventListener('click', function() {
      navigator.clipboard.writeText(codeBlock.textContent).then(() => {
        copyButton.textContent = 'Copied!';
        setTimeout(() => {
          copyButton.textContent = 'Copy';
        }, 2000);
      });
    });
  });
  
  // Console welcome message
  console.log('%c👋 Welcome to Corefinity!', 'font-size: 20px; font-weight: bold; color: #0066cc;');
  console.log('%cLooking for a career in web hosting? Check out our careers page!', 'font-size: 14px; color: #4a5568;');
  
});

// Utility Functions

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Format number with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}
