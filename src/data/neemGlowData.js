
import { Star } from 'lucide-react';

export const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Shop', href: '#shop' },
    { name: 'Ingredients', href: '#ingredients' },
    { name: 'Contact', href: '#footer' },
];

export const heroData = {
    overline: 'New - Natural Skincare',
    headline: 'Nourish Your Skin Naturally',
    subtext: 'Experience the power of pure, sulfate-free botanicals. Our formulas are designed to restore your skin’s natural balance and glow.',
    primaryBtn: 'Shop Now',
    secondaryBtn: 'View Routine',
};

export const heroSlides = [
    {
        id: 1,
        eyebrow: 'NEW - NATURAL SKINCARE',
        title: 'Radiant Skin Begins with Pure Botanicals',
        description: 'Discover gentle, plant-powered formulas that work in harmony with your skin. Free from sulfates and harsh chemicals, our products restore balance and reveal your natural glow.',
        primaryBtn: { text: 'Shop Now', href: '#shop' },
        secondaryBtn: { text: 'View Routine', href: '#routine' },
        visual: {
            type: 'ritual-oil',
            productName: 'PurePetal',
            productSubtitle: 'Ritual Oil',
            bgColor: 'bg-green-50/50',
            image: '/images/slide1.jpg'
        }
    },
    {
        id: 2,
        eyebrow: 'FOR OILY AND BLEMISH-PRONE SKIN',
        title: 'Clarify Without Compromise',
        description: 'Harness the purifying power of neem and tea tree to balance oil production and calm breakouts. Our clarifying range cleanses deeply while maintaining your skin protective barrier.',
        primaryBtn: { text: 'Explore Clarifying Range', href: '#shop' },
        secondaryBtn: { text: 'Learn More', href: '#ingredients' },
        visual: {
            type: 'dual-bottles',
            productName: 'Clarifying',
            productSubtitle: 'Collection',
            bgColor: 'bg-blue-50/50',
            image: '/images/slide2.jpg'
        }
    },
    {
        id: 3,
        eyebrow: 'SENSITIVE-SAFE FORMULAS',
        title: 'Soothe and Strengthen Your Barrier',
        description: 'Gentle care for reactive skin. Our fragrance-free formulas feature calming aloe vera and chamomile to reduce redness and restore comfort. Dermatologist-tested for even the most delicate complexions.',
        primaryBtn: { text: 'Shop for Sensitive Skin', href: '#shop' },
        secondaryBtn: { text: 'See Ingredient List', href: '#ingredients' },
        visual: {
            type: 'arch-card',
            productName: 'Fragrance-Free',
            productSubtitle: 'Dermatologist Tested',
            bgColor: 'bg-pink-50/50',
            image: '/images/slide3.jpg'
        }
    },
    {
        id: 4,
        eyebrow: 'EVENING RITUAL SET',
        title: 'Your Nightly Reset in Three Steps',
        description: 'Simplify your evening routine with our curated ritual set. Cleanse away the day, treat your concerns, and seal in moisture. Perfect for busy lifestyles that refuse to compromise on self-care.',
        primaryBtn: { text: 'Shop Ritual Set', href: '#shop' },
        secondaryBtn: { text: 'View Steps', href: '#routine' },
        visual: {
            type: 'stacked-bundle',
            productName: 'Evening',
            productSubtitle: 'Ritual Set',
            bgColor: 'bg-purple-50/50',
            image: '/images/slide4.jpg'
        }
    }
];

export const trustBadges = [
    { text: 'Dermatologist Tested', icon: 'shield' },
    { text: 'Vegan & Cruelty-Free', icon: 'leaf' },
    { text: 'No Parabens, No Sulfates', icon: 'drop' },
    { text: 'Made in India', icon: 'flag' },
];

export const categories = [
    { id: 1, title: 'Dry Skin', desc: 'Deep hydration', color: 'bg-orange-50', image: '/images/concern-dryskin.jpg' },
    { id: 2, title: 'Oily & Acne-Prone', desc: 'Balance & clarify', color: 'bg-green-50', image: '/images/concern-oily.jpg' },
    { id: 3, title: 'Sensitive Skin', desc: 'Gentle soothing', color: 'bg-pink-50', image: '/images/concern-sensitive.jpg' },
    { id: 4, title: 'Anti-Aging', desc: 'Restore youth', color: 'bg-purple-50', image: '/images/concern-antiaging.jpg' },
];

