// Global Variables
let currentCategory = 'current-transformers';
let currentProduct = null;
let autoPlayInterval = null;
let autoPlayEnabled = true;
let autoPlaySpeed = 5000; // 5 seconds

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const catBtns = document.querySelectorAll('.cat-btn');
const mobileCategorySelector = document.getElementById('mobileCategory');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const categorySections = document.querySelectorAll('.category-section');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
    
    // Initialize product page functionality
    if (catBtns.length > 0) {
        initializeProductsPage();
    }
    
    // Initialize contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Initialize modal close button
    if (closeModal) {
        closeModal.addEventListener('click', closeProductModal);
    }
    
    // Close modal when clicking outside
    if (productModal) {
        productModal.addEventListener('click', function(e) {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const gallery = document.getElementById('enhancedGallery');
            if (gallery && gallery.classList.contains('active')) {
                closeGallery();
            } else if (productModal && productModal.classList.contains('active')) {
                closeProductModal();
            }
        }
    });
    
    // Set active navigation based on current page
    setActiveNavigation();
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Initialize sliders
    initializeSliders();
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Set Active Navigation
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Handle Navbar Scroll Effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    }
}

// Product Page Initialization
function initializeProductsPage() {
    // Set default category
    showCategory(currentCategory);
    
    // Setup category buttons
    catBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            catBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show selected category
            const category = this.dataset.category;
            showCategory(category);
            
            // Update URL hash
            window.history.pushState(null, '', `#${category}`);
        });
    });
    
    // Setup mobile category selector
    if (mobileCategorySelector) {
        mobileCategorySelector.addEventListener('change', function() {
            const category = this.value;
            
            // Update active button
            catBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.category === category) {
                    btn.classList.add('active');
                }
            });
            
            // Show selected category
            showCategory(category);
            
            // Update URL hash
            window.history.pushState(null, '', `#${category}`);
        });
    }
    
    // Check URL hash on load
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetSection = document.getElementById(hash);
        if (targetSection) {
            currentCategory = hash;
            showCategory(currentCategory);
            
            // Update active button
            catBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.category === currentCategory) {
                    btn.classList.add('active');
                }
            });
            
            // Update mobile selector
            if (mobileCategorySelector) {
                mobileCategorySelector.value = currentCategory;
            }
        }
    }
}

// Show Category
function showCategory(category) {
    currentCategory = category;
    
    // Stop any running auto-play
    stopAutoPlay();
    
    // Hide all category sections
    categorySections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected category
    const selectedSection = document.getElementById(category);
    if (selectedSection) {
        selectedSection.classList.add('active');
        
        // Reset slider to first slide
        const slider = selectedSection.querySelector('.slider-wrapper');
        if (slider) {
            const slides = slider.querySelectorAll('.slider-slide');
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === 0) slide.classList.add('active');
            });
            
            // Update dots
            const dots = selectedSection.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.remove('active');
                if (index === 0) dot.classList.add('active');
            });
        }
        
        // Scroll to category section
        setTimeout(() => {
            selectedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Initialize Sliders
function initializeSliders() {
    // Add event listeners to all sliders
    document.querySelectorAll('.category-slider').forEach(slider => {
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dots = slider.querySelectorAll('.dot');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                navigateSlide(slider, -1);
                resetAutoPlay(slider);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                navigateSlide(slider, 1);
                resetAutoPlay(slider);
            });
        }
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.dataset.slide);
                goToSlide(slider, slideIndex);
                resetAutoPlay(slider);
            });
        });
    });
    
    // Start auto-play for initial category
    const initialSection = document.getElementById(currentCategory);
    if (initialSection) {
        startAutoPlay(initialSection);
    }
}

// Navigate Slide
function navigateSlide(slider, direction) {
    const wrapper = slider.querySelector('.slider-wrapper');
    const slides = wrapper.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.dot');
    
    let currentIndex = -1;
    slides.forEach((slide, index) => {
        if (slide.classList.contains('active')) {
            currentIndex = index;
        }
    });
    
    if (currentIndex === -1) return;
    
    // Calculate new index
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    
    // Update slides
    slides[currentIndex].classList.remove('active');
    slides[newIndex].classList.add('active');
    
    // Update dots
    dots[currentIndex].classList.remove('active');
    dots[newIndex].classList.add('active');
}

// Go to Specific Slide
function goToSlide(slider, slideIndex) {
    const wrapper = slider.querySelector('.slider-wrapper');
    const slides = wrapper.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.dot');
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === slideIndex);
    });
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === slideIndex);
    });
}

// Start Auto-play
function startAutoPlay(section) {
    if (!autoPlayEnabled) return;
    
    const slider = section.querySelector('.category-slider');
    if (!slider) return;
    
    // Clear any existing interval
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    
    // Start new interval
    autoPlayInterval = setInterval(() => {
        navigateSlide(slider, 1);
    }, autoPlaySpeed);
}

// Stop Auto-play
function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

