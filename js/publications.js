// Publications Section Animation and Interactivity

// Simple AOS (Animate On Scroll) implementation for publications
function initPublicationsAnimations() {
  const publicationItems = document.querySelectorAll('.publication-item');
  
  // Observer options
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  // Create intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get the delay from data attribute
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        
        // Add animation class with delay
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        
        // Stop observing this element
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Start observing all publication items
  publicationItems.forEach(item => observer.observe(item));
}

// Enhanced hover effects for publications
function initPublicationsHoverEffects() {
  const publicationItems = document.querySelectorAll('.publication-item');
  
  publicationItems.forEach(item => {
    // Add subtle parallax effect on mouse move
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;
      
      // Apply subtle transform
      item.style.transform = `translateY(-5px) rotateX(${deltaY * 1.5}deg) rotateY(${deltaX * 1.5}deg)`;
    });
    
    // Reset transform on mouse leave
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
}

// Add click interaction for mobile users
function initPublicationsClickEffects() {
  const publicationItems = document.querySelectorAll('.publication-item');
  
  publicationItems.forEach(item => {
    item.addEventListener('click', () => {
      // Add a temporary highlight effect
      item.style.background = 'rgba(255, 255, 255, 0.08)';
      
      setTimeout(() => {
        item.style.background = '';
      }, 200);
    });
  });
}

// Smooth scroll to publications section (if linked from navigation)
function initPublicationsNavigation() {
  const publicationsLinks = document.querySelectorAll('a[href="#publications"]');
  
  publicationsLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const publicationsSection = document.getElementById('publications');
      if (publicationsSection) {
        publicationsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Animate citation count numbers
function initCitationAnimation() {
  const citationNumbers = document.querySelectorAll('.citation-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const citationElement = entry.target;
        const finalValue = parseInt(citationElement.textContent);
        
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 30); // 30 steps for smooth animation
        
        citationElement.textContent = '0';
        
        const timer = setInterval(() => {
          currentValue += increment;
          
          if (currentValue >= finalValue) {
            currentValue = finalValue;
            citationElement.textContent = finalValue + '+';
            clearInterval(timer);
          } else {
            citationElement.textContent = currentValue;
          }
        }, 50);
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  citationNumbers.forEach(citation => observer.observe(citation));
}

// Add typewriter effect to publication titles
function initTitleTypewriter() {
  const publicationTitles = document.querySelectorAll('.publication-title');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const titleElement = entry.target;
        const originalText = titleElement.textContent;
        
        titleElement.textContent = '';
        titleElement.style.borderRight = '2px solid #00ff6a';
        
        let i = 0;
        const typeWriter = () => {
          if (i < originalText.length) {
            titleElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
          } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
              titleElement.style.borderRight = 'none';
            }, 500);
          }
        };
        
        typeWriter();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  
  publicationTitles.forEach(title => observer.observe(title));
}

// Initialize all publications functionality
function initPublications() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initPublicationsAnimations();
      initPublicationsHoverEffects();
      initPublicationsClickEffects();
      initPublicationsNavigation();
      initCitationAnimation();
      initTitleTypewriter();
    });
  } else {
    initPublicationsAnimations();
    initPublicationsHoverEffects();
    initPublicationsClickEffects();
    initPublicationsNavigation();
    initCitationAnimation();
    initTitleTypewriter();
  }
}

// Start initialization
initPublications();