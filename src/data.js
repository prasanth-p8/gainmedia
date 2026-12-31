// All site content lives here: edit text, prices, links and images in one place.
import reelStunt from './assets/reel-stunt.webp'
import reelQueens from './assets/reel-queens.webp'
import reelAventure from './assets/reel-aventure.webp'
import reelLaBlanche from './assets/reel-lablanche.webp'
import siteTimeToPack from './assets/site-timetopack.webp'
import siteSpicyCravings from './assets/site-spicycravings.webp'
import urban from './assets/urban.webp'
import elite from './assets/elite.webp'
import rockRoll from './assets/rock-roll.webp'
import afterWork from './assets/after-work.webp'
import websiteOffer from './assets/website-offer.webp'

export const PHONE = '916374348574'
export const PHONE_LABEL = '63743 48574'
export const EMAIL = 'gainmedia3@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/gainmedia3'
export const MAPS =
  'https://www.google.com/maps/search/?api=1&query=77-A%20Mariamman%20Koil%20Street%2C%20Gundu%20Salai%20Road%2C%20Karamanikuppam%2C%20Puducherry%20605005'

/** WhatsApp link with the message already typed. */
export const ask = (what) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(`Hi Gain Media, I'd like ${what}.`)}`

export const ASK_SERVICES = ask('to know more about your services')

export const NAV = [
  ['services', 'Services'],
  ['prices', 'Prices'],
  ['work', 'Work'],
  ['contact', 'Contact'],
]

// Places a visitor can tap. The second part finishes the WhatsApp message: "I'm in Kerala."
export const REGIONS = [
  ['Tamil Nadu', 'in Tamil Nadu'],
  ['Puducherry', 'in Puducherry'],
  ['Kerala', 'in Kerala'],
  ['Karnataka', 'in Karnataka'],
  ['Andhra Pradesh', 'in Andhra Pradesh'],
  ['Telangana', 'in Telangana'],
  ['Rest of India', 'outside South India'],
]

// Shown under the prices and under the ordering steps.
export const TRAVEL_NOTE = {
  title: 'Photo and video shoots outside Puducherry',
  text: 'Travel charges are extra and depend on your location. We’ll confirm the cost before you book.',
}

export const ORDER_STEPS = [
  ['Message us', 'Tell us on WhatsApp what you need: a website, a reel or a poster.'],
  ['Send your details', 'Share your logo, photos, videos and text online.'],
  ['Get it online', 'We send your finished design or video, or put your website live.'],
]

export const SERVICES = [
  ['Social media management', 'Planning, posting and looking after your pages.'],
  ['Influencer marketing', 'Matching your brand with creators your customers follow.'],
  ['Video production', 'Shoots and edits for reels, promotions and events.'],
  ['Photography', 'Pictures of your products, place, people and events.'],
  ['Content creation', 'Posters, graphics and captions made for your brand.'],
  ['Website design', 'A mobile-friendly site for your business in 5 days.'],
]

export const SITES = [
  {
    href: 'https://timetopack.in/',
    domain: 'timetopack.in',
    img: siteTimeToPack,
    size: [1264, 790],
    alt: 'Time To Pack home page with a group on the beach',
    name: 'Time To Pack',
    tag: 'Live',
    text: 'A Pondicherry travel company site with tour packages, rentals and WhatsApp booking.',
  },
  {
    href: 'https://spicy-cravings.vercel.app/',
    domain: 'spicy-cravings.vercel.app',
    img: siteSpicyCravings,
    size: [1280, 800],
    alt: 'Spicy Cravings login page with a dark food background',
    name: 'Spicy Cravings',
    tag: 'Demo',
    text: 'A food ordering app with customer accounts, delivery and order tracking.',
  },
]

const reel = (code) => `${INSTAGRAM}/reel/${code}/`

export const REELS = [
  { href: reel('DHBtMcwzDVS'), img: reelStunt, name: 'Women’s Day bike stunt', text: 'Filmed for Hap-E Events and V Square. Over 700 likes on Instagram.', alt: 'A rider pulling a wheelie in front of a crowd' },
  { href: reel('DHGgnIFyMiN'), img: reelQueens, name: 'Queens on the Bay 2', text: 'Social media partner for the Women’s Day event at Pondy Marinaa.', alt: 'Women playing tug of war on the sand at night' },
  { href: reel('DNJIb1USPql'), img: reelAventure, name: 'Aventure Restopub', text: 'A weekend nightlife promotion in Puducherry.', alt: 'The lit Aventure shopfront on a busy street at night' },
  { href: reel('DKfWSruzMHI'), img: reelLaBlanche, name: 'La Blanche Art Salon', text: 'A groom’s reception look, styled by the salon.', alt: 'La Blanche sign on a red brick wall with climbing leaves' },
]

export const POSTERS = [
  { img: urban, alt: 'Urban Party Weekend poster on coral, blue and pink bands' },
  { img: elite, alt: 'Party for Elite poster in red with champagne bottles' },
  { img: rockRoll, alt: 'Rock and Roll Night poster with neon signs' },
  { img: afterWork, alt: 'After Work weekend offer poster with seafood' },
]

// Hero slideshow. An entry with a title is drawn as a card; one without is shown as a plain poster.
export const DECK = [
  { img: websiteOffer, alt: 'Gain Media offer: a website for every business, just ₹4,999, delivered in 5 days.' },
  { img: siteTimeToPack, title: 'Time To Pack', label: 'Website', tone: 'sun', alt: SITES[0].alt },
  { img: reelQueens, title: 'Queens on the Bay 2', label: 'Event', tone: 'navy', focus: '45% 50%', alt: REELS[1].alt },
  { img: afterWork, alt: POSTERS[3].alt },
  { img: siteSpicyCravings, title: 'Spicy Cravings', label: 'Website demo', tone: 'white', focus: '22% 50%', alt: SITES[1].alt },
]

// 3D spiral in the hero. Needs 10 items to close evenly (5 per turn). href opens a link, to scrolls to a section.
export const SPIRAL = [
  { img: websiteOffer, to: 'prices' },
  { img: siteTimeToPack, href: SITES[0].href },
  { img: reelQueens, href: REELS[1].href },
  { img: afterWork, to: 'work' },
  { img: siteSpicyCravings, href: SITES[1].href },
  { img: elite, to: 'work' },
  { img: reelStunt, href: REELS[0].href },
  { img: reelLaBlanche, href: REELS[3].href },
  { img: urban, to: 'work' },
  { img: reelAventure, href: REELS[2].href },
]
