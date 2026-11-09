const menuData = {
  breakfast:{title:'Breakfast',time:'7:00 AM — 11:00 AM',items:[
    ['KO-SA Breakfast','Two eggs, wheat toast with butter and house-made jam, with fresh coffee or tea.'],
    ['KO-SA Breakfast Deluxe','Eggs, toast and coffee or tea, with chicken sausage, tuna or veggie sausage.'],
    ['Vegetable omelette','Fresh vegetables folded into fluffy eggs.'],
    ['Ghanaian pancakes','Traditional pancakes served with honey or chocolate.'],
    ['Seasonal fruit bowl','Fresh seasonal fruits, simply served.'],
    ['Muesli with seasonal fruits','Rolled oats, nuts and dried fruits, topped with fresh seasonal fruits.']
  ]},
  starters:{title:'Starters & Appetizers',time:'FRESH FROM THE KITCHEN',items:[
    ['Fresh tomato soup with toast','House-made tomato soup served with toasted bread.'],
    ['Vegetable soup with toast','Fresh vegetable soup served with toasted bread.'],
    ['Spring rolls','Crispy spring rolls.'],
    ['Kelewele','Spicy fried plantain cubes — a Ghanaian favorite.'],
    ['Mixed garden salad','Fresh mixed greens with seasonal vegetables.'],
    ['Chicken wings','Fried or tossed in spicy green or red chili sauce.']
  ]},
  mains:{title:'Main Courses',time:'LOCAL & INTERNATIONAL',items:[
    ['Jollof rice with grilled chicken','Traditional West African jollof rice with grilled chicken.'],
    ['Red Red with chicken or fish','Ghanaian bean stew with fried plantains and your choice of chicken or fish.'],
    ['Yam with palava sauce','Boiled yam served with traditional palava sauce.'],
    ['Banku with red snapper','Banku with grilled red snapper and pepper sauce.'],
    ['Fufu and light soup','Traditional fufu with light soup and your choice of fish, chicken or beef.'],
    ['Fisherman’s soup','Rich seafood soup, served with toast, rice or rice balls.'],
    ['Seafood pasta','Pasta with fresh seafood.'],
    ['Whole red snapper — KO-SA style','Whole red snapper with sliced vegetables and a side of your choice.'],
    ['Seafood platter','Lobster, prawns, grouper and squid with two sides; serves up to three.']
  ]},
  sides:{title:'Sides',time:'MADE TO GO WITH',items:[],note:'A selection of sides accompanies several of the resort’s mains. Contact the kitchen for today’s options.'},
  children:{title:'Children’s Menu',time:'LITTLE APPETITES',items:[],note:'Please contact the resort for current children’s menu choices and availability.'},
  desserts:{title:'Desserts',time:'SOMETHING SWEET',items:[],note:'Please contact the resort for the current dessert selection.'},
  beverages:{title:'Beverages',time:'SIP & SLOW DOWN',items:[],note:'The resort offers a curated tea bar as part of its wellness experience. Contact the team for the current drinks menu.'},
  wines:{title:'Wine & Spirits',time:'ASK OUR TEAM',items:[],note:'Please contact the resort for the current wine and spirits list.'}
};
const dishGrid=document.querySelector('#dish-grid');
function showMenu(key){
  const data=menuData[key]||menuData.breakfast;
  document.querySelector('#menu-title').textContent=data.title;
  document.querySelector('#menu-time').textContent=data.time;
  document.querySelector('#menu-note').textContent=data.note||'A note from our kitchen: everything is prepared fresh from scratch upon ordering. Thank you for giving good food the time it deserves.';
  dishGrid.innerHTML=data.items.length?data.items.map(([name,desc])=>`<article class="dish"><h4>${name}</h4><p>${desc}</p></article>`).join(''):'<article class="dish dish-empty"><h4>Ask us what’s on today</h4><p>Our team can share the current selection and help with dietary questions.</p></article>';
  document.querySelectorAll('.menu-tab').forEach(btn=>{const selected=btn.dataset.menu===key;btn.classList.toggle('active',selected);btn.setAttribute('aria-selected',String(selected));});
}
showMenu('breakfast');
document.querySelectorAll('.menu-tab').forEach(button=>button.addEventListener('click',()=>showMenu(button.dataset.menu)));

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  const type=button.dataset.room;
  document.querySelectorAll('.filter').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});
  document.querySelectorAll('.room-card').forEach(card=>{card.hidden=type!=='all'&&card.dataset.type!==type;});
}));
document.querySelectorAll('.exp-filter').forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.exp;
  document.querySelectorAll('.exp-filter').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});
  document.querySelectorAll('.experience-card').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;});
}));

const menuButton=document.querySelector('.menu-toggle');
menuButton.addEventListener('click',()=>{const open=document.querySelector('.nav').classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));

const availability=document.createElement('section');
availability.className='availability-bar';
availability.setAttribute('aria-label','Check availability');
availability.innerHTML='<div class="availability-copy"><small>MAKE A LITTLE SPACE FOR YOURSELF</small><b>Your days by the sea start here.</b></div><form id="availability-form"><label>CHECK IN<input id="arrival-date" type="date" required></label><label>CHECK OUT<input id="departure-date" type="date" required></label><label>GUESTS<select aria-label="Guests"><option>1 guest</option><option selected>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label><button type="submit">Check availability <span>↗</span></button></form>';
document.querySelector('.hero').after(availability);

const lightbox=document.querySelector('#lightbox');
document.querySelectorAll('.gallery-item').forEach(button=>button.addEventListener('click',()=>{
  lightbox.querySelector('img').src=button.dataset.image;
  lightbox.querySelector('img').alt=button.querySelector('img').alt;
  lightbox.showModal();
}));
document.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});

const today=new Date();
const localIsoDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelector('.hero-note b').textContent='BEACH ROAD NO.1';
document.querySelector('.topline span:nth-child(2)').textContent='INDEPENDENT SITE CONCEPT · PUBLIC DETAILS';
document.title='KO-SA Beach Resort — Independent site concept';
document.querySelectorAll('input[type="date"]').forEach(input=>{input.min=localIsoDate;input.value=localIsoDate;});
const arrive=document.querySelector('#arrival-date'),leave=document.querySelector('#departure-date');
const nextCheckout=new Date(`${localIsoDate}T12:00:00`);nextCheckout.setDate(nextCheckout.getDate()+1);
const nextCheckoutIso=new Date(nextCheckout.getTime()-nextCheckout.getTimezoneOffset()*60000).toISOString().slice(0,10);leave.min=nextCheckoutIso;leave.value=nextCheckoutIso;
arrive.addEventListener('change',()=>{const next=new Date(`${arrive.value}T12:00:00`);next.setDate(next.getDate()+1);const nextIso=new Date(next.getTime()-next.getTimezoneOffset()*60000).toISOString().slice(0,10);leave.min=nextIso;if(leave.value<=arrive.value)leave.value=nextIso;});
document.querySelector('#availability-form').addEventListener('submit',event=>{event.preventDefault();window.open('https://us2.cloudbeds.com/reservation/65CAqa','_blank','noopener');});

document.querySelector('#journey-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const message=[
    'Hello KO-SA, I would like help planning a journey in Ghana.',
    `Name: ${form.get('name')}`,
    `Email: ${form.get('email')}`,
    `How many days: ${form.get('days')}`,
    `What draws me to Ghana: ${form.get('interests') || 'I would like some suggestions.'}`,
  ].join('\n');
  window.open(`https://wa.me/233244375432?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
