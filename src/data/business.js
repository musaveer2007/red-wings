/**
 * Central Business Configuration for RED WINGS Food Truck
 * ---------------------------------------------------------------------------
 * Update location, Google Maps embed/directions URLs, operating hours,
 * contact number, and social links from this single file.
 * NOTE: Placeholder values are marked clearly — never invent live business data.
 */
export const BUSINESS = {
  brand: 'RED WINGS',
  tagline: "IT'S FRIED",
  secondaryTagline: 'GOOD FOOD MAKES HAPPY MOOD',
  currency: '₹',
  // Set phoneTel to digits (e.g. '+91XXXXXXXXXX') once confirmed to enable the Contact button
  phoneTel: '',
  phoneDisplay: 'Contact number pending — update in src/data/business.js',
  instagram: 'https://www.instagram.com/red.wings27/',
  instagramHandle: '@red.wings27',
  location: {
    name: 'RED WINGS Food Truck',
    address: 'Location address pending — configure in src/data/business.js',
    landmark: 'Walk up to the truck counter to order fresh',
    // Paste the iframe src URL from Google Maps -> Share -> Embed a map
    mapEmbed: '',
    // Paste the direct Google Maps URL for "GET DIRECTIONS"
    // If left blank, "GET DIRECTIONS" uses a safe Google Maps search fallback or alerts until configured
    directionsUrl: '',
  },
  hours: [
    ['Mon – Thu', 'Hours pending confirmation'],
    ['Fri – Sun', 'Hours pending confirmation'],
  ],
}
