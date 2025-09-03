// Work Experience Section Animation and Interactivity

// Initialize work experience animations
function initWorkExperienceAnimations() {
  const workItems = document.querySelectorAll('.work-item');
  
  // Observer options for entrance animations
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  // Create intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get the animation delay from CSS or calculate based on index
        const index = Array.from(workItems).indexOf(entry.target);
        const delay = index * 200; // 200ms delay between each item
        
        // Add animation class with delay
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        
        // Stop observing this element
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Start observing all work items
  workItems.forEach(item => observer.observe(item));
}

// Enhanced hover effects with 3D transforms
function initWorkExperienceHoverEffects() {
  const workContents = document.querySelectorAll('.work-content');
  
  workContents.forEach(content => {
    // Add 3D hover effect
    content.addEventListener('mouseenter', () => {
      // Add subtle glow effect to timeline dot
      const workItem = content.closest('.work-item');
      const timelineDot = workItem.querySelector('.timeline-dot');
      if (timelineDot) {
        timelineDot.style.boxShadow = '0 0 20px rgba(0, 255, 106, 0.5)';
      }
      
      // Highlight achievements on hover
      const achievements = content.querySelectorAll('.work-achievements li');
      achievements.forEach((achievement, index) => {
        setTimeout(() => {
          achievement.style.color = '#fff';
          achievement.style.transform = 'translateX(5px)';
        }, index * 50);
      });
    });
    
    content.addEventListener('mouseleave', () => {
      // Reset timeline dot
      const workItem = content.closest('.work-item');
      const timelineDot = workItem.querySelector('.timeline-dot');
      if (timelineDot) {
        timelineDot.style.boxShadow = '';
      }
      
      // Reset achievements
      const achievements = content.querySelectorAll('.work-achievements li');
      achievements.forEach(achievement => {
        achievement.style.color = '#ddd';
        achievement.style.transform = 'translateX(0)';
      });
    });

    // Add parallax effect on mouse move
    content.addEventListener('mousemove', (e) => {
      const rect = content.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;
      
      // Apply subtle 3D transform
      content.style.transform = `translateY(-8px) rotateX(${deltaY * 3}deg) rotateY(${deltaX * 3}deg)`;
    });
    
    // Reset transform on mouse leave
    content.addEventListener('mouseleave', () => {
      content.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
}

// Animate numbers and percentages
function initWorkExperienceNumberAnimations() {
  const workItems = document.querySelectorAll('.work-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find all numbers in the achievement text
        const achievements = entry.target.querySelectorAll('.work-achievements li');
        
        achievements.forEach(achievement => {
          const text = achievement.innerHTML;
          // Match numbers with % or $ or other units
          const numberMatches = text.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*(%|\$|s|K\+|x)/g);
          
          if (numberMatches) {
            numberMatches.forEach(match => {
              // Extract the number part
              const numberPart = match.match(/\d+(?:,\d+)*(?:\.\d+)?/)[0];
              const unit = match.replace(numberPart, '');
              const finalValue = parseFloat(numberPart.replace(/,/g, ''));
              
              // Create animated span
              const span = document.createElement('span');
              span.className = 'highlight';
              
              // Start animation
              let currentValue = 0;
              const increment = finalValue / 30; // 30 steps
              const timer = setInterval(() => {
                currentValue += increment;
                
                if (currentValue >= finalValue) {
                  span.textContent = numberPart + unit;
                  clearInterval(timer);
                } else {
                  span.textContent = Math.floor(currentValue) + unit;
                }
              }, 50);
              
              // Replace the number in the original text
              achievement.innerHTML = text.replace(match, span.outerHTML);
            });
          }
        });
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  workItems.forEach(item => observer.observe(item));
}

// Add click interaction for mobile
function initWorkExperienceMobileInteractions() {
  const workContents = document.querySelectorAll('.work-content');
  
  workContents.forEach(content => {
    content.addEventListener('click', () => {
      // Add temporary highlight on mobile tap
      content.style.background = 'rgba(255, 255, 255, 0.08)';
      content.style.borderColor = 'rgba(0, 255, 106, 0.3)';
      
      setTimeout(() => {
        content.style.background = '';
        content.style.borderColor = '';
      }, 300);
    });
  });
}

// Smooth scroll to work experience section
function initWorkExperienceNavigation() {
  const workLinks = document.querySelectorAll('a[href="#work"], a[href="#experience"], a[href="#work-experience"]');
  
  workLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const workSection = document.getElementById('work-experience') || 
                         document.querySelector('.work-experience-section');
      if (workSection) {
        workSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Timeline line progress animation
function initTimelineProgress() {
  const timelineLine = document.querySelector('.timeline-line');
  if (!timelineLine) return;
  
  // Create progress indicator
  const progressLine = document.createElement('div');
  progressLine.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 0%;
    background: linear-gradient(180deg, #00ff6a, #0080ff);
    transition: height 0.3s ease;
  `;
  timelineLine.appendChild(progressLine);
  
  // Update progress on scroll
  const updateTimelineProgress = () => {
    const workSection = document.querySelector('.work-experience-section');
    if (!workSection) return;
    
    const sectionTop = workSection.offsetTop;
    const sectionHeight = workSection.offsetHeight;
    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    // Calculate progress
    const startProgress = Math.max(0, scrollTop + windowHeight - sectionTop);
    const progress = Math.min(1, startProgress / sectionHeight);
    
    progressLine.style.height = (progress * 100) + '%';
  };
  
  window.addEventListener('scroll', updateTimelineProgress);
  updateTimelineProgress(); // Initial call
}

// Add pulse animation to timeline dots
function initTimelineDotPulse() {
  const timelineDots = document.querySelectorAll('.timeline-dot');
  
  timelineDots.forEach((dot, index) => {
    // Add staggered pulse animation
    setTimeout(() => {
      dot.style.animation = 'pulse 2s ease-in-out infinite';
    }, index * 500);
  });
  
  // Add CSS for pulse animation if not exists
  if (!document.querySelector('#timeline-dot-styles')) {
    const style = document.createElement('style');
    style.id = 'timeline-dot-styles';
    style.textContent = `
      @keyframes pulse {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(0, 255, 106, 0.7);
        }
        50% {
          box-shadow: 0 0 0 10px rgba(0, 255, 106, 0);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Intersection observer for work experience section visibility
function initWorkExperienceSectionObserver() {
  const workSection = document.querySelector('.work-experience-section');
  if (!workSection) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Section is visible, start timeline animations
        initTimelineDotPulse();
        initTimelineProgress();
      }
    });
  }, { threshold: 0.1 });
  
  observer.observe(workSection);
}

// Initialize all work experience functionality
function initWorkExperience() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initWorkExperienceAnimations();
      initWorkExperienceHoverEffects();
      initWorkExperienceNumberAnimations();
      initWorkExperienceMobileInteractions();
      initWorkExperienceNavigation();
      initWorkExperienceSectionObserver();
    });
  } else {
    initWorkExperienceAnimations();
    initWorkExperienceHoverEffects();
    initWorkExperienceNumberAnimations();
    initWorkExperienceMobileInteractions();
    initWorkExperienceNavigation();
    initWorkExperienceSectionObserver();
  }
}

// Start initialization
initWorkExperience();