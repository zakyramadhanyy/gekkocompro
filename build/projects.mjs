// The one place to edit project pages. After a change run:  node build/build.mjs
//
// The page address comes from the title ("Smart Reader" -> /projects/smart-reader/), and the homepage links use the same rule,
// so a title here must match the title in the FEATURED / LIST arrays of index.html (the build stops if they differ).
//
// Gallery images: drop files named 01.jpg ... 06.jpg into assets/projects/<page address>/ and run the build again.
// All six are 1920 x 1080 (16:9) and fill the whole screen, so keep the main subject in the middle: phones crop the sides.
// A missing file shows as a placeholder that says QA TEST and the size.
//
// tint  : placeholder colour
// base  : colour painted behind the main image; it also decides if the floating logo is white (dark base) or navy (light base)
// focus : which horizontal part of the 16:9 image stays visible when it is cropped to a square card or a tall phone screen
// layout: 'pins' (all projects now) = hero, one screen of text, then six full-screen images. Each image locks and the next one
//          rises over it. All six images are 1920 x 1080 there. Remove it to get the normal page back.
export const PROJECTS = [
  {
    title: 'Tanding Sport', category: 'Web & mobile app', year: '2026', layout: 'pins',
    image: 'tanding-sport.jpg', alt: 'Tanding Sport app screens on two phones lying on a green court',
    tint: '#D3E2F8', base: '#346320', focus: '48%',
    headline: 'Tanding Sport: from first serve to final score.',
    intro: 'Tanding Sport is a padel platform in three parts: a landing page where players find and join tournaments, a mobile app that scores every match, and separate logins for players, community admins and league admins.',
    services: ['UI and UX design', 'Mobile app', 'Landing page'],
    challenge: 'Padel tournaments run on chat groups and spreadsheets. Organisers need brackets and schedules, players need to find events, and everyone wants live scores that are easy to share.',
    solution: { title: 'One platform, three roles', text: 'The landing page puts events by city and a four-step sign-up up front. In the app, a match is set up in a few taps, positions are checked before the first serve, and the scoreboard is built for one thumb on court.' },
    closing: { title: 'Made to be shared', text: 'Navy, sky blue and amber carry through the web and the app. Results turn into King, Queen or Team of the Court cards, and an AI skill level and a padel store give players a reason to come back.' }
  },
  {
    title: 'Daya Dimensi', category: 'Corporate website', year: '2025', layout: 'pins',
    image: 'portfolio-people.jpg', alt: 'Daya Dimensi corporate website, shown on a laptop',
    tint: '#F0D3D3', base: '#1C1D17', focus: '39%',
    headline: 'Daya Dimensi: people at the centre of performance.',
    intro: 'Daya Dimensi Indonesia is an HR consultancy that helps organisations turn human potential into business outcomes. Its corporate website introduces the firm, its work and the events it runs.',
    services: ['Art direction', 'Web design'],
    challenge: 'Consulting is hard to picture. The site had to explain a people business in plain words, then show the workshops, trainings and executive sessions where the work actually happens.',
    solution: { title: 'Show the room', text: 'An event gallery sits right below the company story. Photos of recent events, Buka Pintu, Executive Breakfast, public training and workshops do the explaining, followed by the three expertise areas: Diagnostics, People Development and the Applied Science and Imagination Center.' },
    closing: { title: 'Numbers, then a clear next step', text: 'Four figures sit under the hero: 95% client satisfaction, 25+ years, 50,000+ executives and 400+ organisations. Deep red carries the brand throughout, and the page ends with one question and two buttons: book a meeting or get in touch.' }
  },
  {
    title: 'Think Egg Head', category: 'Corporate website', year: '2025', layout: 'pins',
    image: 'portfolio-brand.jpg', alt: 'Think Egg Head website with a 3D brand film hero and an orange intro band, shown in a browser',
    tint: '#FFD9CF', base: '#A2502B', focus: '45%',
    headline: 'Think Egg Head: a website as bold as the brands it builds.',
    intro: 'Think Egg Head is a branding agency with offices in Singapore and Jakarta. Its website opens with film, then leads visitors to case studies, services and a clear way to get in touch.',
    services: ['Web design', 'Motion'],
    challenge: 'An agency site has to prove its craft and its thinking at once. Visitors should feel the character of the studio first, then find relevant work and understand why this agency, not another.',
    solution: { title: 'Film first, then proof', text: 'A 3D brand film and real campaign work open the homepage. Over forty case studies sit behind two filters, and each one tells the story: the old logo, the new one, the idea and the identity in use.' },
    closing: { title: 'Honest answers, easy to reach', text: 'A Why Egghead page answers nine questions a client should ask any agency and compares the quick route with the strategic one. Orange carries the agency’s voice, English, Indonesian and Chinese are one tap away, and WhatsApp stays on every page.' }
  },
  {
    title: 'Solusi Environment Asia', category: 'Energy Sustainability', year: '2026', layout: 'pins',
    image: 'proj-1.jpg', alt: 'Solusi Environment Asia website showing wind turbines, shown on a laptop on moss',
    tint: '#DCE8D8', base: '#D3CDC0', focus: '74%',
    headline: 'Solusi Environment Asia: clean energy, clearly explained.',
    intro: 'Solusi Environment Asia works in clean energy infrastructure. Its website brings the business, its ESG commitments and its investor information together in one place.',
    services: ['Art direction', 'Web design', 'Corporate website'],
    challenge: 'The site speaks to several audiences at once. Investors look for reports and governance, partners look for the business, and everyone needs to understand what the company stands for.',
    solution: { title: 'Nature leads, structure follows', text: 'A wide landscape with wind turbines sets the tone and carries one headline: Technology That Powers Nature Forward. Above it, a plain menu separates Our Business, ESG, Governance, Investors and Publications.' },
    closing: { title: 'Made for more than one reader', text: 'Investors get the live SOFA share price and six years of annual and sustainability reports on the homepage. A full site map, a language switch and a restrained green keep everything easy to find.' }
  },
  {
    title: 'Smart Reader', category: 'Company Profile', year: '2026', layout: 'pins',
    image: 'proj-2.jpg', alt: 'Smart Reader company profile website shown on a laptop',
    tint: '#FFE0C7', base: '#862403', focus: '61%',
    headline: 'Smart Reader: a first page for young readers.',
    intro: 'Smart Reader is a literacy programme for children aged 3 to 13. Its company profile introduces the programme, the branches and the franchise, and invites parents to schedule a class.',
    services: ['Art direction', 'Web design'],
    challenge: 'Parents decide, but the page is about their children. It needed the energy of a classroom while still answering practical questions such as age range, method and how to start.',
    solution: { title: 'Playful on top, practical below', text: 'Two children hold up the Smart Reader logo against bright orange, with four cards beneath: age range, free literacy assessment, learning journey and environment. A parent-worry checklist and five characters (Read, Understand, Think, Speak, Create) explain the method.' },
    closing: { title: 'Trust, then a free trial', text: 'Parent reviews, class photos and articles build confidence, and the flagship centre in BSD is one tap away on a map. Book a Free Trial sits on the first screen and again at the end, in the brand’s orange.' }
  },
  {
    title: 'Jade Invitation', category: 'Service Invitation', year: '2026', layout: 'pins',
    image: 'proj-3.jpg', alt: 'Jade Invitation wedding invitation website shown on a laptop',
    tint: '#EBDDCF', base: '#EBD8C4', focus: '48%',
    headline: 'Jade Invitation: wedding invitations with a sense of occasion.',
    intro: 'Jade Invitation is a service for digital wedding and event invitations. Its website shows couples what they can create, from RSVP to guestbook, before they get started.',
    services: ['Art direction', 'UI and UX design', 'Web design'],
    challenge: 'Couples choose an invitation with their eyes first. The site had to feel as considered as the day itself, while keeping the path to getting started short.',
    solution: { title: 'Set the scene, then explain', text: 'The page opens on a dim, flower-lined stage with a couple framed in the centre. A six-card grid then covers customization, premium templates, digital RSVP, online gift, Google Maps and WhatsApp sharing.' },
    closing: { title: 'Inspiration and one clear button', text: 'A gallery of real couples shows what guests will see, in thin serif capitals on ivory and deep green. A single Get Started button holds the corner and returns at the end as Create Invitation.' }
  },
  {
    title: 'SHK', category: 'Company Profile', year: '2026', layout: 'pins',
    image: 'proj-4.jpg', alt: 'SHK company profile website, The Smart Happy Method section over a classroom',
    tint: '#D5EFE0', base: '#978A7C', focus: '50%',
    headline: 'SHK: a learning centre as playful as its students.',
    intro: 'Smart Happy Kids is a one-stop learning centre for children aged 3 to 15. Its website shows parents the programs, the classrooms and the happy faces in a few short, friendly steps.',
    services: ['Art direction', 'Web design'],
    challenge: 'A centre with fourteen programs can feel confusing. Parents want to know what their child will actually do in class, and they want to know it quickly.',
    solution: { title: 'Colour-coded programs', text: 'Real children open the page with four bright badges: 20+ years, caring teachers, happy students and a child-friendly space. Programs follow as colour bars, from Sakamoto Math and Smart Reader to Digikidz, Robotkidz and Sempoa SIP.' },
    closing: { title: 'Parents speak first', text: 'Colourful speech bubbles carry real parent testimonials, followed by stories, tips and a simple FAQ. Rounded type and sky blue, pink, green and orange keep the page cheerful on every screen.' }
  },
  {
    title: 'ONNA', category: 'Company Profile', year: '2026', layout: 'pins',
    image: 'proj-5.jpg', alt: 'ONNA company profile website with a hero about interior and exterior blinds',
    tint: '#EADFD3', base: '#937C69', focus: '50%',
    headline: 'ONNA: blinds shown in their best light.',
    intro: 'ONNA offers interior and exterior blinds. Its company profile website presents them the way customers will see them, in finished rooms.',
    services: ['Art direction', 'Web design'],
    challenge: 'Blinds are easy to overlook in a photo. The website had to make the product, and the light it shapes, the main subject of the page.',
    solution: { title: 'Light as the main character', text: 'The first screen shows a dining room with daylight filtered through floor-length curtains. The headline runs down the left in thin white capitals and leaves the window in view.' },
    closing: { title: 'See it first, then consult', text: 'A room simulator lets clients try coverings in a living room before they decide. Credentials, ISO certification and a 1M+ project count build trust, a map of Indonesia shows the network, and a gold 50 years mark adds heritage.' }
  },
  {
    title: 'Huggy Baby', category: 'Ecommerce', year: '2026', layout: 'pins',
    image: 'proj-6.jpg', alt: 'Huggy Baby online store shown on a laptop',
    tint: '#F3E9D2', base: '#010101', focus: '84%',
    headline: 'Huggy Baby: a gentle online store for parents.',
    intro: 'Huggy Baby sells practical everyday essentials for little ones. Its online store welcomes parents with a warm hero, quality promises and best-selling products.',
    services: ['UI and UX design', 'Web design'],
    challenge: 'Parents often shop with one hand free and little time. The store had to feel calm, explain what the brand offers and make the next step obvious.',
    solution: { title: 'A warm welcome, then proof', text: 'A soft brown hero, “Embracing Joyful Moments in Every Hug”, opens the store. Four promises follow (good quality, food grade, BPA free, stylish design), then popular products with clear prices in rupiah.' },
    closing: { title: 'Collections, reviews and every channel', text: 'Best Seller and New Arrival banners refresh the shop front, five-star testimonials add trust, and Tokopedia, Shopee and Instagram are one tap away. Search, account and cart stay in the top right.' }
  },
  {
    title: 'Tiketo', category: 'Service System', year: '2026', layout: 'pins',
    image: 'proj-7.jpg', alt: 'Tiketo event ticketing website with a violet hero, QR e-ticket and attendance report',
    tint: '#E2D6FD', base: '#5405F3', focus: '50%',
    headline: 'Tiketo: event tickets, from registration to check-in.',
    intro: 'Tiketo is a ticket management platform for events. It covers custom registration forms, QR e-tickets and fast check-in for large crowds.',
    services: ['UI and UX design', 'Web design'],
    challenge: 'Registration, tickets and attendance are often handled in separate tools. The website had to show that one system can carry an event from the first form to the last guest at the gate.',
    solution: { title: 'Show the product early', text: 'The site walks through the real flow: a registration form that issues a signed QR e-ticket, a phone camera that scans it at the gate and rejects duplicates, and a live attendance report that can be exported to Excel.' },
    closing: { title: 'Violet, mint and clear pricing', text: 'Violet and mint carry the brand from the first screen to the last. A cost estimator matches an event of 100 to 10,000+ guests to the right package, and interactive modules such as a lucky draw keep the crowd engaged.' }
  }
];
