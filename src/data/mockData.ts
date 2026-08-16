import { Destination, Booking, User } from '../types';

export const INITIAL_USER: User = {
  id: 'usr_wanderer_99',
  name: 'Alexander Wright',
  email: 'alex.wright@wanderlust.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  phone: '+1 (555) 389-4920',
  country: 'United States',
  passportNumber: 'US892304918',
  memberSince: '2023-04-12',
  tier: 'Gold',
  rewardPoints: 14850,
  preferredCurrency: 'USD',
};

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'santorini-greece',
    title: 'Santorini Sunset Caldera & Aegean Luxury',
    country: 'Greece',
    continent: 'Europe',
    city: 'Oia & Fira',
    category: 'Beach & Island',
    tagline: 'Cliffside whitewashed luxury overlooking cobalt volcanic lagoons',
    description: 'Immerse yourself in the timeless romance of the Cyclades. Experience private catamaran cruises along the caldera, sunset dining in Oia, award-winning volcanic wine tastings, and boutique cave suites with panoramic infinity pools.',
    featuredImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 1850,
    originalPrice: 2200,
    durationDays: 6,
    rating: 4.94,
    reviewsCount: 148,
    featured: true,
    bestSeason: 'May - October',
    maxGroupSize: 12,
    languages: ['English', 'Greek'],
    coordinates: { lat: 36.3932, lng: 25.4615 },
    highlights: [
      'Private sunset sailing catamaran with freshly grilled seafood and Greek wine',
      'Guided culinary walking tour through cobblestone alleyways of Fira & Megalochori',
      'Stay in 5-star cliffside cave suites with Caldera-facing private plunge pool',
      'Visit Akrotiri Bronze Age archaeological excavations with expert historian'
    ],
    inclusions: [
      '5 nights boutique cliff-edge luxury accommodations',
      'Daily gourmet Aegean breakfast and 3 chef-curated dinners',
      'All VIP private transfers with air-conditioned luxury Mercedes van',
      'Catamaran cruise with snorkel gear & open bar',
      '24/7 dedicated local concierge assistance'
    ],
    exclusions: [
      'International flights to/from Athens or Santorini',
      'Personal travel insurance (available as add-on)',
      'Optional helicopter tour over volcanic islands'
    ],
    availableSlots: 6,
    discountPercentage: 15,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Santorini & Welcome Sunset Toast',
        description: 'Private airport greeting and transfer to your Oia boutique cave suite. In the evening, enjoy a welcome cocktail reception as the sun sinks into the Aegean Sea.',
        highlights: ['VIP airport transfer', 'Cave suite check-in', 'Welcome 4-course dinner'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Caldera Private Catamaran Cruise & Thermal Springs',
        description: 'Board a luxury catamaran to navigate volcanic islands, swim in natural thermal sulphur springs, and anchor at White Beach for a freshly prepared barbecue feast.',
        highlights: ['Sailing cruise', 'Volcanic hot springs', 'Snorkeling in Red Beach'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 3,
        title: 'Ancient Akrotiri & Volcanic Winery Tasting',
        description: 'Explore the prehistoric city preserved under volcanic ash, followed by an afternoon masterclass at a cliffside estate sampling crisp Assyrtiko and sweet Vinsanto.',
        highlights: ['Akrotiri private tour', '3-winery tasting flight', 'Sunset over Thirassia'],
        mealsIncluded: ['Breakfast', 'Wine & Tapas']
      },
      {
        day: 4,
        title: 'Hiking Fira to Oia & Hidden Medieval Villages',
        description: 'Scenic ridge hike with breathtaking cliffside vistas, exploring hidden Pyrgos medieval village with traditional pastry workshop.',
        highlights: ['Scenic caldera cliff walk', 'Pyrgos castle views', 'Culinary pastry masterclass'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 5,
        title: 'Leisure Day & Farewell Gala Dinner',
        description: 'Relax at your private infinity pool or pamper yourself with an open-air Mediterranean spa therapy. Evening gala dinner at a Michelin-recommended cliffside terrace.',
        highlights: ['Spa indulgence', 'Leisure shopping in Oia', 'Farewell tasting menu with pairings'],
        mealsIncluded: ['Breakfast', 'Gala Dinner']
      },
      {
        day: 6,
        title: 'Breakfast with a View & Departure',
        description: 'Savor one last sunlit breakfast on your balcony before private transfer to Santorini International Airport or ferry port.',
        highlights: ['Balcony breakfast', 'VIP transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_1',
        userName: 'Elena Rostova',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        userLocation: 'London, UK',
        rating: 5,
        date: '2026-06-14',
        comment: 'An absolute dream from start to finish. The cave suite was unbelievable and watching the sunset from the private catamaran was the highlight of our year.',
        tripType: 'Couple'
      },
      {
        id: 'rev_2',
        userName: 'Marcus Chen',
        userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Singapore',
        rating: 5,
        date: '2026-05-28',
        comment: 'Flawless execution! Wanderlust took care of every detail, from luggage transfers across the steep steps to incredible private winery tours.',
        tripType: 'Friends'
      }
    ]
  },
  {
    id: 'swiss-alps-express',
    title: 'Swiss Alpine Odyssey & Glacier Express',
    country: 'Switzerland',
    continent: 'Europe',
    city: 'Zermatt, Interlaken & St. Moritz',
    category: 'Mountain & Trekking',
    tagline: 'Snowcapped alpine peaks, scenic panoramic trains & cozy mountain chalets',
    description: 'Traverse the crown jewels of the Swiss Alps in pure comfort. Ride the world-renowned Glacier Express in Excellence Class, gaze at the majestic Matterhorn, and savor artisanal fondue by crackling alpine fires.',
    featuredImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 2450,
    originalPrice: 2800,
    durationDays: 7,
    rating: 4.96,
    reviewsCount: 112,
    featured: true,
    bestSeason: 'December - March & June - September',
    maxGroupSize: 10,
    languages: ['English', 'German', 'French'],
    coordinates: { lat: 45.9765, lng: 7.7491 },
    highlights: [
      'Glacier Express Excellence Class journey with 5-course regional meal and wine',
      'Gornergrat cogwheel railway with 360-degree Matterhorn reflections at Riffelsee',
      'First Cliff Walk by Tissot and cable car up to Jungfraujoch - Top of Europe',
      'Private Swiss chocolate & aged alpine Gruyere cheese masterclass'
    ],
    inclusions: [
      '6 nights in premium 4 & 5-star Swiss Alpine lodges & historic grand hotels',
      'Swiss Travel Pass First Class with unlimited panoramic train access',
      'Excellence Class reserved seats on Glacier Express',
      'Daily hearty buffet breakfasts and 4 mountain fondue/raclette dinners',
      'All mountain gondolas, funiculars, and peak tickets included'
    ],
    exclusions: ['International flights to Zurich/Geneva', 'Ski equipment rental'],
    availableSlots: 4,
    discountPercentage: 12,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Zurich & Scenic Train to Zermatt',
        description: 'Arrive in Zurich and board the clean first-class train past Lake Thun to car-free Zermatt. Evening stroll under the shadow of the iconic Matterhorn.',
        highlights: ['Zermatt car-free village', 'Alpine chalet check-in', 'Welcome fondue'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Gornergrat Summit & Glacier Panorama',
        description: 'Ride Europe’s highest open-air cogwheel train up to 3,089m with dramatic views of 29 peaks exceeding 4,000m.',
        highlights: ['Gornergrat railway', 'Riffelsee mirror lake', 'Matterhorn photo stop'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 3,
        title: 'Glacier Express: Zermatt to St. Moritz',
        description: 'Embark on the iconic 8-hour panoramic rail trip over 291 bridges and through 91 tunnels across the Rhine Gorge and Oberalp Pass.',
        highlights: ['Panoramic glass ceiling car', '5-course dining onboard', 'Landwasser Viaduct crossing'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 4,
        title: 'St. Moritz Luxury & Alpine Lake Exploration',
        description: 'Explore the high-altitude glamour of the Engadin valley, walk around frozen or crystalline Lake St. Moritz, and visit historic horse-drawn carriage routes.',
        highlights: ['Engadin Valley', 'Lake promenade', 'Traditional confectionery tea'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 5,
        title: 'Interlaken & Lauterbrunnen Valley of 72 Waterfalls',
        description: 'Journey to the dramatic Lauterbrunnen valley, surrounded by vertical limestone cliffs and cascading Staubbach Falls.',
        highlights: ['Lauterbrunnen valley', 'Trümmelbach waterfalls inside mountain', 'Interlaken views'],
        mealsIncluded: ['Breakfast', 'Dinner']
      },
      {
        day: 6,
        title: 'Jungfraujoch: Top of Europe',
        description: 'Ascend to the highest railway station in Europe at 3,454m. Walk inside the Ice Palace carved into the glacier and step onto the Sphinx observation deck.',
        highlights: ['Jungfrau railway', 'Ice Palace tunnels', 'Aletsch Glacier panorama'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 7,
        title: 'Lucerne Lake Cruise & Departure',
        description: 'Scenic cruise across Lake Lucerne to visit the Chapel Bridge before departing for Zurich Airport.',
        highlights: ['Lucerne boat cruise', 'Chapel Bridge', 'Zurich transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_3',
        userName: 'David Miller',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Toronto, Canada',
        rating: 5,
        date: '2026-07-02',
        comment: 'Glacier Express Excellence Class is worth every penny. The views of the Matterhorn and Lauterbrunnen waterfalls will stay with us forever.',
        tripType: 'Couple'
      }
    ]
  },
  {
    id: 'kyoto-tokyo-japan',
    title: 'Japan Heritage: Ancient Kyoto & Modern Tokyo',
    country: 'Japan',
    continent: 'Asia',
    city: 'Kyoto, Tokyo & Hakone',
    category: 'Cultural & Heritage',
    tagline: 'Centuries of samurai tradition, zen bamboo groves, onsen ryokans & futuristic neon',
    description: 'Experience the harmonious contrast of old and new Japan. Walk through thousands of vermilion torii gates at Fushimi Inari, stay in a private hot spring ryokan with Mt. Fuji views, and discover the electric energy of Tokyo.',
    featuredImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 2190,
    originalPrice: 2550,
    durationDays: 8,
    rating: 4.98,
    reviewsCount: 204,
    featured: true,
    bestSeason: 'March - May & September - November',
    maxGroupSize: 8,
    languages: ['English', 'Japanese'],
    coordinates: { lat: 35.0116, lng: 135.7681 },
    highlights: [
      'Exclusive private tea ceremony with tea master in a 400-year-old Kyoto Zen temple',
      'Overnight stay at authentic luxury Hakone Onsen Ryokan with multi-course Kaiseki dining',
      'Shinkansen bullet train ride at 320 km/h with Mt. Fuji vantage point',
      'Early morning VIP access to Arashiyama Bamboo Grove and Fushimi Inari Shrine'
    ],
    inclusions: [
      '7 nights luxury accommodations (5-star hotels + 1 night traditional luxury Ryokan)',
      'JR Green Car Shinkansen bullet train passes',
      'Daily Japanese & Western breakfasts, 2 elaborate 10-course Kaiseki dinners',
      'Private licensed English-speaking scholar guides in Tokyo & Kyoto',
      'Pocket Wi-Fi device and Suica transit card pre-loaded'
    ],
    exclusions: ['International airfare', 'Alcohol outside of included dinners'],
    availableSlots: 5,
    discountPercentage: 14,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Tokyo & Shinjuku Night Lights',
        description: 'Arrive at Tokyo Haneda/Narita airport with VIP transfer to your Ginza hotel. Evening private walking tour through neon-lit Shinjuku and Omoide Yokocho.',
        highlights: ['VIP airport transfer', 'Ginza hotel check-in', 'Shinjuku nightlife tour'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Tokyo Contrasts: Asakusa Senso-ji to Shibuya Crossing',
        description: 'Discover the ancient tranquility of Senso-ji temple and Meiji Shrine, followed by the kinetic pulse of Shibuya Sky and Harajuku.',
        highlights: ['Senso-ji temple', 'Meiji Jingu serene forest', 'Shibuya Sky 360 deck'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 3,
        title: 'Hakone Onsen Ryokan & Mt. Fuji Views',
        description: 'Travel by Romancecar train to Hakone. Cruise Lake Ashi on a pirate ship and soak in private mineral onsen baths overlooking cedar forests.',
        highlights: ['Lake Ashi cruise', 'Mt. Fuji cable car', 'Authentic Kaiseki dinner & hot spring'],
        mealsIncluded: ['Breakfast', 'Kaiseki Dinner']
      },
      {
        day: 4,
        title: 'Bullet Train to Ancient Kyoto & Gion Geisha District',
        description: 'Board the Shinkansen bullet train to Kyoto. Evening twilight walk through the lantern-lit wooden alleys of Gion in search of Geiko and Maiko.',
        highlights: ['Shinkansen bullet train', 'Gion preservation district', 'Historic tea house visit'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 5,
        title: 'Arashiyama Bamboo Grove & Kinkaku-ji Golden Pavilion',
        description: 'Morning walk through the whispering Arashiyama bamboo forest and Tenryu-ji Zen gardens. Afternoon admiring the shimmering gold leaf of Kinkaku-ji.',
        highlights: ['Arashiyama bamboo grove', 'Monkey park summit', 'Golden Pavilion reflection'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 6,
        title: '1,000 Torii Gates of Fushimi Inari & Uji Matcha Estate',
        description: 'Ascend the sacred mountain trails under thousands of vermilion torii gates. Continue to Uji for matcha grinding and tasting with 5th generation producers.',
        highlights: ['Fushimi Inari torii tunnel', 'Uji tea farm masterclass', 'Kyoto craft markets'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 7,
        title: 'Nara Deer Park & Todai-ji Great Bronze Buddha',
        description: 'Excursion to Japan’s ancient 8th-century capital Nara. Interact with free-roaming sacred deer and stand before the colossal bronze Buddha statue.',
        highlights: ['Nara deer park', 'Todai-ji massive wooden temple', 'Farewell Wagyu dinner'],
        mealsIncluded: ['Breakfast', 'Dinner']
      },
      {
        day: 8,
        title: 'Sayonara Japan: Departure from Osaka/Tokyo',
        description: 'Enjoy a leisurely morning matcha breakfast before transfer to Kansai International or return Shinkansen to Tokyo.',
        highlights: ['Souvenir boutique shopping', 'Airport express transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_4',
        userName: 'Sophia Laurent',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Paris, France',
        rating: 5,
        date: '2026-06-20',
        comment: 'The ryokan experience in Hakone and the private tea ceremony in Kyoto exceeded every expectation. Flawlessly coordinated!',
        tripType: 'Couple'
      }
    ]
  },
  {
    id: 'serengeti-safari-tanzania',
    title: 'Serengeti Great Migration & Ngorongoro Crater',
    country: 'Tanzania',
    continent: 'Africa',
    city: 'Serengeti & Ngorongoro',
    category: 'Wildlife & Safari',
    tagline: 'Untamed African savannah, Big Five encounters & luxury tented safari camps',
    description: 'Witness nature’s greatest spectacle across the golden plains of the Serengeti and into the ancient volcanic amphitheater of Ngorongoro Crater. Sleep in luxury canvas under millions of stars.',
    featuredImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 3200,
    originalPrice: 3750,
    durationDays: 6,
    rating: 4.97,
    reviewsCount: 89,
    featured: true,
    bestSeason: 'July - October & January - March',
    maxGroupSize: 6,
    languages: ['English', 'Swahili'],
    coordinates: { lat: -2.3333, lng: 34.8333 },
    highlights: [
      'Hot air balloon safari at sunrise over the Serengeti with champagne bush breakfast',
      'Full-day game drive on the floor of the UNESCO Ngorongoro Crater with black rhinos',
      'Custom 4x4 Land Cruiser with pop-up roof and guaranteed window seat for every guest',
      'Luxury tented camps featuring hot running water, copper tubs, and private viewing decks'
    ],
    inclusions: [
      '5 nights luxury safari lodges and mobile migration tented camps',
      'All meals (full board) including wine, beer, and sundowner spirits',
      'Unlimited 4x4 game drives with dedicated expert naturalist guide',
      'All National Park and Conservation Area conservation fees',
      'Bush flights between Arusha and Serengeti airstrips'
    ],
    exclusions: ['International flights to Kilimanjaro (JRO)', 'Crew and guide gratuities'],
    availableSlots: 3,
    discountPercentage: 14,
    itinerary: [
      {
        day: 1,
        title: 'Arusha to Central Serengeti Flight',
        description: 'Scenic bush plane flight over the Great Rift Valley into Seronera airstrip. Afternoon game drive tracking lion prides and leopards lounging on acacia branches.',
        highlights: ['Bush plane flight', 'First game drive', 'Sundowner cocktails around campfire'],
        mealsIncluded: ['Lunch', 'Dinner']
      },
      {
        day: 2,
        title: 'Hot Air Balloon Flight & Endless Plains',
        description: 'Float silently above herds of wildebeest and zebra as the sun breaks over the savannah horizon. Traditional champagne bush breakfast cooked on site.',
        highlights: ['Sunrise hot air ballooning', 'Champagne bush breakfast', 'Cheetah tracking'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 3,
        title: 'Following the Great Migration Herds',
        description: 'Full day following millions of wildebeest, zebras, and gazelles navigating river crossings and predator corridors with our veteran tracker.',
        highlights: ['Mara River or Grumeti tracking', 'Picnic lunch in the wild', 'Star-gazing lecture'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 4,
        title: 'Journey to Ngorongoro Crater Rim',
        description: 'Drive across the highlands to the edge of the world’s largest intact volcanic caldera. Check into an eco-luxury lodge with rim-facing panoramas.',
        highlights: ['Highland scenic drive', 'Maasai cultural community visit', 'Crater rim sunset'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 5,
        title: 'Ngorongoro Crater Floor Safari',
        description: 'Descend 600 meters into the crater floor. Dense concentration of wildlife: rare black rhinos, giant tusked elephants, flamingo-filled soda lakes.',
        highlights: ['Crater floor descent', 'Black rhino search', 'Hippo pool lunch'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 6,
        title: 'Return to Arusha & Departure',
        description: 'Morning coffee tour on an organic Arabica plantation on the slopes of Mount Meru before transfer to Kilimanjaro Airport.',
        highlights: ['Coffee tasting masterclass', 'Kilimanjaro transfer'],
        mealsIncluded: ['Breakfast', 'Lunch']
      }
    ],
    reviews: [
      {
        id: 'rev_5',
        userName: 'Liam Gallagher',
        userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Sydney, Australia',
        rating: 5,
        date: '2026-07-19',
        comment: 'Seeing a leopard with its cub and floating over the Serengeti in a balloon was the most emotional travel experience of my life.',
        tripType: 'Family'
      }
    ]
  },
  {
    id: 'maldives-overwater-paradise',
    title: 'Maldives Overwater Bungalow & Coral Atoll Escape',
    country: 'Maldives',
    continent: 'Asia',
    city: 'Baa Atoll Biosphere Reserve',
    category: 'Luxury & Wellness',
    tagline: 'Turquoise lagoons, manta ray sanctuaries & private overwater villas with glass floors',
    description: 'Escape to a secluded private island in the UNESCO Baa Atoll. Step directly into azure lagoons from your private sundeck, dine beneath the ocean surface at an underwater restaurant, and rejuvenate with Ayurvedic overwater spa treatments.',
    featuredImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 2890,
    originalPrice: 3400,
    durationDays: 5,
    rating: 4.99,
    reviewsCount: 165,
    featured: true,
    bestSeason: 'November - April',
    maxGroupSize: 4,
    languages: ['English', 'Dhivehi'],
    coordinates: { lat: 5.1219, lng: 73.0135 },
    highlights: [
      'Seaplane arrival over glowing coral atolls and turquoise sandbanks',
      'Snorkeling excursion with marine biologist to Hanifaru Bay manta ray feeding grounds',
      'Private sunset dolphin cruise with Dom Pérignon and canapés',
      'Undersea 5-course degustation dinner 6 meters below sea level'
    ],
    inclusions: [
      '4 nights in an Overwater Pool Villa with glass floor panels and direct sea staircase',
      'All-inclusive premium dining at 4 island restaurants with premium cellar wines',
      'Roundtrip scenic seaplane transfers from Male International (MLE)',
      'Complimentary non-motorized water sports (kayaks, paddleboards, snorkel equipment)',
      '60-minute couples ocean spa ritual'
    ],
    exclusions: ['Scuba certification courses', 'Motorized jet skis'],
    availableSlots: 2,
    discountPercentage: 15,
    itinerary: [
      {
        day: 1,
        title: 'Seaplane Arrival & Overwater Villa Check-in',
        description: 'Fly by seaplane over crystalline turquoise atolls directly to the resort jetty. Unwind with personal butler orientation and sunset champagne on your private deck.',
        highlights: ['Seaplane arrival', 'Overwater villa with plunge pool', 'Sunset welcome feast'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Hanifaru Bay Manta Ray & Sea Turtle Snorkel',
        description: 'Join resident marine scientists on a luxury speedboat to snorkel alongside gentle giant manta rays and hawksbill turtles.',
        highlights: ['Manta ray encounter', 'Coral reef restoration workshop', 'Sandbank picnic lunch'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 3,
        title: 'Undersea Restaurant Dining & Starlight Cinema',
        description: 'Dine in an all-glass underwater restaurant surrounded by vibrant marine life, followed by a private movie screening under the stars on the beach.',
        highlights: ['Subaquatic restaurant', 'Private beach cinema with popcorn & cocktails', 'Overwater massage'],
        mealsIncluded: ['Breakfast', 'Lunch', 'Undersea Dinner']
      },
      {
        day: 4,
        title: 'Private Sandbank Castaway Experience',
        description: 'Be whisked away to a deserted sandbank in the middle of the ocean for an intimate chef-prepared seafood barbecue and swimming in gin-clear waters.',
        highlights: ['Deserted sandbank excursion', 'Private chef barbecue', 'Sunset dolphin cruise'],
        mealsIncluded: ['Breakfast', 'Barbecue Lunch', 'Dinner']
      },
      {
        day: 5,
        title: 'Floating Breakfast & Seaplane Farewell',
        description: 'Wake up to a floating tray breakfast served in your private plunge pool overlooking the Indian Ocean before seaplane transfer back to Male.',
        highlights: ['Floating pool breakfast', 'Souvenir pearl gift', 'Scenic seaplane return'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_6',
        userName: 'Isabella Rodriguez',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Madrid, Spain',
        rating: 5,
        date: '2026-05-10',
        comment: 'Pure paradise. Stepping straight from our bedroom into the turquoise water with clownfish and rays swimming beneath us was magical.',
        tripType: 'Couple'
      }
    ]
  },
  {
    id: 'iceland-aurora-glaciers',
    title: 'Iceland Northern Lights, Ice Caves & Geothermal Lagoons',
    country: 'Iceland',
    continent: 'Europe',
    city: 'Reykjavik, Vik & Golden Circle',
    category: 'Arctic & Aurora',
    tagline: 'Dancing Aurora Borealis, crystal blue ice caves & geothermal steaming pools',
    description: 'Explore the land of fire and ice in supreme Nordic style. Chase the mystical Northern Lights in super jeeps, step inside ancient blue glacier ice caves, stand in awe before roaring waterfalls, and soak in the famous Blue Lagoon.',
    featuredImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 1980,
    originalPrice: 2350,
    durationDays: 5,
    rating: 4.93,
    reviewsCount: 132,
    featured: false,
    bestSeason: 'September - April',
    maxGroupSize: 10,
    languages: ['English', 'Icelandic'],
    coordinates: { lat: 64.1466, lng: -21.9426 },
    highlights: [
      'Super Jeep Northern Lights safari with professional astrophotographer guide',
      'Vatnajökull glacier exploration and naturally sculpted Crystal Blue Ice Cave entry',
      'VIP Retreat Spa admission to the world-famous Blue Lagoon with silica masks',
      'Golden Circle private circuit: Thingvellir, Gullfoss roaring waterfall, and Geysir'
    ],
    inclusions: [
      '4 nights Nordic boutique eco-hotels with glass-roof aurora alert systems',
      'Custom 4x4 Super Jeep transportation with Wi-Fi and heated leather seats',
      'Blue Lagoon Retreat Spa VIP pass with private changing suite',
      'Crampons, helmets, and safety gear for glacier walks',
      'Daily Icelandic breakfasts and 2 seasonal culinary dinners'
    ],
    exclusions: ['International flights to Keflavik (KEF)', 'Lunch beverages'],
    availableSlots: 6,
    discountPercentage: 15,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Reykjavik & Blue Lagoon Retreat',
        description: 'Arrive in Keflavik and transfer to the steaming mineral-rich waters of the Blue Lagoon Retreat Spa. Relax in geothermal waters surrounded by mossy lava fields.',
        highlights: ['Blue Lagoon VIP soak', 'Reykjavik city center orientation', 'Welcome Nordic dinner'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'The Golden Circle & Geysir Eruptions',
        description: 'Walk between Eurasian and North American tectonic plates at Thingvellir. Witness Strokkur geysir spout 30 meters high and feel the mist of Gullfoss waterfall.',
        highlights: ['Thingvellir national park', 'Gullfoss canyon waterfall', 'Strokkur geysir'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 3,
        title: 'South Coast Waterfalls & Black Sand Beach',
        description: 'Walk behind Seljalandsfoss waterfall, marvel at Skogafoss, and stand on the dramatic basalt sea stacks of Reynisfjara Black Sand Beach.',
        highlights: ['Behind waterfall walk', 'Reynisfjara basalt columns', 'Vik coastal village'],
        mealsIncluded: ['Breakfast', 'Dinner']
      },
      {
        day: 4,
        title: 'Crystal Ice Cave & Jökulsárlón Glacier Lagoon',
        description: 'Hike onto Europe’s largest ice cap Vatnajökull and step inside iridescent sapphire-blue ice chambers formed by summer meltwater.',
        highlights: ['Glacier ice cave expedition', 'Jökulsárlón floating icebergs', 'Diamond Beach ice diamonds'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 5,
        title: 'Aurora Hunt Finale & Departure',
        description: 'Morning artisanal Reykjavik bakery tour and Hallgrimskirkja panoramic tower visit before airport transfer.',
        highlights: ['Hallgrimskirkja tower view', 'Icelandic pastry workshop', 'Keflavik transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_7',
        userName: 'Oliver Schmidt',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Munich, Germany',
        rating: 5,
        date: '2026-03-12',
        comment: 'Standing inside the glacier ice cave and seeing the green aurora dancing over the lagoon was simply unforgettable.',
        tripType: 'Solo'
      }
    ]
  },
  {
    id: 'bali-ubud-wellness',
    title: 'Bali Sanctuary: Spiritual Ubud & Nusa Penida Islands',
    country: 'Indonesia',
    continent: 'Asia',
    city: 'Ubud, Canggu & Nusa Penida',
    category: 'Luxury & Wellness',
    tagline: 'Lush jungle infinity pools, ancient water temples & dramatic ocean cliffs',
    description: 'Recharge your mind and spirit in the island of the gods. Stay in private jungle villas suspended above the Ayung River, experience traditional Balinese purification rituals at Tirta Empul, and cruise to the dramatic cliffs of Kelingking Beach.',
    featuredImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 1350,
    originalPrice: 1650,
    durationDays: 7,
    rating: 4.91,
    reviewsCount: 178,
    featured: false,
    bestSeason: 'April - October',
    maxGroupSize: 10,
    languages: ['English', 'Indonesian'],
    coordinates: { lat: -8.5069, lng: 115.2625 },
    highlights: [
      'Private jungle pool villa surrounded by tropical rainforest canopy',
      'Sacred holy water blessing ceremony with Hindu high priest at Tirta Empul',
      'Private speedboat island hopping to Nusa Penida (Kelingking T-Rex & Angel’s Billabong)',
      'Sunrise Mount Batur 4x4 Jeep tour with breakfast above the clouds'
    ],
    inclusions: [
      '6 nights in 5-star boutique pool villas in Ubud & Uluwatu',
      'Daily farm-to-table organic breakfasts and 3 wellness vegan/seafood dinners',
      'Daily 90-minute Balinese massage and sound healing sessions',
      'Private chauffeured luxury MPV for all island transfers',
      'All temple offerings, sarongs, and speedboat tickets'
    ],
    exclusions: ['International flights to Denpasar (DPS)', 'Personal shopping'],
    availableSlots: 8,
    discountPercentage: 18,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali & Ubud Jungle Oasis Check-in',
        description: 'Warm flower garland greeting at Denpasar airport. Drive through lush valleys to your private Ubud valley pool villa. Evening welcome dinner with Balinese dancers.',
        highlights: ['Garland greeting', 'Valley villa check-in', 'Legong dance performance'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Tegalalang Rice Terraces & Sound Bath Healing',
        description: 'Stroll the emerald terraced rice fields of Tegalalang at sunrise, followed by an afternoon transformational Tibetan singing bowl sound healing session in the Pyramids of Chi.',
        highlights: ['Tegalalang rice paddies', 'Pyramids of Chi sound bath', 'Organic raw cacao tasting'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 3,
        title: 'Sacred Water Purification at Tirta Empul',
        description: 'Participate in a centuries-old Melukat cleansing ritual guided by a local priest, washing under 11 holy mountain spring fountains.',
        highlights: ['Tirta Empul water ritual', 'Jungle waterfall trek', 'Balinese spice garden tour'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 4,
        title: 'Mount Batur Sunrise Jeep & Natural Hot Springs',
        description: 'Ascend the volcanic black lava fields of Mount Batur in open-air 4x4 Jeeps to watch the sunrise above the clouds. Soak in lakeside hot mineral springs.',
        highlights: ['4x4 sunrise jeep', 'Volcano rim breakfast', 'Batur hot springs soak'],
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 5,
        title: 'Nusa Penida Island Expedition',
        description: 'Speedboat to Nusa Penida to gaze down upon the legendary T-Rex cliff of Kelingking Beach, swim in Diamond Beach, and snorkel with sea turtles.',
        highlights: ['Kelingking cliff vista', 'Diamond Beach staircase', 'Snorkeling with turtles'],
        mealsIncluded: ['Breakfast', 'Picnic Lunch']
      },
      {
        day: 6,
        title: 'Uluwatu Sunset Temple & Fire Kecak Dance',
        description: 'Move to the southern clifftops of Uluwatu. Gaze over the Indian Ocean from 70-meter limestone cliffs and watch the dramatic hypnotic Kecak Fire Dance at dusk.',
        highlights: ['Uluwatu cliff temple', 'Kecak sunset fire dance', 'Jimbaran seafood beach dinner'],
        mealsIncluded: ['Breakfast', 'Seafood Dinner']
      },
      {
        day: 7,
        title: 'Spa Rejuvenation & Departure',
        description: 'Indulge in a signature four-hand floral bath spa package before your airport transfer.',
        highlights: ['Flower bath massage', 'Airport transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_8',
        userName: 'Aisha Al-Mansoor',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Dubai, UAE',
        rating: 5,
        date: '2026-06-05',
        comment: 'The sound bath in Ubud and the private villa in the jungle gave me the deepest relaxation I have had in years.',
        tripType: 'Couple'
      }
    ]
  },
  {
    id: 'amalfi-coast-italy',
    title: 'Amalfi Coast & Capri Private Yacht Grand Tour',
    country: 'Italy',
    continent: 'Europe',
    city: 'Positano, Amalfi & Capri',
    category: 'Luxury & Wellness',
    tagline: 'Pastel cliffside villages, limoncello groves & private Riva yacht cruising',
    description: 'Cruise the dramatic vertical cliffs of the divine Amalfi coast. Dine at Michelin-starred seaside restaurants, stay in historic cliffside palazzo hotels in Positano, and swim into the Blue Grotto of Capri.',
    featuredImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
    ],
    pricePerPerson: 2650,
    originalPrice: 3100,
    durationDays: 6,
    rating: 4.95,
    reviewsCount: 142,
    featured: true,
    bestSeason: 'May - October',
    maxGroupSize: 8,
    languages: ['English', 'Italian'],
    coordinates: { lat: 40.6281, lng: 14.4850 },
    highlights: [
      'Full-day private Riva yacht charter around Capri island and the Faraglioni rock arches',
      'Cliffside sea-view suite in Positano with private bougainvillea-draped terrace',
      'Hands-on pasta and authentic Neapolitan pizza masterclass in a historic Ravello villa',
      'Scenic Path of the Gods private hike with panoramic views of the entire coastline'
    ],
    inclusions: [
      '5 nights luxury 5-star cliffside boutique hotels in Positano and Ravello',
      'Private Riva speedboat day cruise to Capri with skipper and prosecco',
      'Daily Italian breakfasts and 3 gourmet seaside dining experiences',
      'Private Mercedes transfers along the entire Amalfi Coast',
      'Luggage portage service at all cliffside hotel steps'
    ],
    exclusions: ['International flights to Rome or Naples', 'City tourist taxes'],
    availableSlots: 4,
    discountPercentage: 15,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Naples & Drive to Positano',
        description: 'Private Mercedes transfer from Naples along the breathtaking serpentine coastal road to Positano. Check into your sea-view cliffside terrace suite.',
        highlights: ['Panoramic Amalfi drive', 'Positano suite check-in', 'Welcome prosecco dinner'],
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Private Yacht Charter to Capri & Blue Grotto',
        description: 'Board a wooden Riva motor yacht to Capri. Cruise past the Faraglioni arches, swim in crystal turquoise coves, and take a wooden rowboat into the luminous Blue Grotto.',
        highlights: ['Private yacht charter', 'Faraglioni arch crossing', 'Blue Grotto rowboat'],
        mealsIncluded: ['Breakfast', 'Seafood Lunch']
      },
      {
        day: 3,
        title: 'Ravello Gardens & Classical Music Clifftops',
        description: 'Drive up to the peaceful mountain town of Ravello. Tour the hanging cliff gardens of Villa Rufolo and Villa Cimbrone’s Infinity Terrace.',
        highlights: ['Villa Cimbrone terrace', 'Limoncello orchard tasting', 'Ravello sunset views'],
        mealsIncluded: ['Breakfast']
      },
      {
        day: 4,
        title: 'Path of the Gods Hike & Farmstead Lunch',
        description: 'Trek the legendary Sentiero degli Dei footpath 600m above the sea with stunning views, concluding at a rustic shepherd farm for organic cheeses and handmade pasta.',
        highlights: ['Path of the Gods trail', 'Mountain shepherd cheese tasting', 'Scenic coastal descent'],
        mealsIncluded: ['Breakfast', 'Rustic Lunch']
      },
      {
        day: 5,
        title: 'Amalfi Cathedral & Historic Paper Mill',
        description: 'Explore the maritime Republic of Amalfi and its Arab-Norman cathedral, followed by an Italian cooking masterclass making fresh gnocchi and tiramisu.',
        highlights: ['Amalfi cathedral', 'Cooking masterclass with Italian nonna', 'Gala farewell dinner'],
        mealsIncluded: ['Breakfast', 'Cooking Dinner']
      },
      {
        day: 6,
        title: 'Morning Espresso & Departure to Naples',
        description: 'Savor one last fresh cornetto and espresso overlooking the Positano beach before your private transfer to Naples train station or airport.',
        highlights: ['Morning coastal stroll', 'Private Naples transfer'],
        mealsIncluded: ['Breakfast']
      }
    ],
    reviews: [
      {
        id: 'rev_9',
        userName: 'Charlotte Dubois',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        userLocation: 'Lyon, France',
        rating: 5,
        date: '2026-07-08',
        comment: 'Our private yacht day to Capri was perfection. The hotel in Positano took care of our bags so we could just enjoy the magic.',
        tripType: 'Couple'
      }
    ]
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bkg_santorini_7721',
    bookingReference: 'WND-2026-9812',
    userId: 'usr_wanderer_99',
    destinationId: 'santorini-greece',
    destinationTitle: 'Santorini Sunset Caldera & Aegean Luxury',
    destinationCountry: 'Greece',
    destinationImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    departureDate: '2026-09-18',
    returnDate: '2026-09-24',
    adults: 2,
    children: 0,
    basePrice: 3700,
    totalPrice: 3950,
    selectedAddons: [
      { id: 'addon_ins', name: 'Comprehensive Travel Insurance', price: 150, description: 'Medical, baggage & trip cancellation cover' },
      { id: 'addon_vip', name: 'Helicopter Scenic Island Flight', price: 100, description: '20-min caldera aerial tour' }
    ],
    status: 'confirmed',
    createdAt: '2026-08-01T14:20:00.000Z',
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    leadTraveler: {
      fullName: 'Alexander Wright',
      email: 'alex.wright@wanderlust.com',
      phone: '+1 (555) 389-4920'
    },
    specialRequests: 'Please arrange high-floor cave suite with sunset view and anniversary champagne on arrival.'
  },
  {
    id: 'bkg_kyoto_4419',
    bookingReference: 'WND-2026-6102',
    userId: 'usr_wanderer_99',
    destinationId: 'kyoto-tokyo-japan',
    destinationTitle: 'Japan Heritage: Ancient Kyoto & Modern Tokyo',
    destinationCountry: 'Japan',
    destinationImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    departureDate: '2026-11-10',
    returnDate: '2026-11-18',
    adults: 2,
    children: 1,
    basePrice: 5475,
    totalPrice: 5675,
    selectedAddons: [
      { id: 'addon_ins', name: 'Comprehensive Travel Insurance', price: 200, description: 'Family medical and baggage coverage' }
    ],
    status: 'confirmed',
    createdAt: '2026-08-10T09:15:00.000Z',
    paymentMethod: 'PayPal',
    paymentStatus: 'Paid',
    leadTraveler: {
      fullName: 'Alexander Wright',
      email: 'alex.wright@wanderlust.com',
      phone: '+1 (555) 389-4920'
    }
  },
  {
    id: 'bkg_swiss_1104',
    bookingReference: 'WND-2025-3390',
    userId: 'usr_wanderer_99',
    destinationId: 'swiss-alps-express',
    destinationTitle: 'Swiss Alpine Odyssey & Glacier Express',
    destinationCountry: 'Switzerland',
    destinationImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    departureDate: '2025-12-14',
    returnDate: '2025-12-21',
    adults: 2,
    children: 0,
    basePrice: 4900,
    totalPrice: 4900,
    selectedAddons: [],
    status: 'completed',
    createdAt: '2025-10-15T11:00:00.000Z',
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    leadTraveler: {
      fullName: 'Alexander Wright',
      email: 'alex.wright@wanderlust.com',
      phone: '+1 (555) 389-4920'
    }
  }
];

export const AVAILABLE_ADDONS = [
  {
    id: 'addon_ins',
    name: 'Comprehensive Global Travel Insurance',
    price: 95,
    description: 'Up to $1M emergency medical, trip cancellation, delay & baggage protection.'
  },
  {
    id: 'addon_transfer',
    name: 'VIP Private Chauffeur Airport Transfers',
    price: 140,
    description: 'Luxury vehicle with flight tracking, meet-and-greet & direct door service.'
  },
  {
    id: 'addon_lounge',
    name: 'Global Airport VIP Lounge Access Pass',
    price: 65,
    description: 'Unlimited access to 1,300+ lounges with complimentary dining and showers.'
  },
  {
    id: 'addon_carbon',
    name: '100% Certified Carbon Offset Program',
    price: 25,
    description: 'Invest in certified reforestation and clean energy projects worldwide.'
  }
];

export const TRAVEL_CATEGORIES = [
  'All',
  'Beach & Island',
  'Mountain & Trekking',
  'Cultural & Heritage',
  'Wildlife & Safari',
  'Luxury & Wellness',
  'City Break',
  'Arctic & Aurora'
] as const;

export const COMPANY_STATS = [
  { label: 'Happy Travelers', value: '450,000+' },
  { label: 'Curated Destinations', value: '130+ Countries' },
  { label: '5-Star Verified Reviews', value: '99.4%' },
  { label: 'Travel Excellence Awards', value: '28 Global Honors' }
];

export const TEAM_MEMBERS = [
  {
    name: 'Victoria Vance',
    role: 'Founder & Chief Explorer',
    bio: 'Former National Geographic expedition leader who has journeyed to over 105 countries in search of authentic encounters.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Kenji Takahashi',
    role: 'Head of Asian & Alpine Curations',
    bio: 'Over 15 years crafting private high-altitude expeditions in the Himalayas and cultural heritage trails across Kyoto.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Amara Diop',
    role: 'Director of African Conservation Safaris',
    bio: 'Wildlife biologist and eco-tourism pioneer dedicated to sustainable conservation lodges in the Serengeti & Okavango.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Julian Moretti',
    role: 'Mediterranean Concierge Lead',
    bio: 'Specialist in private yacht charters, bespoke Tuscan culinary retreats, and secluded Greek island hideaways.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  }
];

export const FAQS = [
  {
    q: 'How does Wanderlust guarantee the best prices on luxury packages?',
    a: 'We partner directly with boutique lodge owners, private yacht operators, and certified regional concierges without middlemen. This ensures exclusive rates, complimentary room upgrades, and custom perks not found on standard booking aggregators.'
  },
  {
    q: 'What is your cancellation and flexible reschedule policy?',
    a: 'We offer 100% free cancellation up to 30 days prior to departure for full refund or flexible travel credits. Within 30 days, our Flexible Date Guarantee lets you reschedule your journey without change fees.'
  },
  {
    q: 'Are international flights included in the package prices?',
    a: 'Package prices cover all regional in-country flights, private luxury transfers, trains, and boat charters. International long-haul flights can be added during checkout or handled directly by our 24/7 air desk.'
  },
  {
    q: 'How does payment security and customer protection work?',
    a: 'All transactions are encrypted with bank-grade 256-bit SSL protocols. We are an ATOL and IATA certified agency, providing complete bonded consumer financial protection for every journey booked.'
  },
  {
    q: 'Can I customize an itinerary for a private group or honeymoon?',
    a: 'Absolutely. Every package can be tailored with private guides, custom dates, romantic add-ons, dietary preferences, or private helicopter transfers. Use our Contact form or chat directly with our specialists.'
  }
];
