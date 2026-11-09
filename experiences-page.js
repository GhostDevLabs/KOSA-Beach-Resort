const checklistGroups = [
  {
    name: 'Before you book flights',
    items: [
      'Check your passport is valid for at least 6 months after the day you arrive, with a blank page for the entry stamp.',
      'Find out whether you need a visa for Ghana, and apply only through the official Ghana embassy, high commission or government e-visa portal for your country.',
      'Leave plenty of time: standard visa processing can take 10 to 15 working days or more.',
    ],
  },
  {
    name: 'Health',
    items: [
      'Get the yellow fever vaccination and keep the certificate with your passport. Proof is required to enter Ghana.',
      'Ask a doctor or travel clinic about malaria prevention and other vaccines, ideally at least 8 weeks before you fly.',
      'Pack prescription medicines in their original packaging, with a copy of the prescription.',
      'Buy travel insurance that covers medical treatment and emergency evacuation. Care is limited outside the larger towns.',
    ],
  },
  {
    name: 'Money',
    items: [
      'Ghana’s currency is the cedi (GHS).',
      'Declare any cash on the arrival form, and bring only what you need.',
      'KO-SA is cashless: pay by Mobile Money, card, Paystack link, bank transfer or QR code.',
      'Tell your bank you are travelling so your card is not blocked.',
    ],
  },
  {
    name: 'Getting here',
    items: [
      'Book your airport transfer with us before you fly, so a driver is waiting and you know who to look for.',
      'At Kotoka International Airport, accept help only from uniformed porters, and confirm your driver’s identity before you get in.',
      'Plan to arrive in daylight. Avoid driving outside the main towns after dark.',
    ],
  },
  {
    name: 'Staying safe',
    items: [
      'Keep your passport and valuables in the room safe, and carry a photocopy of your passport photo page.',
      'Ask us before you swim. Currents along the southern coast can be strong.',
      'Dress modestly in towns and at religious sites. Do not wear camouflage clothing, and do not photograph the airport or military sites.',
      'Illegal drugs, including cannabis, carry severe penalties.',
    ],
  },
  {
    name: 'Packing',
    items: [
      'Light, breathable clothes, a hat and sun protection.',
      'Insect repellent.',
      'A universal plug adapter and a power bank. Ghana uses 230 V.',
      'Comfortable shoes for castles, markets and sandy paths.',
      'White clothing, if your journey includes an ancestral river ceremony.',
    ],
  },
  {
    name: 'When you arrive at KO-SA',
    items: [
      'Check-in is from 2 pm and check-out is by 11 am.',
      'Bring photo ID: it is required at check-in for every guest over 18.',
      'Tell us about any dietary needs before you arrive.',
    ],
  },
];

const checklistStorageKey = 'kosa-experiences-first-trip-checklist';
const checklistGroupsElement = document.querySelector('#checklist-groups');
const checklistCompleteElement = document.querySelector('#checklist-complete');
const checklistProgressElement = document.querySelector('.checklist-progress-track > span');
const checklistStatusElement = document.querySelector('.checklist-status');
let checkedChecklistItems = new Set();

try {
  const savedChecklist = window.localStorage.getItem(checklistStorageKey);
  if (savedChecklist) {
    const parsedChecklist = JSON.parse(savedChecklist);
    if (Array.isArray(parsedChecklist) && parsedChecklist.every((item) => typeof item === 'string')) {
      checkedChecklistItems = new Set(parsedChecklist);
    } else {
      throw new TypeError('Saved checklist data is not a list of item IDs.');
    }
  }
} catch (error) {
  checklistStatusElement.textContent = 'Your browser could not load saved checklist progress.';
  console.error('Unable to load the KO-SA trip checklist from local storage.', error);
}

const checklistItems = checklistGroups.flatMap((group, groupIndex) =>
  group.items.map((text, itemIndex) => ({
    id: `${groupIndex}-${itemIndex}`,
    text,
    groupIndex,
  })),
);

