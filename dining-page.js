const diningMenuData = [
  {
    name: 'Starters',
    count: 10,
    items: [
      { name: 'Bruschetta with Fresh Tomatoes', price: 30, note: '4 pieces' },
      { name: 'Spring Rolls', price: 75, note: '4 pieces' },
      { name: 'Kelewele', price: 50, note: 'Fried plantain with peanuts', tags: ['Vegetarian'] },
      { name: 'Fresh Tomato Soup with Toast', price: 55, tags: ['Vegetarian'] },
      { name: 'Vegetable Soup with Toast', price: 60, tags: ['Vegetarian'] },
      { name: 'Chicken Soup with Toast', price: 65 },
      { name: 'Chicken Kebab', price: 50, note: '1 skewer' },
      { name: 'Beef Kebab', price: 55, note: '1 skewer' },
      { name: 'Fish Kebab', price: 55, note: '1 skewer' },
      { name: 'Veggie Kebab', price: 50, note: '1 skewer', tags: ['Vegetarian'] },
    ],
  },
  {
    name: 'Salads',
    count: 3,
    items: [
      { name: 'Mixed Salad', price: 95, tags: ['Vegetarian'] },
      { name: 'Chicken Salad', price: 105 },
      { name: 'Shrimp Salad', price: 130, tags: ['Popular'] },
    ],
  },
  {
    name: 'Sides',
    count: 11,
    items: [
      { name: 'Jollof Rice', price: 50, tags: ['Popular', 'Vegetarian'] },
      { name: 'Fried Rice', price: 50, tags: ['Vegetarian'] },
      { name: 'Plain Rice', price: 50, tags: ['Vegetarian'] },
      { name: 'Fried Chicken Wings', price: 120, note: '6 pieces' },
      { name: 'Fried Chicken', price: 60, note: '2 pieces' },
      { name: 'Mashed Potatoes', price: 80, tags: ['Vegetarian'] },
      { name: 'Sautéed Potatoes', price: 80, tags: ['Vegetarian'] },
      { name: 'Hand-cut Fries', price: 60, tags: ['Vegetarian'] },
      { name: 'Fried Plantain', price: 65, tags: ['Vegetarian'] },
      { name: 'Coastal Coleslaw', price: 50, tags: ['Vegetarian'] },
      { name: 'Yam Fries', price: 50, tags: ['Vegetarian'] },
    ],
  },
  {
    name: 'Main Dishes',
    count: 10,
    note: 'Comes with a side of your choice.',
    items: [
      { name: "Fisherman's Soup with Red Fish", price: 140 },
      { name: 'Catch of the Day Fisherman’s Soup', price: 150, tags: ['Popular'] },
      { name: 'Fried Chicken Wings', price: 140, note: '6 pieces, with green or red chili' },
      { name: 'Chicken Indian Curry', price: 150 },
      { name: 'Chicken with Mushroom Sauce', price: 150 },
      { name: 'Stuffed Chicken Fillet', price: 180 },
      { name: 'Sliced Tenderloin Beef with Vegetables', price: 160 },
      { name: 'Beef Stew', price: 160 },
      { name: 'Steak Dinner', price: 160, note: '1 side' },
      { name: 'Beef in Coconut Sauce', price: 160 },
    ],
  },
  {
    name: 'Pasta',
    count: 5,
    items: [
      { name: 'Spaghetti with Tomato & Garlic Sauce', price: 75, tags: ['Vegetarian'] },
      { name: 'Vegetable Olive Oil Garlic Pasta', price: 85, tags: ['Vegetarian'] },
      { name: 'Spicy Delhi Beef Pasta', price: 100 },
      { name: 'Seafood Alfredo Pasta', price: 160, tags: ['Popular'] },
      { name: 'Grounded Meat Sauce Pasta', price: 110 },
    ],
  },
  {
    name: 'Burgers',
    count: 4,
    note: 'Beef, chicken & fish burgers.',
    items: [
      { name: 'Beef Burger', price: 110, tags: ['Popular'] },
      { name: 'Fish Burger', price: 120 },
      { name: 'Beef Burger with Egg', price: 130 },
      { name: 'Chicken Burger', price: 120 },
    ],
  },
  {
    name: 'Local Favourites',
    count: 16,
    items: [
      { name: 'Jollof Rice with Grilled Chicken', price: 140, tags: ['Popular'] },
      { name: 'Fried Rice with Grilled Chicken', price: 140 },
      { name: 'Fried Chicken with Jollof or Fried Rice', price: 140, note: '2 pieces' },
      { name: 'Toasted Vegetables with Grilled Chicken', price: 140, note: 'Seasonal vegetables' },
      { name: 'Red Red with Chicken or Fish', price: 150 },
      { name: 'Mushroom Stroganoff with Plain Rice', price: 125 },
      { name: 'Yam with Palava Sauce', price: 80, tags: ['Vegetarian'] },
      { name: 'Chicken Groundnut Soup', price: 140 },
      { name: 'Red Fish Groundnut Soup', price: 140 },
      { name: 'Banku with Red Fish & Pepper Sauce', price: 140 },
      { name: 'Banku with Chicken & Pepper Sauce', price: 130 },
      { name: 'Banku with Okro Stew', price: 130, note: 'Can be served with chicken, beef or fish', tags: ['Popular'] },
      { name: 'Fufu with Chicken Light Soup', price: 140 },
      { name: 'Fufu with Red Fish Light Soup', price: 140 },
      { name: 'Fufu with Light Soup', price: 140, tags: ['Vegetarian'] },
      { name: 'Fufu with Beef Light Soup', price: 140 },
    ],
  },
  {
    name: 'Kebab Plate',
    count: 4,
    note: 'Comes with a side of your choice.',
    items: [
      { name: 'Chicken Kebab', price: 140, note: '2 skewers' },
      { name: 'Beef Kebab', price: 130, note: '2 skewers' },
      { name: 'Veggie Kebab', price: 105, note: '2 skewers', tags: ['Vegetarian'] },
      { name: 'Seafood Kebab', price: 145, note: '2 skewers', tags: ['Popular'] },
    ],
  },
  {
    name: 'Seafood & Grill',
    count: 8,
    note: 'Comes with a side of your choice.',
    items: [
      { name: 'Grilled Squid', price: 170 },
      { name: 'Grilled/Fried Red Fish', price: 160 },
      { name: 'Grilled Lobster/Prawns', price: 280 },
      { name: 'Steamed Grouper in Coconut & Lemongrass', price: 170 },
      { name: 'Grilled Prawns', price: 280 },
      { name: 'Grouper Fillet Mushroom Sauce', price: 170 },
      { name: 'Grouper Fillet Garlic Butter', price: 170 },
      { name: 'Seafood Platter', price: 750, note: 'Serves up to 4 people. Prawns, lobster, calamari, fish fillet.', tags: ['Popular'] },
    ],
  },
  {
    name: 'Sandwiches',
    count: 4,
    items: [
      { name: 'Chicken Sandwich', price: 110 },
      { name: 'Tuna Sandwich', price: 110 },
      { name: 'Tomato, Mozzarella & Basil Sandwich', price: 115, tags: ['Vegetarian'] },
      { name: 'Club Sandwich', price: 120 },
    ],
  },
  {
    name: 'Children',
    count: 4,
    items: [
      { name: 'Chicken Basket with Fries', price: 80 },
      { name: 'Fish Basket with Fries', price: 100 },
      { name: 'Spaghetti with Beef Sauce', price: 70 },
      { name: 'Spaghetti with Meatballs', price: 75 },
    ],
  },
  {
    name: 'Dessert',
    count: 6,
    items: [
      { name: 'Ice Cream', price: 15 },
      { name: 'Ice Cream with Chocolate Sauce', price: 20 },
      { name: 'Banana Milkshake', price: 65 },
      { name: 'Seasonal Fruit Shake', price: 65 },
      { name: 'Crepe with Seasonal Fruits', price: 60 },
      { name: 'Crepe with Ice Cream', price: 60, tags: ['Popular'] },
    ],
  },
  {
    name: 'Signature Breakfasts',
    count: 2,
    note: 'Our most-loved ways to start the day.',
    items: [
      { name: 'KoSa Breakfast', note: 'Two eggs any style, wheat toast with butter and house-made jam, served with fresh coffee or tea.', tags: ['Popular'] },
      { name: 'KoSa Breakfast Deluxe', note: 'Two eggs, wheat toast, fresh coffee or tea, with chicken sausage, tuna or veggie sausage.', tags: ['Popular'] },
    ],
  },
  {
    name: 'Eggs & Omelettes',
    count: 4,
    note: 'Fresh eggs, any style, folded with what the garden gives us.',
    items: [
      { name: 'Cheese Omelette', note: 'Classic omelette with melted cheese.', tags: ['Popular', 'Vegetarian'] },
      { name: 'Vegetable Omelette', note: 'Fresh garden vegetables folded into fluffy eggs.', tags: ['Vegetarian'] },
      { name: 'Tuna Omelette', note: 'Fluffy omelette filled with tuna.' },
      { name: 'Omelette with Vegetable Sausage', note: 'Omelette served with veggie sausage.', tags: ['Vegetarian'] },
    ],
  },
  {
    name: 'Pancakes & Cereals',
    count: 5,
    note: 'Sweet, warm and unhurried.',
    items: [
      { name: 'Pancakes with Fresh Seasonal Fruits', note: 'Fluffy pancakes topped with fresh seasonal fruit, served with honey or chocolate.', tags: ['Popular', 'Vegetarian'] },
      { name: 'Pancakes', note: 'Traditional pancakes served with honey or chocolate.', tags: ['Vegetarian'] },
      { name: 'Granola', note: 'Rolled oats, nuts and dried fruit topped with fresh seasonal fruit and chilled milk.', tags: ['Vegetarian'] },
      { name: 'Warm Oatmeal', note: 'Served warm with fresh milk.', tags: ['Vegetarian'] },
      { name: 'Crispy Cornflakes', note: 'Served with fresh milk.', tags: ['Vegetarian'] },
    ],
  },
  {
    name: 'Sandwiches & Toast',
    count: 5,
    note: 'Light, fresh and made to order.',
    items: [
      { name: 'Tomato, Mozzarella & Basil Sandwich', note: 'Fresh tomato, mozzarella and basil.', tags: ['Vegetarian'] },
      { name: 'Chicken Sandwich', note: 'Fresh chicken sandwich.' },
      { name: 'Tuna Sandwich', note: 'Fresh tuna sandwich.' },
      { name: 'Fresh Egg Sandwich', note: 'Simple, fresh egg sandwich.', tags: ['Vegetarian'] },
      { name: 'Toasted Wheat Bread', note: 'With butter and house-made jam or honey.', tags: ['Vegetarian'] },
    ],
  },
  {
    name: 'Extras',
    count: 4,
    note: 'Add a little something.',
    items: [
      { name: 'Add Cheese', price: 20, note: 'A little extra melted cheese.', tags: ['Vegetarian'] },
      { name: 'Chicken Sausage' },
      { name: 'Veggie Sausage', tags: ['Vegetarian'] },
      { name: 'Tuna' },
    ],
  },
];

