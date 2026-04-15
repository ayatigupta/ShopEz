import { Product, Category, ApiLog, SecurityIncident } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'luma-lamp',
    name: 'Luma Mushroom Lamp',
    price: 120,
    description: 'A soft-touch silicone lamp inspired by 1970s space-age design. Emits a warm, diffused glow perfect for late-night reading.',
    features: ['Soft-touch silicone', 'Warm LED glow', 'USB-C rechargeable', '3 brightness levels'],
    colors: ['#A8DADC', '#E9C46A', '#E5989B'],
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Lighting',
    rating: 4.8,
    reviews: 124,
    stock: 15,
    isBestseller: true,
    badge: 'Retro Icon'
  },
  {
    id: 'wave-seat',
    name: 'Wave S-Chair',
    price: 450,
    description: 'The iconic cantilevered chair, reimagined in a smooth matte resin. A masterpiece of minimalist retro-futurism.',
    features: ['Single-piece resin', 'Ergonomic curve', 'Stackable design', 'Weather resistant'],
    colors: ['#B55151', '#FDF6E3', '#2D2D2D'],
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Furniture',
    rating: 4.9,
    reviews: 86,
    stock: 8,
    isBestseller: true,
    badge: 'Designer Pick'
  },
  {
    id: 'tune-box',
    name: 'Cube Mono Speaker',
    price: 180,
    description: 'A minimalist cube speaker with a single high-fidelity driver. Encased in high-quality matte plastic with a tactile volume dial.',
    features: ['High-fidelity driver', 'Bluetooth 5.0', '12-hour battery', 'Tactile dial'],
    colors: ['#E9C46A', '#A7C957', '#FDF6E3'],
    images: [
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Electronics',
    rating: 4.7,
    reviews: 210,
    stock: 25,
    isBestseller: true,
    badge: 'New Arrival'
  },
  {
    id: 'vision-set',
    name: 'Vision Retro TV',
    price: 890,
    description: 'A functional art piece. This retro-style television features a rounded-edge display and twin antennas, updated with modern smart features.',
    features: ['4K OLED display', 'Smart TV OS', 'Built-in speakers', 'Adjustable antennas'],
    colors: ['#E5989B', '#A8DADC', '#B55151'],
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Electronics',
    rating: 4.6,
    reviews: 45,
    stock: 5,
    badge: 'Limited Edition'
  },
  {
    id: 'mod-shelf',
    name: 'Modular Pod Unit',
    price: 320,
    description: 'Rounded-edge shelving units that can be stacked and arranged to fit your space. Made from durable, smooth matte plastic.',
    features: ['Modular design', 'Easy assembly', 'Matte finish', 'Lightweight'],
    colors: ['#FDF6E3', '#A7C957', '#E9C46A'],
    images: [
      'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'Furniture',
    rating: 4.8,
    reviews: 67,
    stock: 12,
    badge: 'Essential'
  }
];

export const CATEGORIES: Category[] = [
  { id: 'lighting', name: 'Lighting', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=400' },
  { id: 'furniture', name: 'Furniture', image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=400' },
  { id: 'electronics', name: 'Electronics', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400' },
  { id: 'decor', name: 'Decor', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400' }
];

export const API_LOGS: ApiLog[] = [
  { id: 'log-1', timestamp: '2025-04-15 10:00:00', method: 'GET', endpoint: '/api/products', status: 200 },
  { id: 'log-2', timestamp: '2025-04-15 10:05:00', method: 'POST', endpoint: '/api/login', status: 200, userId: 'user-1' },
  { id: 'log-3', timestamp: '2025-04-15 10:10:00', method: 'GET', endpoint: '/api/admin/logs', status: 403, userId: 'user-2' }
];

export const SECURITY_INCIDENTS: SecurityIncident[] = [
  { id: 'inc-1', timestamp: '2025-04-15 09:30:00', type: 'Brute Force', severity: 'high', details: 'Multiple failed login attempts from IP 192.168.1.1', status: 'resolved' },
  { id: 'inc-2', timestamp: '2025-04-15 11:00:00', type: 'Suspicious Activity', severity: 'medium', details: 'Large order volume from new account', status: 'open' }
];