checklistGroups.forEach((group, groupIndex) => {
  const groupElement = document.createElement('section');
  const heading = document.createElement('div');
  const title = document.createElement('h3');
  const count = document.createElement('span');

  groupElement.className = 'checklist-group';
  groupElement.dataset.checklistGroup = String(groupIndex);
  heading.className = 'checklist-group-heading';
  title.textContent = group.name;
  count.className = 'checklist-group-count';
  count.dataset.checklistGroupCount = String(groupIndex);
  heading.append(title, count);
  groupElement.append(heading);

  group.items.forEach((text, itemIndex) => {
    const id = `${groupIndex}-${itemIndex}`;
    const label = document.createElement('label');
    const input = document.createElement('input');
    const copy = document.createElement('span');

    label.className = 'checklist-item';
    input.type = 'checkbox';
    input.value = id;
    input.checked = checkedChecklistItems.has(id);
    copy.textContent = text;
    label.append(input, copy);
    groupElement.append(label);
  });

  checklistGroupsElement.append(groupElement);
});

function updateChecklistProgress() {
  checklistCompleteElement.textContent = String(checkedChecklistItems.size);
  checklistProgressElement.style.width = `${(checkedChecklistItems.size / checklistItems.length) * 100}%`;

  checklistGroups.forEach((group, groupIndex) => {
    const checkedInGroup = checklistItems.filter(
      (item) => item.groupIndex === groupIndex && checkedChecklistItems.has(item.id),
    ).length;
    const count = document.querySelector(`[data-checklist-group-count="${groupIndex}"]`);
    count.textContent = `${checkedInGroup}/${group.items.length}`;
  });
}

function saveChecklistProgress() {
  try {
    window.localStorage.setItem(checklistStorageKey, JSON.stringify([...checkedChecklistItems]));
    checklistStatusElement.textContent = 'Your checklist progress is saved on this device.';
  } catch (error) {
    checklistStatusElement.textContent = 'Your browser could not save checklist progress.';
    console.error('Unable to save the KO-SA trip checklist to local storage.', error);
  }
}

checklistGroupsElement.addEventListener('change', (event) => {
  if (!(event.target instanceof HTMLInputElement) || event.target.type !== 'checkbox') {
    return;
  }

  if (event.target.checked) {
    checkedChecklistItems.add(event.target.value);
  } else {
    checkedChecklistItems.delete(event.target.value);
  }

  updateChecklistProgress();
  saveChecklistProgress();
});

document.querySelector('.checklist-reset').addEventListener('click', () => {
  checkedChecklistItems.clear();
  checklistGroupsElement.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.checked = false;
  });
  updateChecklistProgress();
  saveChecklistProgress();
});

updateChecklistProgress();

