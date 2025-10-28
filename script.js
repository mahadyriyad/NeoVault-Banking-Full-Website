// ===================== DARK MODE FUNCTIONALITY =====================
const darkModeToggle = document.getElementById('darkModeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved theme preference or use OS preference
const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');

if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// ===================== NOTIFICATION DROPDOWN =====================
const notificationBell = document.getElementById('notificationBell');
const notificationDropdown = document.getElementById('notificationDropdown');

notificationBell.addEventListener('click', function(e) {
    e.stopPropagation();
    notificationDropdown.classList.toggle('show');
});

// Close notification dropdown when clicking outside
document.addEventListener('click', function() {
    notificationDropdown.classList.remove('show');
});

// ===================== USER DROPDOWN =====================
const userDropdownToggle = document.getElementById('userDropdownToggle');
const userDropdownMenu = document.getElementById('userDropdownMenu');

userDropdownToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    userDropdownMenu.classList.toggle('show');
});

// Close user dropdown when clicking outside
document.addEventListener('click', function() {
    userDropdownMenu.classList.remove('show');
});

// ===================== SEARCH FUNCTIONALITY =====================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

// Sample search data
const searchData = [
    { title: "Savings Accounts", desc: "High-interest savings accounts with flexible terms", url: "#services" },
    { title: "Home Loans", desc: "Competitive mortgage rates with flexible repayment options", url: "#services" },
    { title: "Credit Cards", desc: "Rewards, cashback, and low-interest credit cards", url: "#services" },
    { title: "Online Banking", desc: "Access your accounts anytime, anywhere", url: "#services" },
    { title: "Investment Services", desc: "Expert guidance and diverse investment options", url: "#services" },
    { title: "Contact Support", desc: "Get help from our customer service team", url: "#contact-section" },
    { title: "Bank Branches", desc: "Find our nearest branch locations", url: "#about" },
    { title: "Mobile Banking App", desc: "Download our secure mobile banking application", url: "#how-it-works" }
];

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase().trim();
    
    if (query.length === 0) {
        searchResults.classList.remove('show');
        return;
    }
    
    // Filter search results
    const filteredResults = searchData.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.desc.toLowerCase().includes(query)
    );
    
    // Display results
    if (filteredResults.length > 0) {
        searchResults.innerHTML = '';
        filteredResults.forEach(result => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-desc">${result.desc}</div>
            `;
            resultItem.addEventListener('click', function() {
                // In a real app, you would navigate to the result URL
                showNotification(`Navigating to: ${result.title}`, 'info');
                searchResults.classList.remove('show');
                searchInput.value = '';
            });
            searchResults.appendChild(resultItem);
        });
        searchResults.classList.add('show');
    } else {
        searchResults.classList.remove('show');
    }
});

searchBtn.addEventListener('click', function() {
    if (searchInput.value.trim().length > 0) {
        // In a real app, you would perform the search
        showNotification(`Searching for: ${searchInput.value}`, 'info');
        searchResults.classList.remove('show');
    }
});

// Close search results when clicking outside
document.addEventListener('click', function(e) {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('show');
    }
});

// ===================== SOCIAL LOGIN BUTTONS =====================
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const platform = this.classList.contains('facebook') ? 'Facebook' : 'Google';
        showNotification(`${platform} login would be implemented here.`, 'info');
    });
});

// ===================== LOGIN/REGISTER DROPDOWN BUTTONS =====================
document.getElementById('loginDropdownBtn').addEventListener('click', function(e) {
    e.preventDefault();
    showLoginForm();
    userDropdownMenu.classList.remove('show');
});

document.getElementById('registerDropdownBtn').addEventListener('click', function(e) {
    e.preventDefault();
    showRegisterForm();
    userDropdownMenu.classList.remove('show');
});

// ===================== ENHANCED NAVIGATION =====================
const navItems = document.querySelectorAll('.navbar-enhanced ul li');
navItems.forEach(item => {
    item.addEventListener('click', function() {
        navItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        // Update marker position
        const marker = document.getElementById('marker');
        const index = Array.from(navItems).indexOf(this);
        marker.style.left = `${index * 100 / navItems.length}%`;
    });
});

// ===================== SECOND NAVBAR ACTIVE STATE =====================
const secondNavLinks = document.querySelectorAll('.second-navbar .nav-link');
secondNavLinks.forEach(link => {
    link.addEventListener('click', function() {
        secondNavLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===================== SMOOTH SCROLLING =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===================== GALLERY SECTION FUNCTIONALITY =====================
function initGallery() {
    const filterButtons = document.querySelectorAll('.gallery-filters .btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filterValue === '*' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Add click animation to gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show image in lightbox
            const imgSrc = this.querySelector('img').src;
            const caption = this.querySelector('.gallery-caption h4').textContent;
            showImageLightbox(imgSrc, caption);
        });
    });
}

function showImageLightbox(imgSrc, caption) {
    // Create lightbox element
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    lightbox.innerHTML = `
        <div class="lightbox-content" style="max-width: 90%; max-height: 90%; position: relative;">
            <img src="${imgSrc}" alt="${caption}" style="max-width: 100%; max-height: 100%; border-radius: 10px;">
            <div class="lightbox-caption" style="color: white; text-align: center; margin-top: 15px; font-size: 1.2rem;">${caption}</div>
            <button class="lightbox-close" style="position: absolute; top: -40px; right: 0; background: none; border: none; color: white; font-size: 2rem; cursor: pointer;">×</button>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
    
    // Close lightbox on click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(lightbox);
            }, 300);
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function closeLightbox(e) {
        if (e.key === 'Escape') {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                if (lightbox.parentNode) {
                    document.body.removeChild(lightbox);
                }
            }, 300);
            document.removeEventListener('keydown', closeLightbox);
        }
    });
}

