
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
  });
  
  document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const scrollToTopBtn = document.getElementById('scrollToTop');
  
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        if (scrollToTopBtn) {
          scrollToTopBtn.classList.add('show');
        }
      } else {
        navbar.classList.remove('scrolled');
        if (scrollToTopBtn) {
          scrollToTopBtn.classList.remove('show');
        }
      }
    });
  
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
  
      document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
  
      const navLinks = navMenu.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', function() {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        });
      });
    }
  
    if (scrollToTopBtn) {
      scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
  
    function animateStats() {
      if (hasAnimated) return;
  
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
  
        const updateNumber = () => {
          current += increment;
          if (current < target) {
            stat.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateNumber);
          } else {
            stat.textContent = target.toLocaleString();
            hasAnimated = true;
          }
        };
  
        updateNumber();
      });
    }
  
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      const observerOptions = {
        threshold: 0.5
      };
  
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateStats();
          }
        });
      }, observerOptions);
  
      observer.observe(statsSection);
    }
  
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');
    let currentTestimonial = 0;
  
    if (testimonialCards.length > 0) {
      testimonialCards.forEach((card, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showTestimonial(index));
        if (dotsContainer) {
          dotsContainer.appendChild(dot);
        }
      });
  
      function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialCards[index].classList.add('active');
  
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
  
        currentTestimonial = index;
      }
  
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
          showTestimonial(currentTestimonial);
        });
      }
  
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
          showTestimonial(currentTestimonial);
        });
      }
  
      setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
      }, 5000);
    }
  
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      if (question) {
        question.addEventListener('click', () => {
          const isActive = item.classList.contains('active');
  
          faqItems.forEach(faq => faq.classList.remove('active'));
  
          if (!isActive) {
            item.classList.add('active');
          }
        });
      }
    });
  
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item-full');
  
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
  
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
  
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
  
          if (filter === 'all' || category === filter) {
            item.classList.remove('hide');
            item.style.animation = 'fadeIn 0.5s ease';
          } else {
            item.classList.add('hide');
          }
        });
      });
    });
  
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeLightbox = document.getElementById('closeLightbox');
    const prevImage = document.getElementById('prevImage');
    const nextImage = document.getElementById('nextImage');
    const viewBtns = document.querySelectorAll('.view-btn');
    let currentImageIndex = 0;
    let imageArray = [];
  
    viewBtns.forEach((btn, index) => {
      const imgSrc = btn.getAttribute('data-img');
      imageArray.push(imgSrc);
  
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        currentImageIndex = index;
        showLightboxImage(imgSrc);
      });
    });
  
    function showLightboxImage(src) {
      if (lightboxImage && lightbox) {
        lightboxImage.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  
    if (closeLightbox) {
      closeLightbox.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    }
  
    if (lightbox) {
      lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
          lightbox.classList.remove('active');
          document.body.style.overflow = 'auto';
        }
      });
    }
  
    if (prevImage && imageArray.length > 0) {
      prevImage.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + imageArray.length) % imageArray.length;
        showLightboxImage(imageArray[currentImageIndex]);
      });
    }
  
    if (nextImage && imageArray.length > 0) {
      nextImage.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % imageArray.length;
        showLightboxImage(imageArray[currentImageIndex]);
      });
    }
  
    document.addEventListener('keydown', function(e) {
      if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
          lightbox.classList.remove('active');
          document.body.style.overflow = 'auto';
        } else if (e.key === 'ArrowLeft' && imageArray.length > 0) {
          currentImageIndex = (currentImageIndex - 1 + imageArray.length) % imageArray.length;
          showLightboxImage(imageArray[currentImageIndex]);
        } else if (e.key === 'ArrowRight' && imageArray.length > 0) {
          currentImageIndex = (currentImageIndex + 1) % imageArray.length;
          showLightboxImage(imageArray[currentImageIndex]);
        }
      }
    });
  
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      const inputs = contactForm.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        if (input.type !== 'date') {
          input.setAttribute('placeholder', ' ');
        }
      });
  
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
  
        const formMessage = document.getElementById('formMessage');
        const formData = new FormData(contactForm);
  
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const service = formData.get('service');
        const eventDate = formData.get('eventDate');
        const message = formData.get('message');
  
        if (!firstName || !lastName || !email || !phone || !service || !eventDate || !message) {
          formMessage.textContent = 'Please fill in all required fields.';
          formMessage.className = 'form-message error';
          return;
        }
  
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          formMessage.textContent = 'Please enter a valid email address.';
          formMessage.className = 'form-message error';
          return;
        }
  
        const phoneRegex = /^[0-9]{10,}$/;
        const cleanPhone = phone.replace(/\D/g, '');
        if (!phoneRegex.test(cleanPhone)) {
          formMessage.textContent = 'Please enter a valid phone number.';
          formMessage.className = 'form-message error';
          return;
        }
  
        contactForm.reset();
  
        formMessage.textContent = 'Thank you for your message! We will get back to you within 24 hours.';
        formMessage.className = 'form-message success';
  
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
  
        console.log('Form submitted:', {
          firstName,
          lastName,
          email,
          phone,
          service,
          eventDate,
          message
        });
      });
    }
  
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', function(e) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
  
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });
  
      btn.addEventListener('mouseleave', function() {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  
    const liquidBtns = document.querySelectorAll('.liquid-btn');
    liquidBtns.forEach(btn => {
      btn.addEventListener('mouseenter', function(e) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255,255,255,0.1)';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.transition = 'width 0.6s, height 0.6s';
        ripple.style.pointerEvents = 'none';
  
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
  
        ripple.style.left = e.clientX - rect.left + 'px';
        ripple.style.top = e.clientY - rect.top + 'px';
  
        btn.appendChild(ripple);
  
        setTimeout(() => {
          ripple.style.width = size * 2 + 'px';
          ripple.style.height = size * 2 + 'px';
        }, 10);
  
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
      });
  
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });
  
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
  
    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      if (linkPath === currentPath || (currentPath === '/' && linkPath.includes('index.html'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  
    const animatedSections = document.querySelectorAll('[data-aos]');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, {
      threshold: 0.1
    });
  
    animatedSections.forEach(section => {
      sectionObserver.observe(section);
    });
  });
  
  window.addEventListener('load', function() {
    document.body.classList.add('loaded');
  
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    });
  
    lazyImages.forEach(img => imageObserver.observe(img));
  });