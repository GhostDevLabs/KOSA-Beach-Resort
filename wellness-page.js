const wellnessMenuButton = document.querySelector('.wellness-page .menu-toggle');
const wellnessNav = document.querySelector('.wellness-page .nav');

wellnessMenuButton.addEventListener('click', () => {
  const isOpen = wellnessNav.classList.toggle('open');
  wellnessMenuButton.setAttribute('aria-expanded', String(isOpen));
});

wellnessNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    wellnessNav.classList.remove('open');
    wellnessMenuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-treatment-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.treatmentFilter;
    document.querySelectorAll('[data-treatment-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.wellness-treatment').forEach((treatment) => {
      treatment.hidden = filter !== 'all' && treatment.dataset.treatment !== filter;
    });
  });
});

document.querySelectorAll('[data-interest]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('#wellness-interests').value =
      `I’m interested in ${link.dataset.interest}.`;
  });
});

document.querySelector('#wellness-form').addEventListener('submit', (event) => {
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