const stayPackages = [
  {
    name: 'Weekend Getaway',
    category: 'Leisure',
    duration: '2 nights · Friday–Sunday',
    tagline: 'Everything Accra is not. For two days.',
    image: 'kosa_media/packages/2e73bfdd-Tropical-Hammock-Retreat-by-the-Sea.jpg',
    imageAlt: 'A guest resting in a hammock beneath palm trees beside the beach.',
    features: [
      '2 nights in a Garden View Double or Twin (upgradeable to Sea View)',
      'Daily breakfast at KO-SA Breeze restaurant',
      'Complimentary welcome massage on arrival',
      'Choose an activity: canoe ride, bead making, painting or horseback riding',
      'Beach access with a complimentary sunbed all weekend',
      'Sunset drink voucher for Friday or Saturday evening at KO-SA Breeze bar',
    ],
    price: 'GHS 2,200',
    previousPrice: 'GHS 2,240',
    approximateUsd: '≈ US$190',
    rateNote: 'Solo: GHS 1,900 · Couple: GHS 2,200 per person',
  },
  {
    name: 'The KO-SA Reset',
    category: 'Wellness',
    duration: '5 nights minimum',
    tagline: 'Five days of ocean air, healing rituals and stillness.',
    image: 'kosa_media/packages/66d470d6-Sunlit-Tropical-Resort-Yoga-Class.jpg',
    imageAlt: 'Guests gathering for a gentle yoga session beneath the palms.',
    features: [
      '5 nights in a Garden View Double (upgradeable to Sea View)',
      'Daily breakfast at KO-SA Breeze restaurant',
      'Complimentary welcome massage on arrival',
      'KO-SA Health Spa: Holistic Massage (60 min)',
      'O2 Wellness: Herbal Detox Steam Ritual and Glow Polish Facial Ritual',
    ],
    price: 'GHS 5,800',
    previousPrice: 'GHS 6,496',
    approximateUsd: '≈ US$495',
    rateNote: 'Solo: GHS 5,000 · Couple: GHS 5,800 per person',
  },
  {
    name: 'The KO-SA Romance',
    category: 'Romance',
    duration: '2–3 nights',
    tagline: 'Where the Atlantic meets your love story.',
    image: 'kosa_media/packages/kosa-romance.jpg',
    imageAlt: 'A couple sharing a candlelit dinner by the sea.',
    features: [
      '2 nights in a Deluxe or Luxury Double (Sea View)',
      'Daily breakfast in bed or a private beach breakfast',
      'Complimentary welcome massage for both guests',
      'Room decorated on arrival with rose petals, candles and a welcome card',
      'Welcome champagne or sparkling wine on arrival',
      'KO-SA Health Spa: Couples Massage (60 min)',
    ],
    price: 'GHS 5,500',
    previousPrice: 'GHS 6,098',
    approximateUsd: '≈ US$470',
    rateNote: 'Per couple: GHS 5,500 for 2 nights · GHS 7,000 for 3 nights',
  },
  {
    name: 'The Proposal Experience',
    category: 'Romance',
    duration: '1–2 nights',
    tagline: 'The Atlantic as your backdrop. She will say yes.',
    image: 'kosa_media/packages/proposal-experience.jpg',
    imageAlt: 'A romantic proposal beneath a flower arch at sunset.',
    features: [
      '1 night in a Luxury or Deluxe Double (Sea View)',
      'Complimentary welcome massage for both guests',
      'Private decorated beach setup: floral arch or table, candles and rose petals',
      'KO-SA staff on standby for the proposal moment',
      'Two bottles of chilled sparkling wine',
      'Fresh tropical fruit platter',
    ],
    price: 'GHS 3,200',
    previousPrice: 'GHS 3,325',
    approximateUsd: '≈ US$275',
    rateNote: '1 night: GHS 3,200 · Extended 2 nights: GHS 5,000',
  },
  {
    name: 'Birthday Celebration',
    category: 'Celebration',
    duration: '2–3 nights',
    tagline: 'Because you deserve a birthday with the ocean.',
    image: 'kosa_media/packages/birthday-celebration.jpg',
    imageAlt: 'Friends celebrating a birthday around a decorated table outdoors.',
    features: [
      '2 nights in a Garden or Sea View room (birthday guest’s choice)',
      'Daily breakfast at KO-SA Breeze restaurant',
      'Complimentary welcome massage on arrival',
      'Personalised birthday cake from the KO-SA kitchen',
      'Room decorated on arrival with balloons, petals and a birthday banner',
      'Welcome cocktail or mocktail round for a group of up to 8 guests',
    ],
    price: 'GHS 4,500',
    previousPrice: 'GHS 4,760',
    approximateUsd: '≈ US$385',
    rateNote: 'Extra group rooms: GHS 825 per room, per night',
  },
  {
    name: 'Heritage and Soul Retreat',
    category: 'Culture',
    duration: '4 nights',
    tagline: 'Come home to yourself. Ghana has always been waiting.',
    image: 'kosa_media/packages/heritage-soul-retreat.jpg',
    imageAlt: 'A traditional music group performing on the beach.',
    features: [
      '4 nights in a Luxury Double or Twin (Sea View)',
      'Daily breakfast at KO-SA Breeze restaurant',
      'Complimentary welcome massage on arrival',
      'Welcome Ghanaian set dinner: Jollof Rice, Red Red or Groundnut Soup',
      'Cape Coast Castle and Elmina Castle guided tours',
      'Kakum National Park tour',
    ],
    price: 'GHS 8,500',
    previousPrice: 'GHS 9,750',
    approximateUsd: '≈ US$730',
    rateNote: 'Solo: GHS 7,200 · Couple: GHS 8,500 per person',
  },
  {
    name: 'The KO-SA Day Pass',
    category: 'Day visit',
    duration: 'Day visit · 10 am–6 pm',
    tagline: 'No room needed. Just a great day by the sea.',
    image: 'kosa_media/packages/2e73bfdd-Tropical-Hammock-Retreat-by-the-Sea.jpg',
    imageAlt: 'A hammock retreat beside the beach at KO-SA.',
    features: [
      'Tier A (GHS 320): beach access and sunbed for the full day',
      'Tier A: set lunch at KO-SA Breeze, 2 courses from Local Favourites',
      'Tier A: welcome fresh juice on arrival',
      'Tier B: everything in Tier A, plus one activity of your choice',
      'Choose bead making, painting or horseback riding for Tier B',
      'Tier C (GHS 550): everything in Tier B, plus one additional inclusion; ask the team for details',
    ],
    price: 'From GHS 320',
    approximateUsd: '≈ US$27',
    rateNote: 'Tier A: GHS 320 · Tier C: GHS 550 (full wellness day)',
  },
  {
    name: 'The Slow Beach Escape',
    category: 'Eco',
    duration: '2–3 nights',
    tagline: 'No agenda. Just ocean, good food and time to breathe.',
    image: 'kosa_media/packages/2e73bfdd-Tropical-Hammock-Retreat-by-the-Sea.jpg',
    imageAlt: 'A guest relaxing in a tropical hammock beside the sea.',
    features: [
      '2 nights minimum in a Sea View Premium Room (Luxury Double)',
      'Daily breakfast at KO-SA Breeze restaurant',
      'Complimentary welcome massage on arrival',
      'KO-SA Health Spa: Swedish Massage (60 min)',
      'Guided canoe ride with local Ampenyi fishermen',
      'KO-SA garden walk and grounds tour',
    ],
    price: 'GHS 3,800',
    previousPrice: 'GHS 4,580',
    approximateUsd: '≈ US$325',
    rateNote: 'Solo: GHS 2,100 · Couple: GHS 2,100 per person',
  },
];

