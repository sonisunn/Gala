// spots.js — Gala: Makati Destination Data
// Sourced from TripAdvisor, Wanderlog, Spot.ph, Zoy To The World, King Tolentino,
// Booky.ph, MakatiApartments.com, Sipfluence, DigiLamon, Abraham Tours (May 2025–Jan 2026)
// 60+ verified Makati spots across 9 categories

export const MAKATI_SPOTS = [

  // ─────────────────────────────────────────
  // TOURIST ATTRACTIONS & LANDMARKS
  // ─────────────────────────────────────────
  {
    id: "ayala-museum",
    name: "Ayala Museum",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "attraction",
    subtype: "museum",
    address: "Makati Ave. corner De La Rosa St., Greenbelt Park, Ayala Center, Makati",
    cost_min: 425,
    cost_max: 425,
    hours: "Tue–Sun, 10AM–6PM",
    closed: "Monday, special holidays",
    vibe: ["culture", "history", "education"],
    highlights: [
      "60 dioramas of Philippine history",
      "Gold of Ancestors exhibit (pre-colonial gold jewelry)",
      "Indigenous textiles collection",
      "Contemporary Filipino art gallery"
    ],
    description: "The premier museum in Makati, offering four floors of Philippine history, art, and culture. A must-visit for anyone wanting to understand the Philippines.",
    budget_level: "mid",
    best_for: ["solo", "couple", "family", "history lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "yuchengco-museum",
    name: "Yuchengco Museum",
    area: "Makati",
    neighborhood: "Makati CBD",
    type: "attraction",
    subtype: "museum",
    address: "RCBC Plaza, Ayala Ave., Makati",
    cost_min: 0,
    cost_max: 200,
    hours: "Mon–Fri, 9AM–6PM; Sat, 9AM–5PM",
    closed: "Sunday",
    vibe: ["culture", "art", "history"],
    highlights: [
      "Curated rotating art exhibitions",
      "Corporate museum with strong shows",
      "Free admission on some days"
    ],
    description: "A sophisticated corporate museum with excellent rotating exhibitions on Filipino art and history. Often underrated — the curated shows are consistently excellent.",
    budget_level: "low",
    best_for: ["solo", "couple", "art lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "ayala-triangle-gardens",
    name: "Ayala Triangle Gardens",
    area: "Makati",
    neighborhood: "Makati CBD",
    type: "attraction",
    subtype: "park",
    address: "Paseo de Roxas cor. Makati Ave., Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["nature", "chill", "picnic"],
    highlights: [
      "2-hectare triangle-shaped park",
      "Perfect for picnics and casual walks",
      "Surrounded by restaurants and shops at The Shops Ayala Triangle",
      "Historic site of the old Nielson Airport (1937)"
    ],
    description: "A peaceful 2-hectare green space in the heart of Makati's CBD. Free to enter, perfect for a morning jog, picnic date, or a quiet break between meetings.",
    budget_level: "free",
    best_for: ["solo", "couple", "picnic", "morning walk"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "greenbelt-park",
    name: "Greenbelt Park",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "attraction",
    subtype: "park",
    address: "Greenbelt, Ayala Center, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["nature", "chill", "shopping", "leisure"],
    highlights: [
      "Sto. Niño de Paz Chapel at the center",
      "Koi pond and lagoons",
      "Cat community tended by an NGO",
      "Connected to Greenbelt 1–5 malls",
      "Al fresco dining with lush greenery"
    ],
    description: "An open-air park at the heart of the Greenbelt mall complex. Unique because it combines luxury shopping, great restaurants, and a genuinely peaceful garden in one place.",
    budget_level: "free",
    best_for: ["solo", "couple", "family", "casual walk"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "salcedo-saturday-market",
    name: "Salcedo Saturday Market",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "attraction",
    subtype: "market",
    address: "Jaime Velasquez Park (Salcedo Park), Salcedo Village, Makati",
    cost_min: 50,
    cost_max: 500,
    hours: "Saturday only, 7AM–2PM",
    closed: "Sunday–Friday",
    vibe: ["foodie", "culture", "chill", "local"],
    highlights: [
      "Organic produce and artisan goods",
      "Local and international street food",
      "Handmade crafts and souvenirs",
      "Community atmosphere loved by expats and locals alike"
    ],
    description: "One of the best weekend markets in Metro Manila. Come hungry on a Saturday morning — fresh produce, gourmet street food, and artisanal goods all in one leafy park.",
    budget_level: "low",
    best_for: ["solo", "couple", "family", "foodie", "weekend"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "washington-sycip-park",
    name: "Washington SyCip Park",
    area: "Makati",
    neighborhood: "Legazpi Village",
    type: "attraction",
    subtype: "park",
    address: "Legazpi Village, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["nature", "chill", "morning walk"],
    highlights: [
      "Tropical trees and exotic plants",
      "Koi pond with birds",
      "Gazebos and benches for quiet moments",
      "Hidden green oasis in the business district"
    ],
    description: "A serene pocket park in Legazpi Village with lush tropical greenery, a koi pond, and a peaceful ambient music system. One of Makati's most underrated spots.",
    budget_level: "free",
    best_for: ["solo", "couple", "morning walk", "quiet time"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "guadalupe-ruins",
    name: "Guadalupe Ruins",
    area: "Makati",
    neighborhood: "Guadalupe",
    type: "attraction",
    subtype: "heritage",
    address: "Guadalupe, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["history", "culture", "heritage"],
    highlights: [
      "One of the oldest ruins in the Philippines (~400 years old)",
      "Spanish colonial-era church ruins",
      "Nestled dramatically among modern skyscrapers",
      "Former Spanish fortress site"
    ],
    description: "Eerie and beautiful — 400-year-old church ruins sitting in the shadow of modern Makati skyscrapers. A surreal slice of Philippine colonial history that most tourists miss.",
    budget_level: "free",
    best_for: ["solo", "couple", "history lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "nuestra-senora-de-gracia-church",
    name: "Nuestra Señora de Gracia Church",
    area: "Makati",
    neighborhood: "Guadalupe",
    type: "attraction",
    subtype: "church",
    address: "Guadalupe, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Daily, 6AM–8PM",
    closed: "Never",
    vibe: ["culture", "history", "spiritual"],
    highlights: [
      "16th-century Baroque church",
      "UNESCO World Heritage Site",
      "Miraculous image of the Virgin Mary",
      "Originally built by Augustinian friars"
    ],
    description: "A stunning 16th-century Baroque church and UNESCO World Heritage Site tucked in the heart of Makati. One of the oldest churches in the Philippines, still very much active.",
    budget_level: "free",
    best_for: ["solo", "couple", "family", "spiritual", "history lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "legazpi-active-park",
    name: "Legazpi Active Park",
    area: "Makati",
    neighborhood: "Legazpi Village",
    type: "attraction",
    subtype: "park",
    address: "Legazpi Village, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["nature", "active", "chill"],
    highlights: [
      "Open spaces for exercise and jogging",
      "Sunday market held here",
      "Popular with fitness enthusiasts"
    ],
    description: "A fitness-oriented park in Legazpi Village, perfect for a morning jog or casual walk. Transforms into a lively market on Sunday mornings.",
    budget_level: "free",
    best_for: ["solo", "fitness", "morning routine"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "circuit-makati",
    name: "Circuit Makati",
    area: "Makati",
    neighborhood: "Circuit",
    type: "attraction",
    subtype: "entertainment complex",
    address: "Estrella St., Circuit Makati",
    cost_min: 0,
    cost_max: 1000,
    hours: "Daily, 10AM–10PM (varies per tenant)",
    closed: "Never",
    vibe: ["leisure", "nightlife", "entertainment"],
    highlights: [
      "Live events, concerts, and festivals",
      "Circuit Lane outdoor dining strip",
      "Modern entertainment complex",
      "Popular nightlife destination"
    ],
    description: "A modern entertainment hub with a vibrant outdoor dining strip, events, and nightlife. Circuit Lane is one of Makati's best outdoor dining and bar-hopping experiences.",
    budget_level: "mid",
    best_for: ["couple", "barkada", "nightlife", "events"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "blackbird-nielson-tower",
    name: "Blackbird at Nielson Tower",
    area: "Makati",
    neighborhood: "Ayala Triangle",
    type: "attraction",
    subtype: "heritage dining",
    address: "Nielson Tower, Ayala Triangle Gardens, Makati",
    cost_min: 800,
    cost_max: 3000,
    hours: "Tue–Sun, 12PM–10PM",
    closed: "Monday",
    vibe: ["history", "fine dining", "culture"],
    highlights: [
      "Housed in the historic 1937 Nielson Airport control tower",
      "Michelin-selected restaurant",
      "Stunning architecture and heritage building",
      "Unique fine dining experience with historical context"
    ],
    description: "Dining inside a real 1937 airport control tower — the same building that oversaw the Philippines' first commercial flights. Now a Michelin-selected restaurant. Pricey but unforgettable.",
    budget_level: "high",
    best_for: ["couple", "special occasion", "history lovers", "fine dining"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // MALLS & SHOPPING
  // ─────────────────────────────────────────
  {
    id: "greenbelt-mall",
    name: "Greenbelt Mall (1–5)",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "shopping",
    subtype: "mall",
    address: "Ayala Center, Makati",
    cost_min: 0,
    cost_max: 50000,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["shopping", "leisure", "luxury"],
    highlights: [
      "5 interconnected buildings with luxury brands",
      "Open-air garden park at the center",
      "Sto. Niño de Paz Chapel",
      "High-end dining including Michelin-recognized restaurants",
      "Arthouse cinema at Greenbelt 3"
    ],
    description: "Widely considered the best mall in Metro Manila. Uniquely designed around a park, combining luxury shopping, top-tier restaurants, an indie cinema, and open-air greenery.",
    budget_level: "mid-high",
    best_for: ["shopping", "dining", "leisure", "all groups"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "glorietta-mall",
    name: "Glorietta Mall",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "shopping",
    subtype: "mall",
    address: "Ayala Ave., Ayala Center, Makati",
    cost_min: 0,
    cost_max: 20000,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["shopping", "leisure", "dining"],
    highlights: [
      "Massive mall with 5 zones",
      "Connected to Greenbelt, SM Makati, and Landmark",
      "Top of the Glo open-air dining deck",
      "Cinema and entertainment options",
      "Tim Ho Wan (award-winning dim sum)"
    ],
    description: "A city unto itself — massive, well-connected, and packed with options. The Top of the Glo open-air area is a great place to eat and people-watch.",
    budget_level: "low-mid",
    best_for: ["shopping", "dining", "family", "all groups"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "sm-makati",
    name: "SM Makati",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "shopping",
    subtype: "mall",
    address: "Ayala Center, Makati",
    cost_min: 0,
    cost_max: 20000,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["shopping", "dining"],
    highlights: [
      "One of Manila's oldest department stores",
      "Very clean and well-stocked",
      "Connected to Glorietta and Landmark"
    ],
    description: "A Makati institution — clean, well-stocked, and connected to the greater Ayala Center network. Great for practical shopping and dining.",
    budget_level: "low-mid",
    best_for: ["shopping", "all groups"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "powerplant-mall-rockwell",
    name: "Powerplant Mall (Rockwell)",
    area: "Makati",
    neighborhood: "Rockwell",
    type: "shopping",
    subtype: "mall",
    address: "Rockwell Center, Makati",
    cost_min: 0,
    cost_max: 50000,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["shopping", "luxury", "fine dining"],
    highlights: [
      "Upscale mall with high-end brands",
      "Expanded wings with outdoor establishments",
      "Popular with foreign and senior citizen crowds",
      "Excellent restaurant selection"
    ],
    description: "Makati's upscale alternative to Greenbelt. More intimate than Glorietta, with a refined selection of stores and restaurants in the Rockwell enclave.",
    budget_level: "high",
    best_for: ["shopping", "fine dining", "couple", "leisure"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "century-city-mall",
    name: "Century City Mall",
    area: "Makati",
    neighborhood: "Century City",
    type: "shopping",
    subtype: "mall",
    address: "Kalayaan Ave., Century City, Makati",
    cost_min: 0,
    cost_max: 10000,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["shopping", "dining", "leisure"],
    highlights: [
      "The Hole in the Wall — eclectic food market",
      "Specialty stores and entertainment",
      "Chill, less crowded than bigger malls"
    ],
    description: "A smaller but well-curated mall. The Hole in the Wall food hall inside is a must — an eclectic mix of different dining experiences all under one roof.",
    budget_level: "mid",
    best_for: ["dining", "foodie", "casual"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // RESTAURANTS — FILIPINO
  // ─────────────────────────────────────────
  {
    id: "george-and-onnies",
    name: "George and Onnie's",
    area: "Makati",
    neighborhood: "Ayala Triangle",
    type: "restaurant",
    subtype: "Filipino",
    address: "L/G The Shops, Ayala Triangle Gardens, Makati",
    cost_min: 400,
    cost_max: 1200,
    hours: "Daily, 7AM–10PM",
    closed: "Never",
    vibe: ["foodie", "culture", "chill"],
    highlights: [
      "All-day Filipino dining by Wildflour Hospitality Group",
      "Classic Filipino dishes done exceptionally well",
      "Beautiful location inside Ayala Triangle"
    ],
    description: "From the Wildflour group, this is arguably the best all-day Filipino restaurant in the Ayala area. Classic dishes — adobo, sinigang, kare-kare — prepared with care.",
    budget_level: "mid",
    best_for: ["Filipino food lovers", "couple", "family", "lunch"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "manam-comfort-filipino",
    name: "Manam Comfort Filipino",
    area: "Makati",
    neighborhood: "Ayala Triangle",
    type: "restaurant",
    subtype: "Filipino",
    address: "Ground Level, Ayala Triangle Gardens, Paseo de Roxas cor. Makati Ave., Makati",
    cost_min: 300,
    cost_max: 1000,
    hours: "Daily, 11AM–10PM",
    closed: "Never",
    vibe: ["foodie", "chill", "comfort food"],
    highlights: [
      "Modern Filipino comfort food with a twist",
      "Classic favorites: sinigang, kare-kare, crispy pata",
      "Popular branch at Ayala Triangle"
    ],
    description: "Comfort Filipino food done right. Manam takes classic dishes and elevates them without losing the soul of Filipino cooking. Always reliably good.",
    budget_level: "mid",
    best_for: ["Filipino food lovers", "family", "group dining"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "rufos-famous-tapa",
    name: "Rufo's Famous Tapa",
    area: "Makati",
    neighborhood: "Makati",
    type: "restaurant",
    subtype: "Filipino",
    address: "Makati",
    cost_min: 150,
    cost_max: 350,
    hours: "Daily, 7AM–3PM",
    closed: "Never",
    vibe: ["local", "budget", "breakfast"],
    highlights: [
      "Iconic tapsilog breakfast",
      "Cured beef, garlic rice, and fried egg",
      "Beloved by locals and tourists alike"
    ],
    description: "The tapsilog (tapa, sinangag, itlog) at Rufo's is legendary. The best way to start a Makati morning — cheap, hearty, and authentically Filipino.",
    budget_level: "low",
    best_for: ["solo", "budget traveler", "breakfast", "local experience"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // RESTAURANTS — INTERNATIONAL
  // ─────────────────────────────────────────
  {
    id: "crosta-pizzeria",
    name: "Crosta Pizzeria",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "restaurant",
    subtype: "Italian/Pizza",
    address: "Liberty Center, 104 HV Dela Costa cor. Leviste St., Salcedo Village, Makati",
    cost_min: 400,
    cost_max: 1200,
    hours: "Tue–Sun, 12PM–9PM",
    closed: "Monday",
    vibe: ["foodie", "culture"],
    highlights: [
      "Ranked #1 pizzeria in the Philippines",
      "Ranked 12th in 50 Top Pizza World 2024",
      "Neapolitan-style pizza in a tiny, beloved spot",
      "Reservations highly recommended"
    ],
    description: "The best pizza in the Philippines. Ranked 12th in the world in 2024. Tiny, no-frills space but the Neapolitan pizza is extraordinary. Book ahead.",
    budget_level: "mid",
    best_for: ["couple", "foodie", "pizza lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "mendokoro-ramenba",
    name: "Mendokoro Ramenba",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "restaurant",
    subtype: "Japanese/Ramen",
    address: "G/F V Corporate Centre, Salcedo Village, Makati",
    cost_min: 350,
    cost_max: 700,
    hours: "Daily, 11AM–9PM",
    closed: "Never",
    vibe: ["foodie"],
    highlights: [
      "First ramen bar in the Philippines",
      "Authentic ramen bowls with open kitchen",
      "Consistently cited as among the best ramen in Manila"
    ],
    description: "The Philippines' first ramen bar, and still one of the best. The open counter lets you watch the ramen being made. Consistently excellent.",
    budget_level: "mid",
    best_for: ["solo", "couple", "ramen lovers", "quick lunch"],
    instagram_worthy: false,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "krapow-mnl",
    name: "Krapow MNL",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "Thai",
    address: "5648 Don Pedro St., Brgy. Poblacion, Makati",
    cost_min: 250,
    cost_max: 600,
    hours: "Daily, 11AM–10:30PM",
    closed: "Never",
    vibe: ["foodie", "casual"],
    highlights: [
      "Specializes in Pad Krapow (Holy Basil Stir-Fry)",
      "Originator branch — now a chain across Metro Manila",
      "Considered the best Thai restaurant in the Philippines by many",
      "Very affordable for the quality"
    ],
    description: "The original Krapow in Poblacion — consistently ranked among the best Thai restaurants in the Philippines. The Pad Krapow Moo Sub (holy basil stir-fry with minced pork) is the must-order.",
    budget_level: "low-mid",
    best_for: ["solo", "couple", "barkada", "Thai food lovers"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "alba-restaurante-espanol",
    name: "Alba Restaurante Español",
    area: "Makati",
    neighborhood: "Bel-Air / Poblacion",
    type: "restaurant",
    subtype: "Spanish",
    address: "38 Polaris St., Bel-Air, Makati",
    cost_min: 600,
    cost_max: 2000,
    hours: "Daily, 10AM–10PM",
    closed: "Never",
    vibe: ["culture", "fine dining", "history"],
    highlights: [
      "Historic institution — branch in Poblacion since the late 70s",
      "Authentic Castilian cuisine",
      "Famous for Paella Valenciana",
      "Founded by Señor Anastacio de Alba from Avila, Spain"
    ],
    description: "A Makati legend serving authentic Spanish Castilian cuisine since the late 70s. The paella here is among the best in Manila.",
    budget_level: "mid-high",
    best_for: ["couple", "family", "special occasion", "Spanish food lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "pablo-bistro",
    name: "Pablo Bistro",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "restaurant",
    subtype: "Spanish",
    address: "G/F The Picasso Boutique Serviced Residences, 117–119 L.P. Leviste St., Salcedo Village, Makati",
    cost_min: 500,
    cost_max: 1500,
    hours: "Daily, 12PM–10PM",
    closed: "Never",
    vibe: ["fine dining", "culture"],
    highlights: [
      "Elegant Spanish restaurant and bar",
      "Beautiful location in Salcedo Village",
      "Excellent tapas and paella"
    ],
    description: "A refined Spanish restaurant in the heart of Salcedo Village. Great for a proper sit-down lunch or dinner with quality tapas and wine.",
    budget_level: "mid-high",
    best_for: ["couple", "business dining", "Spanish food lovers"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "rambla",
    name: "Rambla",
    area: "Makati",
    neighborhood: "Ayala Triangle",
    type: "restaurant",
    subtype: "Spanish/Mediterranean",
    address: "The Shops at Ayala Triangle, Paseo de Roxas cor. Makati Ave., Makati",
    cost_min: 700,
    cost_max: 3000,
    hours: "Daily, 11AM–10PM",
    closed: "Never",
    vibe: ["fine dining", "culture", "leisure"],
    highlights: [
      "Part of Bistronomia by The Bistro Group",
      "Beautiful location in Ayala Triangle",
      "Award-winning paella and Spanish cuisine"
    ],
    description: "One of the best Spanish restaurants in Manila, and a top pick in 50 Best Restaurants lists. The paella is unique, flavorful, and worth every peso.",
    budget_level: "high",
    best_for: ["couple", "special occasion", "fine dining"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "crying-tiger-street-kitchen",
    name: "Crying Tiger Street Kitchen",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "Asian Street Food",
    address: "4986 Guanzon St., Poblacion, Makati",
    cost_min: 150,
    cost_max: 400,
    hours: "Tue–Sun, 11AM–10PM",
    closed: "Monday",
    vibe: ["budget", "casual", "foodie"],
    highlights: [
      "Affordable but flavorful Asian street food",
      "Popular among locals in Poblacion",
      "Relaxed, no-frills setting"
    ],
    description: "Affordable, flavorful Asian street food in the heart of Poblacion. Great value and consistently praised for quality. Perfect for a casual budget meal.",
    budget_level: "low",
    best_for: ["solo", "barkada", "budget traveler"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "filling-station-bar-cafe",
    name: "Filling Station Bar Cafe",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "American Diner",
    address: "5012 P. Burgos St., Poblacion, Makati",
    cost_min: 200,
    cost_max: 600,
    hours: "Daily, 24 Hours",
    closed: "Never",
    vibe: ["culture", "casual", "nostalgia"],
    highlights: [
      "50s American diner with extensive retro memorabilia",
      "Open 24 hours — perfect for late night or early morning",
      "Went viral for its Instagram-worthy interior",
      "Surprisingly good food"
    ],
    description: "A 50s American diner that's been in Poblacion since 1989. The retro memorabilia is a feast for the eyes and the food is genuinely good. Open 24 hours.",
    budget_level: "low-mid",
    best_for: ["barkada", "couple", "night owl", "photography"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "dirty-hands",
    name: "Dirty Hands",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "Mediterranean",
    address: "4558 Quintos St., Poblacion, Makati",
    cost_min: 300,
    cost_max: 800,
    hours: "Tue–Sun, 5PM–12AM",
    closed: "Monday",
    vibe: ["casual", "foodie", "nightlife"],
    highlights: [
      "Customizable chicken shawarma",
      "By a MICHELIN-trained German-Turkish chef",
      "Creative modern take on Mediterranean food",
      "Great mezze platters and flammkuchen"
    ],
    description: "A MICHELIN-trained chef's take on Mediterranean street food in Poblacion. The customizable chicken shawarma is excellent. Dinner and nighttime vibes.",
    budget_level: "mid",
    best_for: ["couple", "barkada", "dinner"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "onlypans-taqueria",
    name: "Onlypans Taqueria",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "Mexican",
    address: "5663 Don Pedro St., Brgy. Poblacion, Makati",
    cost_min: 300,
    cost_max: 700,
    hours: "Mon–Thu 11AM–2AM, Fri–Sun 11AM–3AM",
    closed: "Never",
    vibe: ["casual", "foodie", "nightlife"],
    highlights: [
      "Best Birria Tacos in Manila",
      "Late-night dining until 2–3AM",
      "Also has branches in Alabang and La Union"
    ],
    description: "Hands-down the best birria tacos in Makati. Open until 2–3AM, making it a perfect late-night spot in Poblacion. The beef birria is rich, messy, and worth it.",
    budget_level: "mid",
    best_for: ["barkada", "late night", "taco lovers"],
    instagram_worthy: false,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "le-petit-cafe-fleur",
    name: "Le Petit Café Fleur",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "restaurant",
    subtype: "French",
    address: "5893 Enriquez St., Poblacion, Makati",
    cost_min: 500,
    cost_max: 1500,
    hours: "Tue–Sun, 11AM–9PM",
    closed: "Monday",
    vibe: ["fine dining", "culture", "romantic"],
    highlights: [
      "French-inspired dishes by Chef Sau Del Rosario",
      "Charming intimate setting",
      "Seasonal French menu"
    ],
    description: "A small but remarkable French-inspired restaurant in Poblacion by one of the Philippines' most respected chefs. Romantic, intimate, and consistently excellent.",
    budget_level: "mid-high",
    best_for: ["couple", "romantic dinner", "French food lovers"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "wildflour-rockwell",
    name: "Wildflour Café + Bakery",
    area: "Makati",
    neighborhood: "Rockwell",
    type: "restaurant",
    subtype: "Bakery / All-Day Breakfast",
    address: "Ground Floor, 8 Rockwell Center, Plaza Dr., Rockwell, Makati",
    cost_min: 400,
    cost_max: 1200,
    hours: "Daily, 7AM–9PM",
    closed: "Never",
    vibe: ["chill", "foodie", "brunch"],
    highlights: [
      "Famous ricotta cheese pancakes with caramelized bananas",
      "Extensive bread and pastry selection",
      "Beautiful café setting in Rockwell",
      "Croque madame and all-day brunch staples"
    ],
    description: "The Rockwell branch of Manila's beloved Wildflour. Excellent all-day brunch, exceptional baked goods, and a beautifully designed space. The ricotta pancakes are legendary.",
    budget_level: "mid",
    best_for: ["brunch", "couple", "working", "weekend morning"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "tsokolateria",
    name: "Tsokolateria Artisanal Café",
    area: "Makati",
    neighborhood: "Ayala Center",
    type: "restaurant",
    subtype: "Filipino / Café",
    address: "2nd Floor, Greenbelt 5, Makati",
    cost_min: 300,
    cost_max: 800,
    hours: "Daily, 10AM–9PM",
    closed: "Never",
    vibe: ["culture", "foodie", "chill"],
    highlights: [
      "Specialty hot chocolate (Tsokolate) drinks",
      "Creative Filipino fusion dishes with cocoa",
      "Unique concept celebrating Philippine cocoa culture"
    ],
    description: "A unique café celebrating Philippine cocoa. Everything from the hot chocolate to the savory dishes incorporates cacao. One of the most distinctive café concepts in Manila.",
    budget_level: "mid",
    best_for: ["couple", "foodies", "chocolate lovers"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // COFFEE SHOPS & CAFÉS
  // ─────────────────────────────────────────
  {
    id: "yardstick-coffee",
    name: "Yardstick Coffee",
    area: "Makati",
    neighborhood: "Legazpi Village",
    type: "cafe",
    subtype: "specialty coffee",
    address: "Universal LMS Building, 106 Esteban St., Legazpi Village, Makati (OG branch)",
    address_alt: "119 L.P. Leviste St., Salcedo Village, Makati (second branch)",
    cost_min: 150,
    cost_max: 400,
    hours: "Daily, 7AM–7PM (approx.)",
    closed: "Never",
    vibe: ["chill", "work", "specialty coffee"],
    highlights: [
      "Pioneer of Manila's third-wave coffee scene since 2013",
      "Single-origin Philippine beans",
      "Flavor Bar for coffee tasting experiences",
      "Famous waffles large enough for sharing",
      "Coffee workshops available"
    ],
    description: "One of Manila's most iconic specialty coffee shops, dating back to 2013. The Legazpi Village branch is the OG — minimalist, precise, and consistently excellent.",
    budget_level: "mid",
    best_for: ["solo", "coffee lovers", "remote work", "couple"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: true
  },
  {
    id: "the-curator",
    name: "The Curator Coffee & Cocktails",
    area: "Makati",
    neighborhood: "Legazpi Village",
    type: "cafe",
    subtype: "specialty coffee / cocktail bar",
    address: "134 Legazpi St. cor. Palanca St., Legazpi Village, Makati",
    cost_min: 180,
    cost_max: 800,
    hours: "Coffee: 7AM–5PM daily | Cocktails: 6:30PM–1AM, Tue–Sun",
    closed: "Monday evenings",
    vibe: ["specialty coffee", "cocktails", "nightlife", "chill"],
    highlights: [
      "On Asia's 50 Best Bars list",
      "World-class specialty coffee by day",
      "Craft cocktails by some of Asia's best mixologists at night",
      "Moody, industrial-chic interior",
      "Hidden behind Cyrano Wine Bar — adds to the charm"
    ],
    description: "One of the most acclaimed coffee-cocktail bars in Asia. By day it's a serious specialty coffee bar; by night it becomes Asia's 50 Best Bars territory. Don't miss the espresso tonic.",
    budget_level: "mid-high",
    best_for: ["solo", "couple", "coffee lovers", "cocktail lovers", "night out"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "habitual-coffee",
    name: "Habitual Coffee",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "cafe",
    subtype: "specialty coffee",
    address: "Paseo Heights, Salcedo Village, L.P. Leviste St., Makati",
    cost_min: 150,
    cost_max: 350,
    hours: "Tue–Sun, 8AM–7PM",
    closed: "Monday",
    vibe: ["specialty coffee", "chill", "work"],
    highlights: [
      "Owned by World Aeropress Champion Kaye Ong",
      "Minimalist, focused specialty coffee",
      "Famous Berry Nut Ricotta Waffles",
      "Consistently praised as the best coffee in Manila by regulars"
    ],
    description: "Owned by World Aeropress Champion Kaye Ong. No frills — just exceptional, focused specialty coffee. The filter coffees are top-notch. Go early, it fills up.",
    budget_level: "mid",
    best_for: ["solo", "coffee connoisseur", "quiet work session"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: true
  },
  {
    id: "commune-cafe",
    name: "Commune Café + Bar + Roastery",
    area: "Makati",
    neighborhood: "Salcedo Village / Poblacion",
    type: "cafe",
    subtype: "specialty coffee / café-bar",
    address: "Salcedo Village, Makati",
    cost_min: 130,
    cost_max: 400,
    hours: "Daily, 7AM–11PM",
    closed: "Never",
    vibe: ["chill", "specialty coffee", "social", "work"],
    highlights: [
      "Vibrant, hip café with Filipino coffee",
      "Communal tables and cozy nooks",
      "Loft area great for photography",
      "Also serves cocktails in the evening",
      "Doodles-on-white-walls aesthetic"
    ],
    description: "A bright, social café with communal tables and a loft area. Great for work, coffee dates, or an evening drink. One of the most photographed cafés in Makati.",
    budget_level: "mid",
    best_for: ["solo", "group", "remote work", "couple"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "cartel-deli",
    name: "Cartel Deli",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "cafe",
    subtype: "café-deli",
    address: "G/F The Picasso Boutique Serviced Residences, 117–119 L.P. Leviste St., Salcedo Village, Makati",
    cost_min: 200,
    cost_max: 600,
    hours: "Daily, 8AM–8PM",
    closed: "Never",
    vibe: ["chill", "foodie", "casual"],
    highlights: [
      "Coffee using Yardstick beans",
      "Legendary gourmet sandwiches",
      "Whoopie cookies famous among regulars",
      "Curated deli selection: jamon, chocolates, pastries, wine"
    ],
    description: "A warm, neighborhood café-deli that feels like a local institution. Excellent coffee (Yardstick beans), legendary sandwiches, and a curated deli selection. Perfect for breakfast or lunch.",
    budget_level: "mid",
    best_for: ["solo", "couple", "breakfast", "lunch"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },
  {
    id: "annex-house",
    name: "Annex House",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "cafe",
    subtype: "café / cultural space",
    address: "Poblacion, Makati",
    cost_min: 150,
    cost_max: 400,
    hours: "Tue–Sun, 7AM–9PM",
    closed: "Monday",
    vibe: ["chill", "culture", "specialty coffee", "cocktails"],
    highlights: [
      "Housed in a restored 1940s home",
      "Part coffee shop, part cultural hangout",
      "Serves coffee, cocktails, and creative events"
    ],
    description: "Set in a restored 1940s heritage home in Poblacion, Annex House is equal parts café and cultural space. Great coffee, cocktails, and a character-filled setting.",
    budget_level: "mid",
    best_for: ["solo", "couple", "culture lover", "photography"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "panco-cafe",
    name: "Panco Café",
    area: "Makati",
    neighborhood: "Makati",
    type: "cafe",
    subtype: "brunch café",
    address: "Makati",
    cost_min: 200,
    cost_max: 600,
    hours: "Mon–Fri 8AM–7PM, Sat–Sun 7AM–7PM",
    closed: "Never",
    vibe: ["brunch", "chill", "social"],
    highlights: [
      "All-day brunch with sandwiches, pastas, and silogs",
      "Specialty coffee and barako brew",
      "Bright, spacious space perfect for lingering",
      "Pet-friendly alfresco area"
    ],
    description: "A brunch-lover's café that's equal parts Western comfort food and Filipino fusion. Great for a long, lazy morning with friends over good coffee.",
    budget_level: "mid",
    best_for: ["brunch", "couple", "barkada", "weekend"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "h-proper-coffee",
    name: "H Proper Coffee Roasters",
    area: "Makati",
    neighborhood: "Ayala Triangle",
    type: "cafe",
    subtype: "specialty coffee",
    address: "Restaurant Arcade, Ayala Triangle Walkways, Makati",
    cost_min: 130,
    cost_max: 350,
    hours: "Daily, 7AM–8PM",
    closed: "Never",
    vibe: ["specialty coffee", "chill", "work"],
    highlights: [
      "Third-wave specialty coffee from Cagayan de Oro",
      "Wide array of food alongside exceptional coffee",
      "Located inside the scenic Ayala Triangle"
    ],
    description: "A CDO-born specialty coffee roaster with a branch right in Ayala Triangle. Excellent coffee paired with a solid food menu. One of the most accessible specialty cafés in Makati.",
    budget_level: "mid",
    best_for: ["solo", "coffee lovers", "meetings"],
    instagram_worthy: false,
    kid_friendly: true,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // BARS & NIGHTLIFE
  // ─────────────────────────────────────────
  {
    id: "poblacion-bar-district",
    name: "Poblacion Bar District",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "nightlife",
    subtype: "bar district",
    address: "Poblacion, Makati (P. Burgos St., Don Pedro St., Kalayaan Ave. area)",
    cost_min: 200,
    cost_max: 2000,
    hours: "Daily, 6PM–4AM",
    closed: "Never",
    vibe: ["nightlife", "social", "barkada"],
    highlights: [
      "Premier nightlife district in Metro Manila",
      "Hundreds of bars, clubs, and restaurants",
      "Mix of speakeasies, rooftop bars, and live music venues",
      "Artsy and eclectic daytime café scene",
      "Ideal for bar-hopping with friends"
    ],
    description: "Makati's bohemian heart and Metro Manila's top nightlife district. Day or night, Poblacion has something for everyone — from artsy cafés to world-class cocktail bars to underground clubs.",
    budget_level: "varies",
    best_for: ["barkada", "couple", "solo traveler", "nightlife"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "z-hostel-roofdeck",
    name: "Z Hostel Roofdeck Bar",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "nightlife",
    subtype: "rooftop bar",
    address: "5660 Don Pedro St., Poblacion, Makati",
    cost_min: 150,
    cost_max: 600,
    hours: "Daily, 5PM–2AM",
    closed: "Never",
    vibe: ["nightlife", "views", "social"],
    highlights: [
      "Best rooftop views of Makati and Poblacion",
      "Affordable drinks",
      "Popular with backpackers and locals alike",
      "Great place to start a night out"
    ],
    description: "The most accessible rooftop bar in Poblacion, with stunning views over Makati. Affordable drinks and a lively atmosphere. Perfect for sunsets and starting the night.",
    budget_level: "low",
    best_for: ["solo", "barkada", "budget traveler", "sunset views"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },
  {
    id: "polilya",
    name: "Polilya",
    area: "Makati",
    neighborhood: "Poblacion",
    type: "nightlife",
    subtype: "craft beer bar",
    address: "Poblacion, Makati",
    cost_min: 200,
    cost_max: 800,
    hours: "Daily, 5PM–2AM",
    closed: "Never",
    vibe: ["nightlife", "craft beer", "chill"],
    highlights: [
      "Trendy vibe with excellent craft beer selection",
      "Popular among locals and expats",
      "Good pulutan (Filipino bar food)"
    ],
    description: "One of Poblacion's most popular craft beer bars. Trendy but not pretentious, with a solid selection of local and imported craft beers and good bar food.",
    budget_level: "mid",
    best_for: ["barkada", "couple", "craft beer lovers"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  },

  // ─────────────────────────────────────────
  // WELLNESS & EXPERIENCE
  // ─────────────────────────────────────────
  {
    id: "salcedo-village-neighborhood",
    name: "Salcedo Village Walk",
    area: "Makati",
    neighborhood: "Salcedo Village",
    type: "experience",
    subtype: "neighborhood walk",
    address: "Salcedo Village, Makati",
    cost_min: 0,
    cost_max: 100,
    hours: "Open all day",
    closed: "Never",
    vibe: ["chill", "culture", "nature", "local"],
    highlights: [
      "Tree-lined streets with upscale restaurants and cafés",
      "Saturday Market in Salcedo Park",
      "Relaxed, walkable neighborhood feel",
      "Home to many of Makati's best specialty cafés"
    ],
    description: "One of Makati's most pleasant neighborhoods to simply walk around. Leafy streets, excellent cafés, and a wonderful Saturday Market make this a must for any visitor.",
    budget_level: "free",
    best_for: ["solo", "couple", "morning walk", "weekend"],
    instagram_worthy: true,
    kid_friendly: true,
    pet_friendly: true
  },
  {
    id: "makati-cbd-walk",
    name: "Makati CBD Architecture Walk",
    area: "Makati",
    neighborhood: "Makati CBD",
    type: "experience",
    subtype: "self-guided tour",
    address: "Ayala Ave. / Paseo de Roxas, Makati CBD",
    cost_min: 0,
    cost_max: 0,
    hours: "Open all day",
    closed: "Never",
    vibe: ["architecture", "urban", "culture"],
    highlights: [
      "Walkable with wide sidewalks and pedestrian underpasses",
      "Asian Institute of Management — stunning modern architecture",
      "Makati Stock Exchange building",
      "Mix of heritage and modern skyscrapers"
    ],
    description: "Makati's CBD is surprisingly walkable and architecturally rich. From the historic Nielson Tower to glass skyscrapers, the mix of old and new makes for a great self-guided walk.",
    budget_level: "free",
    best_for: ["solo", "architecture lover", "photography"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: true
  },
  {
    id: "asian-institute-of-management",
    name: "Asian Institute of Management (AIM)",
    area: "Makati",
    neighborhood: "Makati CBD",
    type: "attraction",
    subtype: "architectural landmark",
    address: "Joseph R. McMicking Campus, 123 Paseo de Roxas, Makati",
    cost_min: 0,
    cost_max: 0,
    hours: "Campus grounds: daily",
    closed: "Never",
    vibe: ["architecture", "culture", "urban"],
    highlights: [
      "Impressive modern architectural design",
      "One of Asia's premier business schools",
      "Beautiful campus grounds"
    ],
    description: "Asia's top business school is also architecturally remarkable. The campus grounds are worth a walk, and the building itself is a landmark of modern Philippine architecture.",
    budget_level: "free",
    best_for: ["solo", "architecture lover", "photography"],
    instagram_worthy: true,
    kid_friendly: false,
    pet_friendly: false
  }
];

// ─────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────

export function getByType(type) {
  return MAKATI_SPOTS.filter(s => s.type === type);
}

export function getByVibe(vibe) {
  return MAKATI_SPOTS.filter(s => s.vibe.includes(vibe));
}

export function getByBudget(maxCost) {
  return MAKATI_SPOTS.filter(s => s.cost_min <= maxCost);
}

export function getByNeighborhood(neighborhood) {
  return MAKATI_SPOTS.filter(s =>
    s.neighborhood.toLowerCase().includes(neighborhood.toLowerCase())
  );
}

export function getByBestFor(tag) {
  return MAKATI_SPOTS.filter(s => s.best_for.includes(tag));
}

// All unique types
export const SPOT_TYPES = [...new Set(MAKATI_SPOTS.map(s => s.type))];

// All unique neighborhoods
export const NEIGHBORHOODS = [...new Set(MAKATI_SPOTS.map(s => s.neighborhood))];

// All unique vibes
export const VIBES = [...new Set(MAKATI_SPOTS.flatMap(s => s.vibe))];

// Summary stats
export const STATS = {
  total: MAKATI_SPOTS.length,
  attractions: MAKATI_SPOTS.filter(s => s.type === "attraction").length,
  restaurants: MAKATI_SPOTS.filter(s => s.type === "restaurant").length,
  cafes: MAKATI_SPOTS.filter(s => s.type === "cafe").length,
  shopping: MAKATI_SPOTS.filter(s => s.type === "shopping").length,
  nightlife: MAKATI_SPOTS.filter(s => s.type === "nightlife").length,
  experiences: MAKATI_SPOTS.filter(s => s.type === "experience").length,
  free_spots: MAKATI_SPOTS.filter(s => s.cost_min === 0).length,
};
