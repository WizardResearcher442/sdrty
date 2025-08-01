import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Electronics",
    description: "Experience premium sound quality with these professional-grade wireless headphones featuring active noise cancellation and 30-hour battery life.",
    features: ["Active Noise Cancellation", "30-hour Battery", "Bluetooth 5.0", "Premium Materials"],
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    isSale: true
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 249,
    image: "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Wearables",
    description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS, and week-long battery life.",
    features: ["Heart Rate Monitor", "GPS Tracking", "7-day Battery", "Water Resistant"],
    rating: 4.6,
    reviews: 892,
    inStock: true,
    isNew: true
  },
  {
    id: 3,
    name: "Professional Camera",
    price: 1299,
    image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Photography",
    description: "Capture stunning photos and videos with this professional-grade camera featuring 4K recording and advanced autofocus system.",
    features: ["4K Video Recording", "Advanced Autofocus", "Weather Sealed", "Dual Card Slots"],
    rating: 4.9,
    reviews: 456,
    inStock: true
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    price: 449,
    image: "https://images.pexels.com/photos/586344/pexels-photo-586344.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/586344/pexels-photo-586344.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Furniture",
    description: "Work comfortably all day with this ergonomic office chair featuring lumbar support and premium materials.",
    features: ["Lumbar Support", "Adjustable Height", "Premium Materials", "360° Swivel"],
    rating: 4.7,
    reviews: 334,
    inStock: true
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    price: 159,
    image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Gaming",
    description: "Elevate your gaming experience with this mechanical keyboard featuring RGB backlighting and tactile switches.",
    features: ["Mechanical Switches", "RGB Backlighting", "Anti-Ghosting", "Durable Build"],
    rating: 4.5,
    reviews: 789,
    inStock: true
  },
  {
    id: 6,
    name: "Wireless Speaker",
    price: 89,
    originalPrice: 119,
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/214438/pexels-photo-214438.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    category: "Audio",
    description: "Enjoy high-quality sound anywhere with this portable wireless speaker featuring 360-degree audio.",
    features: ["360° Audio", "Waterproof", "12-hour Battery", "Voice Assistant"],
    rating: 4.4,
    reviews: 1123,
    inStock: true,
    isSale: true
  }
];

export const categories = [...new Set(products.map(p => p.category))];