const diningMenuToggle = document.querySelector('.dining-page .menu-toggle');
const diningNav = document.querySelector('.dining-page .nav');

diningMenuToggle.addEventListener('click', () => {
  const isOpen = diningNav.classList.toggle('open');
  diningMenuToggle.setAttribute('aria-expanded', String(isOpen));
});

diningNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    diningNav.classList.remove('open');
    diningMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-gallery-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.galleryFilter;
    document.querySelectorAll('[data-gallery-filter]').forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-gallery-kind]').forEach((image) => {
      image.hidden = filter !== 'all' && image.dataset.galleryKind !== filter;
    });
  });
});

const diningMenuExpand = document.querySelector('.dining-menu-expand');
const diningMenuContainer = document.querySelector('.dining-menu-categories');
const diningMenuCategories = diningMenuData.map((category, index) => {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const name = document.createElement('span');
  const count = document.createElement('span');
  const content = document.createElement('div');
  const list = document.createElement('ul');

  name.textContent = category.name;
  count.textContent = category.count;
  summary.append(name, count);
  summary.setAttribute('aria-controls', `dining-menu-items-${index}`);

  content.className = 'dining-menu-category-content';
  if (category.note) {
    const note = document.createElement('p');
    note.className = 'dining-menu-category-note';
    note.textContent = category.note;
    content.append(note);
  }

  list.id = `dining-menu-items-${index}`;
  list.className = 'dining-menu-items';
  category.items.forEach((item) => {
    const row = document.createElement('li');
    const description = document.createElement('div');
    const itemName = document.createElement('h4');

    description.className = 'dining-menu-item-copy';
    itemName.textContent = item.name;
    description.append(itemName);

    if (item.note) {
      const itemNote = document.createElement('p');
      itemNote.textContent = item.note;
      description.append(itemNote);
    }

    if (item.tags?.length) {
      const tags = document.createElement('div');
      tags.className = 'dining-menu-item-tags';
      item.tags.forEach((tag) => {
        const badge = document.createElement('span');
        badge.className = `dining-menu-tag dining-menu-tag-${tag.toLowerCase()}`;
        badge.textContent = tag;
        tags.append(badge);
      });
      description.append(tags);
    }

    row.append(description);
    if (item.price !== undefined) {
      const price = document.createElement('span');
      price.className = 'dining-menu-item-price';
      price.textContent = `GHS ${item.price}`;
      row.append(price);
    }
    list.append(row);
  });

  content.append(list);
  details.append(summary, content);
  diningMenuContainer.append(details);
  return details;
});

diningMenuExpand.addEventListener('click', () => {
  const expand = diningMenuExpand.getAttribute('aria-expanded') !== 'true';
  diningMenuCategories.forEach((category) => {
    category.open = expand;
  });
  diningMenuExpand.setAttribute('aria-expanded', String(expand));
  diningMenuExpand.textContent = expand ? 'Collapse all' : 'Expand all';
});