const stayPackageGrid = document.querySelector('#stay-package-grid');

stayPackages.forEach((stay, index) => {
  const article = document.createElement('article');
  const image = document.createElement('img');
  const copy = document.createElement('div');
  const meta = document.createElement('span');
  const heading = document.createElement('h3');
  const tagline = document.createElement('p');
  const features = document.createElement('ul');
  const price = document.createElement('div');
  const amount = document.createElement('strong');
  const approximate = document.createElement('span');
  const rateNote = document.createElement('p');
  const enquire = document.createElement('a');

  article.className = 'stay-package-card';
  image.src = stay.image;
  image.alt = stay.imageAlt;
  image.width = 1448;
  image.height = 1086;
  image.loading = 'lazy';
  copy.className = 'stay-package-copy';
  meta.className = 'stay-package-meta';
  meta.textContent = `${stay.category} · ${stay.duration}`;
  heading.textContent = stay.name;
  tagline.className = 'stay-package-tagline';
  tagline.textContent = stay.tagline;
  features.className = 'stay-package-features';
  stay.features.forEach((feature) => {
    const item = document.createElement('li');
    item.textContent = feature;
    features.append(item);
  });
  price.className = 'stay-package-price';
  amount.textContent = stay.price;
  if (stay.previousPrice) {
    const previous = document.createElement('del');
    previous.textContent = stay.previousPrice;
    price.append(amount, previous);
  } else {
    price.append(amount);
  }
  approximate.textContent = stay.approximateUsd;
  price.append(approximate);
  rateNote.className = 'stay-package-pricing-note';
  rateNote.textContent = stay.rateNote;
  enquire.className = 'stay-package-enquire';
  enquire.href = `https://wa.me/233244375432?text=${encodeURIComponent(`Hello KO-SA, I’d like to enquire about the ${stay.name}. Please share availability and full inclusions.`)}`;
  enquire.target = '_blank';
  enquire.rel = 'noopener';
  enquire.innerHTML = '<span>Enquire about this stay</span><span aria-hidden="true">↗</span>';
  enquire.setAttribute('aria-label', `Enquire about ${stay.name}`);
  copy.append(meta, heading, tagline, features, price, rateNote, enquire);
  article.append(image, copy);
  article.dataset.packageIndex = String(index);
  stayPackageGrid.append(article);
});

