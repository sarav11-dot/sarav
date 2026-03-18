// Array of products, scalable to 1000+ items
const products = [
    {
        id: 1,
        title: "Moon Stone Necklace",
        description: "Aura necklace made with dazzling stones",
        price: 2500,
        originalPrice: 3500,
        image: "images/moon stone necklace.jpg.jfif",
        category: "necklaces",
        badge: "Bestseller",
        isTrending: true
    },
    {
        id: 2,
        title: "Stone Bangles",
        description: "Handcrafted from scratch",
        price: 500,
        originalPrice: 800,
        image: "images/stone bangles.jfif",
        category: "bangles",
        badge: null,
        isTrending: true
    },
    {
        id: 3,
        title: "5-Metal Ring",
        description: "For him - heavy 5-metal ring",
        price: 300,
        originalPrice: 450,
        image: "images/5 metal ring.jfif",
        category: "rings",
        badge: "New",
        isTrending: true
    },
    // Adding sample mock products to demonstrate pagination
    {
        id: 4,
        title: "Crystal Drop Earrings",
        description: "Elegant evening wear earrings",
        price: 1200,
        originalPrice: 1500,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
        category: "earrings",
        badge: null,
        isTrending: false
    },
    {
        id: 5,
        title: "Gold Chain Ring",
        description: "Minimalist everyday jewelry",
        price: 800,
        originalPrice: 1000,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b25414?q=80&w=600&auto=format&fit=crop",
        category: "rings",
        badge: null,
        isTrending: false
    },
    {
        id: 6,
        title: "Pearl Necklace Set",
        description: "Classic pearl set with matching earrings",
        price: 3500,
        originalPrice: 4000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
        category: "necklaces",
        badge: "Premium",
        isTrending: false
    },
    {
        id: 7,
        title: "Silver Cuff Bracelet",
        description: "Modern geometric design",
        price: 1500,
        originalPrice: 2000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=600&auto=format&fit=crop",
        category: "bangles",
        badge: "Sale",
        isTrending: false
    },
    {
        id: 8,
        title: "Diamond Stud Earrings",
        description: "14k gold with brilliant cut diamonds",
        price: 5500,
        originalPrice: 6500,
        image: "https://images.unsplash.com/photo-1599643477873-4ea2d77d7003?q=80&w=600&auto=format&fit=crop",
        category: "earrings",
        badge: "Luxury",
        isTrending: true
    }
];

// Configuration for pagination
const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let currentFilters = {
    search: '',
    category: 'all'
};

// Expose these globally if needed
window.catalogData = products;