// ===================== HOW IT WORKS SECTION FUNCTIONALITY =====================
function initHowItWorks() {
    const steps = document.querySelectorAll('.works-step');
    
    // Add intersection observer for step animations
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate step number
                const stepNumber = entry.target.querySelector('.step-number');
                if (stepNumber) {
                    stepNumber.style.animation = 'bounceIn 0.8s ease forwards';
                }
            }
        });
    }, { threshold: 0.3 });
    
    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'all 0.6s ease';
        stepObserver.observe(step);
    });
    
    // Add hover effects to step content
    const stepContents = document.querySelectorAll('.step-content');
    stepContents.forEach(content => {
        content.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        content.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px) scale(1)';
        });
    });
}

// ===================== PRICING SECTION FUNCTIONALITY =====================
function initPricing() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    const pricingButtons = document.querySelectorAll('.pricing-cta .btn');
    
    // Add hover animations to pricing cards
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('popular')) {
                this.style.transform = 'translateY(-15px) scale(1.03)';
            } else {
                this.style.transform = 'translateY(-15px) scale(1.08)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('popular')) {
                this.style.transform = 'translateY(-10px) scale(1)';
            } else {
                this.style.transform = 'translateY(-10px) scale(1.05)';
            }
        });
    });
    
    // Add click handlers to pricing buttons
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.pricing-card');
            const planName = card.querySelector('.pricing-title').textContent;
            const price = card.querySelector('.pricing-amount').textContent;
            
            // Show selection animation
            this.innerHTML = '<div class="loading-spinner"></div> Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = 'Selected!';
                this.classList.remove('btn-primary');
                this.classList.add('btn-success');
                
                // Show confirmation message
                showNotification(`You've selected the ${planName} plan for ${price} per month!`, 'success');
                
                // Reset button after delay
                setTimeout(() => {
                    this.innerHTML = 'Get Started';
                    this.classList.remove('btn-success');
                    this.classList.add('btn-primary');
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    });
    
    // Add monthly/yearly toggle functionality
    const monthlyRadio = document.getElementById('monthly');
    const yearlyRadio = document.getElementById('yearly');
    
    monthlyRadio.addEventListener('change', updatePricing);
    yearlyRadio.addEventListener('change', updatePricing);
    
    function updatePricing() {
        const isYearly = yearlyRadio.checked;
        const pricingAmounts = document.querySelectorAll('.pricing-amount');
        const pricingPeriods = document.querySelectorAll('.pricing-period');
        
        pricingAmounts.forEach(amount => {
            const monthlyPrice = parseFloat(amount.getAttribute('data-monthly'));
            if (isYearly) {
                const yearlyPrice = monthlyPrice * 12 * 0.8; // 20% discount
                amount.textContent = `৳${yearlyPrice.toLocaleString('en-BD')}`;
            } else {
                amount.textContent = `৳${monthlyPrice.toLocaleString('en-BD')}`;
            }
        });
        
        pricingPeriods.forEach(period => {
            period.textContent = isYearly ? '/year' : '/month';
        });
    }
    
    // Initialize pricing data
    document.querySelectorAll('.pricing-amount').forEach(amount => {
        const priceText = amount.textContent.replace('৳', '').replace(',', '');
        amount.setAttribute('data-monthly', parseFloat(priceText));
    });
}

