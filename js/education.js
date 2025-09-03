// Education Section Animation and Interactivity

// Simple AOS (Animate On Scroll) implementation
function initEducationAnimations() {
  const educationItems = document.querySelectorAll('.education-item');
  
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

  // Start observing all education items
  educationItems.forEach(item => observer.observe(item));
}

// Enhanced hover effects
function initEducationHoverEffects() {
  const educationItems = document.querySelectorAll('.education-item');
  
  educationItems.forEach(item => {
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
      item.style.transform = `translateY(-5px) rotateX(${deltaY * 2}deg) rotateY(${deltaX * 2}deg)`;
    });
    
    // Reset transform on mouse leave
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
}

// Add click interaction for mobile users
function initEducationClickEffects() {
  const educationItems = document.querySelectorAll('.education-item');
  
  educationItems.forEach(item => {
    item.addEventListener('click', () => {
      // Add a temporary highlight effect
      item.style.background = 'rgba(255, 255, 255, 0.08)';
      
      setTimeout(() => {
        item.style.background = '';
      }, 200);
    });
  });
}

// Smooth scroll to education section (if linked from navigation)
function initEducationNavigation() {
  const educationLinks = document.querySelectorAll('a[href="#education"]');
  
  educationLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const educationSection = document.getElementById('education');
      if (educationSection) {
        educationSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Add typing animation to GPA values
function initGPAAnimation() {
  const gpaValues = document.querySelectorAll('.gpa-value');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const gpaElement = entry.target;
        const finalValue = gpaElement.textContent;
        
        // Extract numeric value for animation
        const numericValue = parseFloat(finalValue);
        const isOutOfTen = finalValue.includes('/10');
        
        let currentValue = 0;
        const increment = numericValue / 15; // 50 steps for smooth animation
        
        gpaElement.textContent = '0' + (isOutOfTen ? '/10' : '/4');
        
        const timer = setInterval(() => {
          currentValue += increment;
          
          if (currentValue >= numericValue) {
            currentValue = numericValue;
            gpaElement.textContent = finalValue;
            clearInterval(timer);
          } else {
            gpaElement.textContent = currentValue.toFixed(2) + (isOutOfTen ? '/10' : '/4');
          }
        }, 50);
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  gpaValues.forEach(gpa => observer.observe(gpa));
}

// Initialize all education functionality
function initEducation() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initEducationAnimations();
      initEducationHoverEffects();
      initEducationClickEffects();
      initEducationNavigation();
      initGPAAnimation();
    });
  } else {
    initEducationAnimations();
    initEducationHoverEffects();
    initEducationClickEffects();
    initEducationNavigation();
    initGPAAnimation();
  }
}

// Start initialization
initEducation();