const localTours = [
  { name: 'Castle tours', details: 'Cape Coast & Elmina', price: 1000, usd: 86 },
  { name: 'Kakum tour', details: 'Kakum National Park', price: 800, usd: 69 },
  { name: 'Market tour with cooking class', details: 'Shop locally, then cook together', price: 800, usd: 69 },
  { name: 'Drumming & dancing workshop', details: 'Traditional music and movement', price: 750, usd: 64 },
  { name: 'Batik making', details: 'Elmina', price: 750, usd: 64 },
  { name: 'Market tour without cooking class', details: 'A guided local market visit', price: 750, usd: 64 },
  { name: 'City tour & street-food tasting', details: 'A local introduction to the city', price: 750, usd: 64 },
  {
    name: 'Cooking class',
    details: 'Fish or chicken; Red Red, palava sauce with yam or rice, groundnut soup with fufu or rice balls, or Jollof Rice',
    price: 625,
    usd: 54,
  },
  { name: 'Guided canoe ride', details: 'With local Ampenyi fishermen', price: 600, usd: 51 },
  { name: 'Bead making class', details: 'Traditional techniques', price: 250, usd: 21 },
  { name: 'Horseback riding', details: 'A ride along the coast', price: 250, usd: 21 },
  { name: 'Painting class', details: 'A guided creative session', price: 250, usd: 21 },
];

const tourList = document.querySelector('#tour-list');
localTours.forEach((tour) => {
  const row = document.createElement('tr');
  const name = document.createElement('td');
  const details = document.createElement('td');
  const price = document.createElement('td');
  const usd = document.createElement('td');
  const action = document.createElement('td');
  const link = document.createElement('a');

  name.textContent = tour.name;
  details.textContent = tour.details;
  price.textContent = `GHS ${tour.price}`;
  usd.textContent = `≈ US$${tour.usd}`;
  link.className = 'tour-book-link';
  link.href = `https://wa.me/233244375432?text=${encodeURIComponent(`Hello KO-SA, I’d like to book this experience: ${tour.name}.`)}`;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Book this experience ↗';
  action.append(link);
  row.append(name, details, price, usd, action);
  tourList.append(row);
});

document.querySelector('#journey-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = [
    'Hello KO-SA, I would like help planning a journey in Ghana.',
    `Name: ${formData.get('name')}`,
    `Email: ${formData.get('email')}`,
    `How many days: ${formData.get('days')}`,
    `What draws me to Ghana: ${formData.get('interests') || 'I would like some suggestions.'}`,
  ].join('\n');

  window.open(`https://wa.me/233244375432?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

const experiencesMenuToggle = document.querySelector('.experiences-page .menu-toggle');
const experiencesNav = document.querySelector('.experiences-page .nav');

experiencesMenuToggle.addEventListener('click', () => {
  const isOpen = experiencesNav.classList.toggle('open');
  experiencesMenuToggle.setAttribute('aria-expanded', String(isOpen));
});

experiencesNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    experiencesNav.classList.remove('open');
    experiencesMenuToggle.setAttribute('aria-expanded', 'false');
  });
});