// Reset Auto-play
function resetAutoPlay(slider) {
    stopAutoPlay();
    
    if (autoPlayEnabled) {
        const section = slider.closest('.category-section');
        startAutoPlay(section);
    }
}

// Open Product Modal
function openProductModal(productId) {
    if (!productModal) return;
    
    // Find product in database
    const product = findProductById(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Populate modal content
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    
    // Populate specifications
    const specsList = document.getElementById('modalSpecs');
    specsList.innerHTML = '';
    
    // Add specifications
    if (product.specs && product.specs.length > 0) {
        product.specs.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });
    }
    
    // Add applications if available
    if (product.applications && product.applications.length > 0) {
        const applicationsTitle = document.createElement('h4');
        applicationsTitle.textContent = 'Applications';
        applicationsTitle.style.marginTop = '1.5rem';
        applicationsTitle.style.color = 'var(--primary-color)';
        specsList.appendChild(applicationsTitle);
        
        product.applications.forEach(app => {
            const li = document.createElement('li');
            li.textContent = app;
            li.style.color = 'var(--accent-color)';
            specsList.appendChild(li);
        });
    }
    
    // Store current product
    currentProduct = product;
    
    // Show modal with animation
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add animation to modal
    const modal = document.querySelector('.modal');
    modal.style.animation = 'fadeInUp 0.5s ease';
}

// Find Product by ID
function findProductById(productId) {
    // This is a placeholder function
    // In a real implementation, you would search through your product database
    return null;
}

// Close Product Modal
function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset modal animation
    const modal = document.querySelector('.modal');
    if (modal) modal.style.animation = '';
}

// Handle Contact Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        company: document.getElementById('company')?.value || '',
        country: document.getElementById('country')?.value || '',
        product: document.getElementById('product')?.value || '',
        subject: document.getElementById('subject')?.value || '',
        message: document.getElementById('message')?.value || '',
        requirements: document.getElementById('requirements')?.value || '',
        newsletter: document.getElementById('newsletter')?.checked || false,
        terms: document.getElementById('terms')?.checked || false
    };
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message || !formData.terms) {
        alert('Please fill in all required fields and accept the terms.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phoneRegex.test(formData.phone)) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this to a server
    console.log('Form submitted:', formData);
    
    // Show success message with animation
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="btn-text">Sending...</span><span class="btn-icon">⏳</span>';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div style="background: #4CAF50; color: white; padding: 1rem; border-radius: var(--border-radius); margin-bottom: 1rem; text-align: center;">
                <h3 style="color: white; margin-bottom: 0.5rem;">✅ Message Sent Successfully!</h3>
                <p style="margin: 0; opacity: 0.9;">Thank you for your inquiry. Our team will contact you within 24 hours.</p>
            </div>
        `;
        
        // Insert before form
        contactForm.parentNode.insertBefore(successMessage, contactForm);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
    }, 1500);
}

// Download Brochure Function
function downloadBrochure() {
    if (!currentProduct) return;
    
    // Show downloading message
    const inquireBtn = document.querySelector('.modal-actions .btn-outline');
    if (inquireBtn) {
        const originalText = inquireBtn.textContent;
        inquireBtn.textContent = 'Downloading...';
        inquireBtn.disabled = true;
        
        // Simulate download
        setTimeout(() => {
            // Create a mock brochure content
            const brochureContent = `
                Product: ${currentProduct.name}
                Description: ${currentProduct.description}
                
                Technical Specifications:
                ${currentProduct.specs.join('\n')}
                
                ${currentProduct.applications ? 'Applications:\n' + currentProduct.applications.join('\n') : ''}
                
                For more information, contact:
                Asmita Electricals
                asmitaelectricals2005@gmail.com
                +91 9422584613
            `;
            
            // Create a blob and download link
            const blob = new Blob([brochureContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${currentProduct.name.replace(/\s+/g, '_')}_Brochure.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            // Show success message
            alert('Brochure downloaded successfully!');
            
            // Reset button
            inquireBtn.textContent = originalText;
            inquireBtn.disabled = false;
        }, 1000);
    }
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        // Check if it's a category link on products page
        if (href.startsWith('#') && href.length > 1) {
            const targetId = href.substring(1);
            
            // If on products page and it's a category
            if (catBtns.length > 0) {
                const targetSection = document.getElementById(targetId);
                if (targetSection && targetSection.classList.contains('category-section')) {
                    e.preventDefault();
                    showCategory(targetId);
                    return;
                }
            }
        }
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Global function to filter products (for footer links)
window.filterProducts = function(category) {
    if (catBtns.length > 0) {
        const targetSection = document.getElementById(category);
        if (targetSection) {
            showCategory(category);
            
            // Update active button
            catBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.category === category) {
                    btn.classList.add('active');
                }
            });
            
            // Update mobile selector
            if (mobileCategorySelector) {
                mobileCategorySelector.value = category;
            }
            
            // Scroll to products section
            const productsPage = document.querySelector('.products-page');
            if (productsPage) {
                productsPage.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
};