// ===================== CONTACT US SECTION FUNCTIONALITY =====================
function initContact() {
    const contactForm = document.querySelector('.contact-form');
    const contactMethods = document.querySelectorAll('.contact-method');
    
    // Add hover animations to contact methods
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.contact-icon');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.background = 'var(--accent-color)';
        });
        
        method.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.contact-icon');
            icon.style.transform = 'scale(1) rotate(0)';
            icon.style.background = 'var(--primary-color)';
        });
        
        // Add click functionality
        method.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            const value = this.querySelector('.contact-details p').textContent;
            
            switch(type) {
                case 'phone':
                    showNotification(`Calling: ${value}`, 'info');
                    break;
                case 'email':
                    window.location.href = `mailto:${value}`;
                    break;
                case 'address':
                    showNotification(`Opening location: ${value}`, 'info');
                    break;
            }
        });
    });
    
    // Contact form handling
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const submitButton = this.querySelector('button[type="submit"]');
            
            // Show loading state
            const originalText = submitButton.textContent;
            submitButton.innerHTML = '<div class="loading-spinner"></div> Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showNotification('Thank you for your message! We will get back to you soon.', 'success');
                contactForm.reset();
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
    
    // Initialize map (simulated)
    initMap();
}

function initMap() {
    const mapPlaceholder = document.querySelector('.map-placeholder');
    if (mapPlaceholder) {
        // Simulate map loading
        setTimeout(() => {
            mapPlaceholder.innerHTML = `
                <div style="text-align: center;">
                    <i class="fas fa-map-marker-alt" style="font-size: 3rem; margin-bottom: 15px;"></i>
                    <h4>NeoVault Bank Headquarters</h4>
                    <p>123 Finance Street, Banking District</p>
                    <p>Dhaka 1212, Bangladesh</p>
                    <button class="btn btn-light mt-3" onclick="showNotification('Opening in Google Maps...', 'info')">
                        <i class="fas fa-directions"></i> Get Directions
                    </button>
                </div>
            `;
        }, 1000);
    }
}

// ===================== LOGIN/REGISTER FUNCTIONALITY =====================
function showLoginForm() {
    document.getElementById('loginContainer').style.display = 'block';
    document.getElementById('registerContainer').style.display = 'none';
    document.getElementById('forgotPasswordContainer').style.display = 'none';
    
    // Clear messages
    document.querySelectorAll('.alert-message').forEach(msg => msg.style.display = 'none');
    
    // Scroll to login section
    document.getElementById('login').scrollIntoView({ behavior: 'smooth' });
}

function showRegisterForm() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('registerContainer').style.display = 'block';
    document.getElementById('forgotPasswordContainer').style.display = 'none';
    
    // Clear messages
    document.querySelectorAll('.alert-message').forEach(msg => msg.style.display = 'none');
    
    // Scroll to login section
    document.getElementById('login').scrollIntoView({ behavior: 'smooth' });
}

