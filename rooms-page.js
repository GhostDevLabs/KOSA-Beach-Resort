const roomTypes = [
  {
    id: "luxury-sea",
    category: "sea",
    view: "Sea View",
    name: "Luxury Double Room with Sea View",
    tagline: "Our finest, with the ocean at the foot of the bed",
    guests: "Up to 2 guests",
    bed: "Double bed",
    price: "1,104",
    usd: "95",
    priceLabel: "Tonight from",
    availability: "Only 1 left tonight",
    image: "kosa_media/rooms/01_c54c.jpg",
    alt: "A double bed with patterned linens in a softly lit guest room.",
    description:
      "Our finest room, with the ocean at the foot of the bed. Settle into a generous double room and wake to the coast.",
  },
  {
    id: "deluxe-sea",
    category: "sea",
    view: "Sea View",
    name: "Deluxe Double Room with Sea View",
    tagline: "Wake to the ocean, sleep to the surf",
    guests: "Up to 2 guests",
    bed: "Double bed",
    price: "1,304",
    usd: "110",
    priceLabel: "Tonight from",
    availability: "Only 2 left tonight",
    image: "kosa_media/rooms/00-cover.jpg",
    alt: "A neatly made double bed in a guest room with timber ceiling beams.",
    description:
      "A quiet place to wake to the ocean and fall asleep to the surf, with a comfortable double bed and space to unwind.",
  },
  {
    id: "twin-sea",
    category: "sea",
    view: "Sea View",
    name: "Deluxe Twin Room with Sea View",
    tagline: "Two beds, one endless horizon",
    guests: "Up to 2 guests",
    bed: "Twin beds",
    price: "1,275",
    usd: "110",
    priceLabel: "From",
    availability: "Full tonight",
    image: "kosa_media/rooms/01.jpg",
    alt: "Two single beds set beneath tall curtained windows.",
    description:
      "Two separate beds and an endless horizon make this an easy room to share with someone you love travelling with.",
  },
  {
    id: "family-garden",
    category: "garden",
    view: "Garden View",
    name: "Family Room with Private Bathroom",
    tagline: "Room to breathe, together",
    guests: "Up to 4 guests",
    bed: "Multiple beds",
    price: "1,404",
    usd: "120",
    priceLabel: "Tonight from",
    availability: "Only 3 left tonight",
    image: "kosa_media/rooms/01_bc3d.jpg",
    alt: "Several beds arranged in a spacious room for a family stay.",
    description:
      "A spacious, garden-view room for families to settle in together, with multiple beds and a private bathroom.",
  },
  {
    id: "triple-garden",
    category: "garden",
    view: "Garden View",
    name: "Triple Room with Private Bathroom",
    tagline: "Made for small groups and good company",
    guests: "Up to 3 guests",
    bed: "Three beds",
    price: "1,425",
    usd: "120",
    priceLabel: "From",
    availability: "Full tonight",
    image: "kosa_media/rooms/01_7182.jpg",
    alt: "A patterned double bed and an extra single bed in a guest room.",
    description:
      "A garden-facing room with three beds and a private bathroom, made for small groups and good company.",
  },
  {
    id: "double-garden",
    category: "garden",
    view: "Garden View",
    name: "Double Room with Garden View",
    tagline: "Garden-facing calm for those who came to be still",
    guests: "Up to 2 guests",
    bed: "Double bed",
    price: "825",
    usd: "71",
    priceLabel: "From",
    availability: "Full tonight",
    image: "kosa_media/rooms/01-double-room-with-garden-view-00001.jpg",
    alt: "A double bed in a simple room with a window and garden light.",
    description:
      "A peaceful garden outlook and a comfortable double bed create a simple place to be still.",
  },
  {
    id: "twin-garden",
    category: "garden",
    view: "Garden View",
    name: "Twin Room with Garden View",
    tagline: "Quiet mornings among the palms",
    guests: "Up to 2 guests",
    bed: "Twin beds",
    price: "804",
    usd: "69",
    priceLabel: "Tonight from",
    availability: "Only 1 left tonight",
    image: "kosa_media/rooms/01-twin-room-with-garden-view-00001.jpg",
    alt: "Two twin beds in a bright room with a garden-facing window.",
    description:
      "Two beds and a garden-facing window make for quiet mornings among the palms.",
  },
  {
    id: "palm-double",
    category: "palm",
    view: "Palm Side",
    name: "Traveling Palm Double Garden Room",
    tagline: "Light on the wallet, easy on the soul",
    guests: "Up to 2 guests",
    bed: "Double bed · shared bathroom",
    price: "404",
    usd: "35",
    priceLabel: "Tonight from",
    availability: "Only 1 left tonight",
    image: "kosa_media/rooms/v2-01_5dc8.jpg",
    alt: "A canopied bed and timber furniture in a relaxed guest room.",
    description:
      "A simple Traveling Palm double room with a shared bathroom. Light on the wallet, easy on the soul.",
  },
  {
    id: "palm-twin",
    category: "palm",
    view: "Palm Side",
    name: "Traveling Palm Twin Garden Room",
    tagline: "Good company, by the sea",
    guests: "Up to 2 guests",
    bed: "Twin beds · shared bathroom",
    price: "404",
    usd: "35",
    priceLabel: "Tonight from",
    availability: "Check live availability",
    image: "kosa_media/rooms/v2-01.jpg",
    alt: "A four-poster bed with a light mosquito net in a wooden room.",
    description:
      "A relaxed twin room with a shared bathroom, made for good company and easy days by the sea.",
  },
];

