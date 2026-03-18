// Add interaction effects
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header transparency on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 10, 0.85)';
            header.style.borderBottom = '1px solid var(--surface-border)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'transparent';
            header.style.borderBottom = '1px solid transparent';
            header.style.boxShadow = 'none';
        }
    });

    // Add 3D tilt effect to product cards
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // Simple interaction for Add to Cart buttons
    const cartBtns = document.querySelectorAll('.add-to-cart-btn');
    cartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.innerText;
            this.innerText = 'Added!';
            this.style.background = 'var(--accent-1)';
            this.style.borderColor = 'var(--accent-1)';
            
            // Add a small shake animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
            
            setTimeout(() => {
                this.innerText = originalText;
                this.style.background = 'var(--accent-2)';
                this.style.borderColor = 'var(--accent-2)';
            }, 2000);
        });
    });

    // Simple interaction for Shop Now buttons
    const shopNowBtns = document.querySelectorAll('.shop-now-btn');
    shopNowBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.innerText;
            this.innerText = 'Redirecting...';
            
            // Add pulse effect
            this.classList.add('pulse-glow');
            
            setTimeout(() => {
                window.location.href = 'checkout.html';
            }, 600);
        });
    });

    // Seller Registration Form Submission Interaction
    const registrationForm = document.getElementById('sellerRegistrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('.submit-btn');
            const originalText = btn.innerText;
            
            // Show loading state
            btn.innerText = 'Creating Account...';
            btn.style.opacity = '0.8';
            btn.style.pointerEvents = 'none';
            
            // Simulate API request
            setTimeout(() => {
                btn.innerText = 'Account Created Successfully!';
                btn.style.background = '#10b981'; // Success green
                btn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
                
                // Reset form
                this.reset();
                
                // Show success animation
                btn.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    btn.style.transform = 'scale(1)';
                }, 200);
                
                // Revert button after 3 seconds
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.style.boxShadow = '';
                    btn.style.opacity = '1';
                    btn.style.pointerEvents = 'auto';
                }, 3000);
            }, 1500);
        });
    }

    // Dynamic Catalog Rendering and Filtering Logic
    const productGrid = document.getElementById('productGridContainer');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (productGrid && window.catalogData) {
        let filteredProducts = [...window.catalogData];

        // Function to create a product card HTML
        function createProductCard(product) {
            const badgeHTML = product.badge ? `<span class="badge" style="position: absolute; top: 1rem; right: 1rem; z-index: 10; margin: 0; padding: 0.3rem 0.8rem;">${product.badge}</span>` : '';
            const isInWishlist = isProductInWishlist(product.id);
            const wishlistBtnClass = isInWishlist ? 'wishlist-btn active' : 'wishlist-btn';
            
            return `
                <div class="product-card" data-category="${product.category}">
                    ${badgeHTML}
                    <div class="product-img-box">
                        <a href="#products">
                            <img src="${product.image}" alt="${product.title}" class="product-img">
                        </a>
                    </div>
                    <div class="product-info">
                        <div class="product-header">
                            <h3>${product.title.toUpperCase()}</h3>
                            <button class="${wishlistBtnClass}" onclick="toggleWishlist(event, ${product.id}, '${product.title}', '${product.price}', '${product.image}')" title="Add to Wishlist">
                                <svg class="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                        </div>
                        <p class="desc">${product.description.toUpperCase()}</p>
                        <div class="price-row">
                            <p class="price">₹${formatPrice(product.price)} ONLY</p>
                            <div class="action-buttons">
                                <button class="btn add-to-cart-btn" onclick="addToCart(this)">Add to Cart</button>
                                <button class="btn shop-now-btn" onclick="shopNow(this, ${product.id})">Shop Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Apply filters (search & category)
        function applyFilters() {
            filteredProducts = window.catalogData.filter(product => {
                const searchMatch = product.title.toLowerCase().includes(currentFilters.search) || 
                                    product.description.toLowerCase().includes(currentFilters.search);
                const categoryMatch = currentFilters.category === 'all' || product.category === currentFilters.category;
                return searchMatch && categoryMatch;
            });
            
            currentPage = 1; // Reset pagination on new filter
            renderProducts(true);
        }

        // Render products to screen
        function renderProducts(clearGrid = false) {
            if (clearGrid) {
                productGrid.innerHTML = '';
            }
            
            const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
            const endIdx = startIdx + ITEMS_PER_PAGE;
            const productsToShow = filteredProducts.slice(startIdx, endIdx);
            
            if (productsToShow.length === 0 && clearGrid) {
                productGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem;"><h3>No products found matching your criteria.</h3></div>';
                loadMoreBtn.style.display = 'none';
                return;
            }

            productsToShow.forEach(product => {
                // We use template parsing to add event listeners correctly
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = createProductCard(product);
                const cardElement = tempDiv.firstElementChild;
                
                // Re-apply hover tilt effects for new cards
                applyTiltEffect(cardElement);
                
                productGrid.appendChild(cardElement);
            });

            // Toggle Load More button
            if (endIdx >= filteredProducts.length) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'inline-block';
            }
            
            // Sync all wishlist buttons with current wishlist state
            syncWishlistButtons();
        }

        // Load More click
        loadMoreBtn.addEventListener('click', () => {
            currentPage++;
            renderProducts(false);
        });

        // Search input
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value.toLowerCase();
            applyFilters();
        });

        // Category buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Set category filter
                currentFilters.category = btn.getAttribute('data-category');
                applyFilters();
            });
        });

        // Initial render
        renderProducts(true);
    }
});

// Helper functions for dynamic buttons
window.addToCart = function(btnElement) {
    const originalText = btnElement.innerText;
    btnElement.innerText = 'Added!';
    btnElement.style.background = 'var(--accent-1)';
    btnElement.style.borderColor = 'var(--accent-1)';
    
    // Add a small shake animation
    btnElement.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btnElement.style.transform = 'scale(1)';
    }, 100);
    
    setTimeout(() => {
        btnElement.innerText = originalText;
        btnElement.style.background = 'var(--accent-2)';
        btnElement.style.borderColor = 'var(--accent-2)';
    }, 2000);
};

window.shopNow = function(btnElement, productId) {
    const product = window.catalogData.find(p => p.id === productId);
    if (product) {
        openOrderModal(product);
    }
};

// Extracted tilt effect function for dynamic cards
function applyTiltEffect(card) {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
}

// ============ WISHLIST FUNCTIONS ============

// Get wishlist from localStorage
function getWishlist() {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

// Save wishlist to localStorage
function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

// Check if product is in wishlist
function isProductInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.some(item => item.id === productId);
}

// Toggle wishlist item
window.toggleWishlist = function(event, productId, productTitle, productPrice, productImage) {
    event.preventDefault();
    event.stopPropagation();
    
    let wishlist = getWishlist();
    const index = wishlist.findIndex(item => item.id === productId);
    
    const btn = event.target.closest('.wishlist-btn');
    
    if (index > -1) {
        // Remove from wishlist
        wishlist.splice(index, 1);
        btn.classList.remove('active');
        showNotification('Removed from Wishlist');
    } else {
        // Add to wishlist
        wishlist.push({
            id: productId,
            title: productTitle,
            price: formatPrice(productPrice),
            image: productImage
        });
        btn.classList.add('active');
        showNotification('Added to Wishlist');
    }
    
    saveWishlist(wishlist);
    
    // Sync all wishlist buttons to ensure consistency
    syncWishlistButtons();
};

// Open wishlist modal
window.openWishlistModal = function() {
    const modal = document.getElementById('wishlistModal');
    const container = document.getElementById('wishlistContainer');
    const wishlist = getWishlist();
    
    if (wishlist.length === 0) {
        container.innerHTML = '<p class="empty-wishlist">Your wishlist is empty. Start adding items!</p>';
    } else {
        container.innerHTML = wishlist.map(item => `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.title}" class="wishlist-item-img">
                <div class="wishlist-item-info">
                    <h3>${item.title}</h3>
                    <p class="wishlist-item-price">₹${formatPrice(item.price)}</p>
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn primary-btn" onclick="removeFromWishlist(${item.id})">Remove</button>
                    <button class="btn shop-now-btn" onclick="shopNow(this, ${item.id})">Shop Now</button>
                </div>
            </div>
        `).join('');
    }
    
    modal.style.display = 'flex';
};

// Close wishlist modal
window.closeWishlistModal = function() {
    const modal = document.getElementById('wishlistModal');
    modal.style.display = 'none';
};

// Remove item from wishlist
window.removeFromWishlist = function(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist(wishlist);
    
    // Sync all wishlist buttons on the page to reflect the change
    syncWishlistButtons();
    
    // Refresh wishlist modal
    window.openWishlistModal();
    showNotification('Removed from Wishlist');
};

// Update wishlist count badge
function updateWishlistCount() {
    const wishlist = getWishlist();
    const countBadge = document.getElementById('wishlistCount');
    if (countBadge) {
        countBadge.textContent = wishlist.length;
    }
}

// Sync all wishlist buttons on the page with current wishlist state
function syncWishlistButtons() {
    const wishlist = getWishlist();
    const allWishlistBtns = document.querySelectorAll('.wishlist-btn');
    
    allWishlistBtns.forEach(btn => {
        const onclickAttr = btn.getAttribute('onclick');
        if (!onclickAttr) return;
        
        // Extract product ID from onclick attribute
        const match = onclickAttr.match(/toggleWishlist\(event, (\d+),/);
        if (match) {
            const productId = parseInt(match[1]);
            const isInWishlist = wishlist.some(item => item.id === productId);
            
            if (isInWishlist) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('wishlistModal');
    if (event.target === modal) {
        window.closeWishlistModal();
    }
});

// Initialize wishlist count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateWishlistCount();
}, { once: true });

// ============ ORDER/CHECKOUT FUNCTIONS ============

// Format price with proper conversion
function formatPrice(price) {
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return isNaN(numPrice) ? '0' : numPrice.toString();
}

// Open order modal with product details
window.openOrderModal = function(product) {
    const modal = document.getElementById('orderModal');
    
    // Set product details
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.title;
    document.getElementById('productPrice').value = product.price;
    
    document.getElementById('summaryProductName').textContent = product.title;
    document.getElementById('summaryProductPrice').textContent = `₹${formatPrice(product.price)}`;
    
    // Clear previous form data
    document.getElementById('orderForm').reset();
    
    modal.style.display = 'flex';
};

// Close order modal
window.closeOrderModal = function() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
};

// Handle order form submission
document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerText;
            
            // Show loading state
            submitBtn.innerText = 'Processing Order...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Get form data
            const formData = new FormData(this);
            
            // Submit to Formspree
            fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    submitBtn.innerText = 'Order Placed Successfully!';
                    submitBtn.style.background = '#10b981';
                    
                    showNotification('Order placed! Check your email for confirmation.');
                    
                    // Close modal after 2 seconds
                    setTimeout(() => {
                        window.closeOrderModal();
                        submitBtn.innerText = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        submitBtn.style.opacity = '1';
                    }, 2000);
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                submitBtn.innerText = 'Error - Please Try Again';
                submitBtn.style.background = '#e91e63';
                
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                }, 2000);
                
                showNotification('Error submitting order. Please try again.');
            });
        });
    }
}, { once: true });

// Close order modal when clicking outside
window.addEventListener('click', function(event) {
    const orderModal = document.getElementById('orderModal');
    if (event.target === orderModal) {
        window.closeOrderModal();
    }
});