function showForgotPasswordForm() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('registerContainer').style.display = 'none';
    document.getElementById('forgotPasswordContainer').style.display = 'block';
    
    // Clear messages
    document.querySelectorAll('.alert-message').forEach(msg => msg.style.display = 'none');
    
    // Scroll to login section
    document.getElementById('login').scrollIntoView({ behavior: 'smooth' });
}

// Login form event listeners
document.getElementById('showRegisterForm').addEventListener('click', function(e) {
    e.preventDefault();
    showRegisterForm();
});

document.getElementById('showLoginForm').addEventListener('click', function(e) {
    e.preventDefault();
    showLoginForm();
});

document.getElementById('forgotPasswordLink').addEventListener('click', function(e) {
    e.preventDefault();
    showForgotPasswordForm();
});

document.getElementById('showLoginFromForgot').addEventListener('click', function(e) {
    e.preventDefault();
    showLoginForm();
});

// Form submission handlers
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        showMessage('#loginMessage', 'Please enter both username and password', 'danger');
        return;
    }
    
    // Simulate login process
    const loginButton = this.querySelector('button[type="submit"]');
    const originalText = loginButton.textContent;
    loginButton.innerHTML = '<div class="loading-spinner"></div> Logging in...';
    loginButton.disabled = true;
    
    setTimeout(() => {
        showMessage('#loginMessage', 'Login successful! Redirecting to dashboard...', 'success');
        
        // Reset button
        setTimeout(() => {
            loginButton.textContent = originalText;
            loginButton.disabled = false;
            
            // Redirect to dashboard (simulated)
            redirectToDashboard();
        }, 2000);
    }, 1500);
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const username = document.getElementById('regUser').value;
    const email = document.getElementById('regEmail').value;
    const pin = document.getElementById('regPin').value;
    const password = document.getElementById('regPass').value;
    const password2 = document.getElementById('regPass2').value;
    
    if (!name || !username || !email || !pin || !password) {
        showMessage('#registerMessage', 'Please fill all required fields', 'danger');
        return;
    }
    
    if (password !== password2) {
        showMessage('#registerMessage', 'Passwords do not match', 'danger');
        return;
    }
    
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        showMessage('#registerMessage', 'PIN must be 4 digits', 'danger');
        return;
    }
    
    // Simulate registration process
    const registerButton = this.querySelector('button[type="submit"]');
    const originalText = registerButton.textContent;
    registerButton.innerHTML = '<div class="loading-spinner"></div> Creating account...';
    registerButton.disabled = true;
    
    setTimeout(() => {
        showMessage('#registerMessage', 'Account created successfully! You can now login.', 'success');
        
        // Reset button and form
        setTimeout(() => {
            registerButton.textContent = originalText;
            registerButton.disabled = false;
            this.reset();
            
            // Show login form
            showLoginForm();
        }, 2000);
    }, 1500);
});

document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('resetEmail').value;
    
    if (!email) {
        showMessage('#forgotPasswordMessage', 'Please enter your email address', 'danger');
        return;
    }
    
    // Simulate password reset process
    const resetButton = this.querySelector('button[type="submit"]');
    const originalText = resetButton.textContent;
    resetButton.innerHTML = '<div class="loading-spinner"></div> Sending...';
    resetButton.disabled = true;
    
    setTimeout(() => {
        showMessage('#forgotPasswordMessage', 'Password reset instructions have been sent to your email', 'success');
        
        // Reset button and form
        setTimeout(() => {
            resetButton.textContent = originalText;
            resetButton.disabled = false;
            this.reset();
            
            // Show login form
            showLoginForm();
        }, 2000);
    }, 1500);
});