const roomsGrid = document.querySelector("#rooms-grid");
const roomSearch = document.querySelector("#room-search");
const roomVisibleCount = document.querySelector("#room-visible-count");
const roomFilterButtons = [...document.querySelectorAll("[data-room-filter]")];
const roomDialog = document.querySelector(".room-details-dialog");
let activeRoomFilter = "all";

function renderRoomCard(room) {
  const isFull = room.availability.toLowerCase().startsWith("full");
  return `
    <article class="room-list-card" data-room-card="${room.id}">
      <div class="room-card-image">
        <img src="${room.image}" alt="${room.alt}" loading="lazy" />
        <span class="room-view-label">${room.view}</span>
        <span class="room-availability${isFull ? " is-full" : ""}">${room.availability}</span>
      </div>
      <div class="room-list-card-content">
        <h3>${room.name}</h3>
        <p class="room-tagline">${room.tagline}</p>
        <div class="room-facts">
          <span>${room.guests}</span>
          <span>${room.bed}</span>
        </div>
        <div class="room-price-row">
          <div>
            <span class="room-price-label">${room.priceLabel}</span>
            <strong class="room-price">GHS ${room.price}</strong>
          </div>
          <span class="room-usd">≈ US$${room.usd} a night</span>
        </div>
        <div class="room-card-actions">
          <a href="https://us2.cloudbeds.com/reservation/65CAqa" target="_blank" rel="noopener">Book Now <span>↗</span></a>
          <button type="button" data-view-room="${room.id}">View details</button>
        </div>
      </div>
    </article>
  `;
}

function updateRoomResults() {
  const query = roomSearch.value.trim().toLowerCase();
  const matches = roomTypes.filter((room) => {
    const matchesFilter =
      activeRoomFilter === "all" || room.category === activeRoomFilter;
    const searchable = [
      room.name,
      room.tagline,
      room.view,
      room.guests,
      room.bed,
    ]
      .join(" ")
      .toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  roomVisibleCount.textContent = String(matches.length);
  roomsGrid.innerHTML = matches.length
    ? matches.map(renderRoomCard).join("")
    : '<p class="rooms-empty">No rooms match that search. Try another room name, bed type, or view.</p>';
}

roomFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeRoomFilter = button.dataset.roomFilter;
    roomFilterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    updateRoomResults();
  });
});

roomSearch.addEventListener("input", updateRoomResults);

roomsGrid.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view-room]");
  if (!viewButton) return;

  const room = roomTypes.find((item) => item.id === viewButton.dataset.viewRoom);
  if (!room) return;

  roomDialog.querySelector(".room-dialog-image").src = room.image;
  roomDialog.querySelector(".room-dialog-image").alt = room.alt;
  roomDialog.querySelector(".room-dialog-view").textContent = room.view;
  roomDialog.querySelector("#room-dialog-title").textContent = room.name;
  roomDialog.querySelector(".room-dialog-description").textContent =
    room.description;
  roomDialog.querySelector(".room-dialog-specs").innerHTML = [
    room.guests,
    room.bed,
    `${room.priceLabel} GHS ${room.price} · ≈ US$${room.usd} a night`,
    room.availability,
  ]
    .map((spec) => `<span>${spec}</span>`)
    .join("");
  roomDialog.showModal();
});

roomDialog
  .querySelector(".room-dialog-close")
  .addEventListener("click", () => roomDialog.close());

roomDialog.addEventListener("click", (event) => {
  if (event.target === roomDialog) roomDialog.close();
});

const roomsMenuButton = document.querySelector(".rooms-page .menu-toggle");
const roomsNavigation = document.querySelector(".rooms-page .nav");

roomsMenuButton.addEventListener("click", () => {
  const isOpen = roomsNavigation.classList.toggle("open");
  roomsMenuButton.setAttribute("aria-expanded", String(isOpen));
  roomsMenuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

roomsNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    roomsNavigation.classList.remove("open");
    roomsMenuButton.setAttribute("aria-expanded", "false");
    roomsMenuButton.setAttribute("aria-label", "Open navigation");
  });
});

updateRoomResults();
