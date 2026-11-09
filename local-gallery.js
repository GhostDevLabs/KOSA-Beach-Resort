(() => {
  const IMAGE_EXT = /\.(avif|gif|jpe?g|png|webp)$/i;
  const section = document.querySelector('#gallery');
  if (!section) return;

  const categoryFor = (name, folder) => {
    const text = `${folder} ${name}`.toLowerCase();
    if (/room|bed|bath|cottage|accommodation|family|twin|double|palm/.test(text)) return 'Rooms';
    if (/food|dish|restaurant|bar|meal|kitchen|dining/.test(text)) return 'Dining';
    if (/massage|spa|yoga|wellness|tea/.test(text)) return 'Wellness';
    if (/beach|ocean|sea|coast|water|palm|garden|resort|view|aerial|evening/.test(text)) return 'Coast & resort';
    return 'Moments';
  };

  const listImages = async folder => {
    try {
      const response = await fetch(`${encodeURI(folder)}/`, { headers: { Accept: 'text/html' } });
      if (!response.ok) return [];
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return [...doc.querySelectorAll('a[href]')].map(link => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('?') || href.startsWith('/') || href.includes('../')) return null;
        const clean = decodeURIComponent(href.split(/[?#]/)[0]);
        if (!IMAGE_EXT.test(clean) || clean.includes('/')) return null;
        return { src: `${encodeURI(folder)}/${encodeURIComponent(clean)}`, name: clean.replace(IMAGE_EXT, '').replace(/[_-]+/g, ' ').trim(), category: categoryFor(clean, folder) };
      }).filter(Boolean);
    } catch { return []; }
  };

  const render = async () => {
    // Folder names are case-sensitive on many hosting platforms.
    const folders = ['gallery', 'Gallery2'];
    const images = (await Promise.all(folders.map(listImages))).flat();
    if (!images.length) return; // Keep the existing gallery if the server does not expose folder listings.

    const oldButtons = [...section.querySelectorAll('button[aria-label^="Open"]')];
    if (oldButtons.length) {
      let common = oldButtons[0].parentElement;
      while (common && !oldButtons.every(button => common.contains(button))) common = common.parentElement;
      if (common && common !== section && common !== document.body) common.hidden = true;
    }

    const title = document.createElement('div');
    title.className = 'local-gallery-controls';
    const filterLabel = document.createElement('span');
    filterLabel.className = 'local-gallery-count';
    filterLabel.textContent = `${images.length} photographs`;
    const filters = document.createElement('div');
    filters.className = 'local-gallery-filters';
    title.append(filterLabel, filters);

    const grid = document.createElement('div');
    grid.className = 'local-gallery-grid';
    grid.setAttribute('aria-live', 'polite');
    const categories = ['All', ...new Set(images.map(image => image.category))];
    let active = 'All';
    const draw = () => {
      filters.replaceChildren();
      categories.forEach(category => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `local-gallery-filter${active === category ? ' is-active' : ''}`;
        button.textContent = category;
        button.setAttribute('aria-pressed', String(active === category));
        button.addEventListener('click', () => { active = category; draw(); });
        filters.append(button);
      });
      const shown = active === 'All' ? images : images.filter(image => image.category === active);
      grid.replaceChildren(...shown.map((image, index) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'local-gallery-card';
        card.setAttribute('aria-label', `View ${image.name}`);
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.name;
        img.loading = index > 2 ? 'lazy' : 'eager';
        img.decoding = 'async';
        const overlay = document.createElement('span');
        overlay.className = 'local-gallery-overlay';
        const meta = document.createElement('span');
        meta.className = 'local-gallery-meta';
        const caption = document.createElement('span');
        caption.className = 'local-gallery-caption';
        caption.textContent = image.name || 'Ko-Sa coast';
        const tag = document.createElement('span');
        tag.className = 'local-gallery-tag';
        tag.textContent = image.category;
        meta.append(caption, tag);
        overlay.append(meta);
        card.append(img, overlay);
        card.addEventListener('click', () => {
          const lightbox = document.createElement('dialog');
          lightbox.className = 'local-gallery-lightbox';
          const full = document.createElement('img');
          full.src = image.src;
          full.alt = image.name;
          const close = document.createElement('button');
          close.type = 'button'; close.className = 'local-gallery-close'; close.setAttribute('aria-label', 'Close image'); close.textContent = '×';
          close.addEventListener('click', () => lightbox.close());
          lightbox.append(full, close);
          lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
          lightbox.addEventListener('close', () => lightbox.remove());
          document.body.append(lightbox); lightbox.showModal();
        });
        return card;
      }));
    };
    draw();
    section.append(title, grid);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true });
  else render();
})();
