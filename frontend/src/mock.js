// Mock data for model directory templates

export const IMAGES = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.pexels.com/photos/2530364/pexels-photo-2530364.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.pexels.com/photos/18890524/pexels-photo-18890524.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.pexels.com/photos/6833756/pexels-photo-6833756.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.pexels.com/photos/11844304/pexels-photo-11844304.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.unsplash.com/photo-1506863530036-1efeddceb993?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1606143412458-acc5f86de897?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1581841064838-a470c740e8ee?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1603775020644-eb8decd79994?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.pexels.com/photos/35773811/pexels-photo-35773811.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.pexels.com/photos/29793224/pexels-photo-29793224.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.pexels.com/photos/31529865/pexels-photo-31529865.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.pexels.com/photos/16534348/pexels-photo-16534348.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  'https://images.unsplash.com/photo-1571513800374-df1bbe650e56?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1607343381936-d8b80aad41a0?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1677083969180-39331b300b6c?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
  'https://images.unsplash.com/photo-1523264766116-1e09b3145b84?crop=entropy&cs=srgb&fm=jpg&q=85&w=800'
];

const NAMES = [
  'Sophia', 'Isabella', 'Camila', 'Larissa', 'Bianca', 'Valentina', 'Natasha', 'Amanda',
  'Juliana', 'Carolina', 'Beatriz', 'Renata', 'Vanessa', 'Mariana', 'Letícia', 'Gabriela',
  'Fernanda', 'Patrícia', 'Daniela', 'Andressa', 'Carla', 'Mônica', 'Helena', 'Tatiana'
];

const NEIGHBORHOODS = [
  'Mayfair', 'Chelsea', 'Kensington', 'Soho', 'Knightsbridge', 'Westminster',
  'Camden', 'Notting Hill', 'Shoreditch', 'Marylebone', 'Belgravia', 'Fitzrovia'
];

const SERVICES = ['Massage', 'Companion', 'Dinner Date', 'Travel', 'Photo Shoot', 'Events'];
const LANGUAGES = ['English', 'Portuguese', 'Spanish', 'Italian', 'French', 'Russian'];
const ETHNICITIES = ['Latin', 'European', 'Asian', 'Mixed', 'African'];
const HAIR = ['Blonde', 'Brunette', 'Black', 'Red', 'Auburn'];
const EYES = ['Blue', 'Green', 'Brown', 'Hazel'];

function pick(arr, n = 1) {
  const out = [];
  const copy = [...arr];
  for (let i = 0; i < n && copy.length; i++) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
}

let seed = 1;
function rand() {
  // deterministic pseudo-random for stable mock
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

const BIOS = [
  'Elegant and discreet companion offering an unforgettable experience for refined gentlemen.',
  'Sweet, fun, and adventurous. Perfect company for dinners, events, and quiet evenings.',
  'International model available for high-class dates and travel arrangements.',
  'Sophisticated, well-educated and bilingual. I love good conversation and fine dining.',
  'Charming personality with a warm smile. Available for relaxing massage and companionship.',
  'Glamorous and stylish. Ideal partner for social occasions and exclusive events.'
];

export const MODELS = Array.from({ length: 24 }).map((_, i) => {
  const age = 21 + Math.floor(rand() * 14);
  const height = 160 + Math.floor(rand() * 25);
  const price = 150 + Math.floor(rand() * 16) * 25;
  // Build a small gallery: main image + 3 rotating images from the pool
  const galleryCount = 4 + Math.floor(rand() * 3); // 4-6 photos
  const gallery = Array.from({ length: galleryCount }).map((_, k) =>
    IMAGES[(i + k * 5 + 1) % IMAGES.length]
  );
  gallery.unshift(IMAGES[i % IMAGES.length]);
  return {
    id: i + 1,
    name: NAMES[i % NAMES.length],
    age,
    image: IMAGES[i % IMAGES.length],
    gallery,
    neighborhood: NEIGHBORHOODS[Math.floor(rand() * NEIGHBORHOODS.length)],
    city: 'London',
    country: 'UK',
    height,
    weight: 50 + Math.floor(rand() * 20),
    hair: HAIR[Math.floor(rand() * HAIR.length)],
    eyes: EYES[Math.floor(rand() * EYES.length)],
    ethnicity: ETHNICITIES[Math.floor(rand() * ETHNICITIES.length)],
    languages: pick(LANGUAGES, 1 + Math.floor(rand() * 3)),
    services: pick(SERVICES, 2 + Math.floor(rand() * 3)),
    price,
    verified: rand() > 0.4,
    online: rand() > 0.5,
    premium: rand() > 0.7,
    reviews: Math.floor(rand() * 80),
    rating: (3.8 + rand() * 1.2).toFixed(1),
    bio: BIOS[i % BIOS.length],
    photos: 4 + Math.floor(rand() * 12)
  };
});

export const FILTER_OPTIONS = {
  neighborhoods: NEIGHBORHOODS,
  services: SERVICES,
  languages: LANGUAGES,
  ethnicities: ETHNICITIES,
  hair: HAIR,
  eyes: EYES
};
