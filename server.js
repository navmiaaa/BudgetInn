import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(cors());
app.use(express.json());

// Initial listings mirrored from the frontend mock data
const initialListings = [
  {
    id: 1,
    title: "Cozy Paris Retreat near Seine",
    city: "Paris, France",
    price: 65,
    type: "short",
    icon: "🏠",
    host: "Sophie L.",
    rating: 4.9,
    reviews: 42,
    description: "Charming studio close to historic monuments and beautiful public parks. Fully equipped, warm, and perfect for short stays.",
    amenities: ["wifi", "heating"],
    maxGuests: 2,
    contact: "+33 6 1234 5678",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Spacious Lyon Family Apartment",
    city: "Lyon, France",
    price: 110,
    type: "long",
    icon: "🏡",
    host: "Jean M.",
    rating: 4.7,
    reviews: 18,
    description: "Large 2-bedroom apartment suitable for long vacation rentals or extended business trips. Includes dedicated workspace and high-speed fiber internet.",
    amenities: ["wifi", "heating", "wheelchair"],
    maxGuests: 5,
    contact: "+33 6 8765 4321",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Urgent Shelter Marseille - Secure Room",
    city: "Marseille, France",
    price: 0,
    type: "emergency",
    icon: "🚨",
    host: "Marie C. (Verified NGO Host)",
    rating: 5.0,
    reviews: 12,
    description: "Safe, warm room dedicated entirely to families or individuals seeking emergency relocation or disaster shelter. First-aid support, hot meals, and social guidance are readily available.",
    amenities: ["wifi", "heating", "medical", "food", "pets"],
    maxGuests: 4,
    contact: "+33 4 9122 3344",
    image: "https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Sunny Beachside Villa",
    city: "Nice, France",
    price: 180,
    type: "vacation",
    icon: "🌴",
    host: "Pierre D.",
    rating: 4.95,
    reviews: 56,
    description: "Stunning beach views, wide private balcony, and immediate access to the Promenade des Anglais. Your perfect vacation escape.",
    amenities: ["wifi", "heating", "pets"],
    maxGuests: 6,
    contact: "+33 6 9988 7766",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Warm Safe-Haven Emergency Shelter",
    city: "Brussels, Belgium",
    price: 0,
    type: "emergency",
    icon: "🚨",
    host: "Brussels Relief Foundation",
    rating: 4.8,
    reviews: 9,
    description: "Providing shelter, security, and warm bedding for displaced persons, crisis evacuees, or families in distress. Fully accessible and supportive of pets.",
    amenities: ["heating", "medical", "food", "wheelchair", "pets"],
    maxGuests: 8,
    contact: "+32 2 555 0199",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    title: "Tokyo Shinjuku Long-stay Loft",
    city: "Tokyo, Japan",
    price: 95,
    type: "long",
    icon: "🏡",
    host: "Kenji S.",
    rating: 4.88,
    reviews: 34,
    description: "Modern, minimalistic loft in the heart of Tokyo. Perfect for remote workers and travelers seeking an immersive, long-term vacation.",
    amenities: ["wifi", "heating"],
    maxGuests: 2,
    contact: "+81 90 1234 5678",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
  }
];

let listings = initialListings.slice();
const bookings = [];

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.get('/api/listings', (req, res) => {
  res.json(listings);
});

// Allow adding listings (optional helper for future)
app.post('/api/listings', (req, res) => {
  const item = req.body;
  if (!item || !item.title) return res.status(400).json({ error: 'Invalid listing' });
  item.id = item.id || Date.now();
  listings.unshift(item);
  res.status(201).json(item);
});

app.post('/api/bookings', (req, res) => {
  const booking = { id: Date.now(), ...req.body, created_at: new Date().toISOString() };
  bookings.push(booking);
  // Minimal validation could be extended
  res.status(201).json({ success: true, booking });
});

// Serve static build when available (production path = /dist)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientBuild = path.join(__dirname, 'dist');
app.use(express.static(clientBuild));
app.get('*', (req, res) => {
  // If the frontend is built, return index.html. Otherwise return a JSON note for API-only usage.
  const indexPath = path.join(clientBuild, 'index.html');
  try {
    res.sendFile(indexPath);
  } catch (err) {
    res.json({ message: 'API server running. Frontend build not found. Use `npm run dev` for development (Vite).' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