export const products = [
    // CLEANSERS (4 products)
    {
        id: 1,
        name: 'PurePetal Clarifying Gel Cleanser',
        type: 'cleanser',
        concern: 'Oily & Acne-Prone',
        price: '₹899',
        rating: 4.8,
        image: '/images/cleanser1.jpg',
    },
    {
        id: 2,
        name: 'Gentle Hydrating Cleanser',
        type: 'cleanser',
        concern: 'Dry Skin',
        price: '₹849',
        rating: 4.7,
        image: '/images/cleanser2.jpg',
    },
    {
        id: 3,
        name: 'Sensitive Skin Calming Cleanser',
        type: 'cleanser',
        concern: 'Sensitive Skin',
        price: '₹899',
        rating: 4.9,
        image: '/images/cleanser3.jpg',
    },
    {
        id: 4,
        name: 'Youth Renewal Cleansing Balm',
        type: 'cleanser',
        concern: 'Anti-Aging',
        price: '₹949',
        rating: 4.6,
        image: '/images/cleanser4.jpg',
    },

    // SERUMS (4 products)
    {
        id: 5,
        name: 'Botanical Hydrating Serum',
        type: 'serum',
        concern: 'Dry Skin',
        price: '₹1,299',
        rating: 4.9,
        image: '/images/serum1.jpg',
    },
    {
        id: 6,
        name: 'Neem & Tea Tree Clarifying Serum',
        type: 'serum',
        concern: 'Oily & Acne-Prone',
        price: '₹1,199',
        rating: 4.8,
        image: '/images/serum2.jpg',
    },
    {
        id: 7,
        name: 'Soothing Aloe Vera Serum',
        type: 'serum',
        concern: 'Sensitive Skin',
        price: '₹1,249',
        rating: 4.7,
        image: '/images/serum3.jpg',
    },
    {
        id: 8,
        name: 'Retinol Alternative Age-Defying Serum',
        type: 'serum',
        concern: 'Anti-Aging',
        price: '₹1,499',
        rating: 5.0,
        image: '/images/serum4.jpg',
    },

    // MOISTURIZERS (4 products)
    {
        id: 9,
        name: 'Daily Barrier Repair Cream',
        type: 'moisturizer',
        concern: 'Sensitive Skin',
        price: '₹1,099',
        rating: 4.7,
        image: '/images/moisturizer1.jpg',
    },
    {
        id: 10,
        name: 'Deep Hydration Night Cream',
        type: 'moisturizer',
        concern: 'Dry Skin',
        price: '₹1,149',
        rating: 4.8,
        image: '/images/moisturizer2.jpg',
    },
    {
        id: 11,
        name: 'Oil-Free Mattifying Moisturizer',
        type: 'moisturizer',
        concern: 'Oily & Acne-Prone',
        price: '₹999',
        rating: 4.6,
        image: '/images/moisturizer3.jpg',
    },
    {
        id: 12,
        name: 'Radiance Boost Night Mask',
        type: 'moisturizer',
        concern: 'Anti-Aging',
        price: '₹1,499',
        rating: 5.0,
        image: '/images/moisturizer4.jpg',
    },
];

export const routineSteps = [
    { step: '01', title: 'Cleanse', desc: 'Remove impurities without stripping natural oils.', icon: 'droplet' },
    { step: '02', title: 'Treat', desc: 'Target concerns with potent botanical serums.', icon: 'sparkles' },
    { step: '03', title: 'Moisturize', desc: 'Lock in hydration and protect the barrier.', icon: 'sun' },
];

export const ingredientsStory = {
    title: 'Powered by Nature',
    text: 'Our formulas are rooted in the wisdom of Ayurveda and powered by modern science. We ethically source every ingredient to ensure purity and potency.',
    bullets: [
        'Neem to clarify and calm blemish-prone skin',
        'Aloe vera to soothe and hydrate instantly',
        'Jojoba and Shea for deep, non-greasy moisture',
    ],
};

export const testimonials = [
    {
        id: 1,
        name: 'Priya K.',
        location: 'Mumbai',
        rating: 5,
        text: "My skin has never felt this calm. The cleanser is a game changer for my acne-prone skin!",
    },
    {
        id: 2,
        name: 'Sarah M.',
        location: 'Bangalore',
        rating: 5,
        text: "Finally a natural brand that actually works. The serum gives me such a nice glow.",
    },
    {
        id: 3,
        name: 'Rahul D.',
        location: 'Delhi',
        rating: 4,
        text: "Love the packaging and the smell. Very gentle on my sensitive skin.",
    },
];