function showMessage(elementId, message, type = 'success') {
    const element = document.querySelector(elementId);
    element.textContent = message;
    element.className = `alert-message ${type === 'success' ? 'alert-success' : 'alert-danger'}`;
    element.style.display = 'block';
    
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function redirectToDashboard() {
    // Show loading animation
    const loadingOverlay = document.createElement('div');
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        font-size: 1.5rem;
    `;
    loadingOverlay.innerHTML = `
        <div style="text-align: center;">
            <div class="loading-spinner" style="width: 50px; height: 50px; border-width: 5px; margin-bottom: 20px;"></div>
            <p>Welcome back!</p>
            <p>Redirecting to your dashboard...</p>
        </div>
    `;
    document.body.appendChild(loadingOverlay);
    
    // Simulate dashboard loading
    setTimeout(() => {
        localStorage.setItem("loggedIn", "true");
        // In a real application, you would redirect to the actual dashboard
        window.open("dashboard.html", "_blank");
        
        // For demo purposes, show a success message
        document.body.removeChild(loadingOverlay);
        showNotification('Welcome to your dashboard!', 'success');
    }, 3000);
}


// ===================== CHATBOT FUNCTIONALITY =====================
function toggleChatbot() {
    const container = document.getElementById('chatbotContainer');
    container.classList.toggle('active');
    
    if (container.classList.contains('active')) {
        // Stop pulsing animation when chatbot is open
        document.getElementById('chatbotToggle').classList.remove('pulse');
    } else {
        // Resume pulsing animation when chatbot is closed
        setTimeout(() => {
            document.getElementById('chatbotToggle').classList.add('pulse');
        }, 1000);
    }
}

function addMessage(text, isUser = false) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatbotMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return typingDiv;
}

function hideTypingIndicator(typingDiv) {
    if (typingDiv && typingDiv.parentNode) {
        typingDiv.parentNode.removeChild(typingDiv);
    }
}

function sendChatbotMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    const typingIndicator = showTypingIndicator();
    
    // Simulate processing time
    setTimeout(() => {
        hideTypingIndicator(typingIndicator);
        
        // Get bot response
        const response = getChatbotResponse(message);
        addMessage(response);
    }, 1000 + Math.random() * 1000);
}

function getChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! I'm Mr. Bank, your virtual banking assistant. How can I help you today?";
    } else if (lowerMessage.includes('account') || lowerMessage.includes('open account')) {
        return "To open an account, you can visit any of our branches or use our online application. Would you like me to guide you through the process?";
    } else if (lowerMessage.includes('loan') || lowerMessage.includes('mortgage')) {
        return "We offer various loan options including personal loans, home loans, and business loans. What type of loan are you interested in?";
    } else if (lowerMessage.includes('interest rate') || lowerMessage.includes('rate')) {
        return "Our current interest rates vary by product. For savings accounts, we offer up to 4.5% APY. Would you like specific information about a particular product?";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('support')) {
        return "You can reach our customer support team at 1-800-NEOVAULT or via email at support@neovault.com. Our representatives are available 24/7.";
    } else if (lowerMessage.includes('branch') || lowerMessage.includes('location')) {
        return "We have over 500 branches nationwide. You can find the nearest branch using our branch locator on our website. Would you like me to help you find one?";
    } else if (lowerMessage.includes('mobile') || lowerMessage.includes('app')) {
        return "Our mobile banking app is available for both iOS and Android. You can download it from the App Store or Google Play Store.";
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        return "You're welcome! Is there anything else I can help you with today?";
    } else {
        return "I'm here to help with your banking needs. You can ask me about accounts, loans, interest rates, or our services. How can I assist you?";
    }
}

// Chatbot event listeners
document.getElementById('chatbotToggle').addEventListener('click', toggleChatbot);
document.getElementById('chatbotClose').addEventListener('click', toggleChatbot);
document.getElementById('chatbotSend').addEventListener('click', sendChatbotMessage);
document.getElementById('chatbotInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendChatbotMessage();
    }
});

// ===================== NOTIFICATION SYSTEM =====================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type} alert-dismissible fade show`;
    
    notification.innerHTML = `
        <strong>${type.charAt(0).toUpperCase() + type.slice(1)}!</strong> ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// ===================== INITIALIZATION =====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all sections
    initGallery();
    initHowItWorks();
    initPricing();
    initContact();
    
    // Add scroll animations
    initScrollAnimations();
});

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.gallery-item, .works-step, .pricing-card, .contact-method, .employee-card, .bank-goal, .service-card, .notice-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Export functions for global use
window.showNotification = showNotification;
window.toggleChatbot = toggleChatbot;
window.showImageLightbox = showImageLightbox;