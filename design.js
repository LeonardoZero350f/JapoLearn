(() => {
  const storageKey = 'japolearn-design';
  const backgrounds = [
    { id: 'original', name: 'Fondo lluvioso', url: './images/Fondo%20lluvioso.png' },
    { id: 'cielo-estrellado', name: 'Cielo estrellado', url: './images/Cielo%20estrellado.png' },
    { id: 'noche', name: 'Noche', url: './images/Noche.png' },
    { id: 'contemplativo', name: 'Contemplativo', url: './images/contemplativo.png' },
    { id: 'dia-lluvioso', name: 'Día lluvioso', url: './images/Dia%20lluvioso.png' },
    { id: 'luna-1', name: 'Luna 1', url: './images/Luna%201.png' },
    { id: 'luna-2', name: 'Luna 2', url: './images/Luna%202.png' },
    { id: 'maravillosa', name: 'Maravillosa', url: './images/Maravillosa.png' }
  ];
  const root = document.documentElement;
  const colorFields = Array.from(document.querySelectorAll('.design-color-row'), row => ({
    color: row.querySelector('input[type="color"]'),
    opacity: row.querySelector('input[type="range"]'),
    percentage: row.querySelector('output')
  }));
  const gallery = document.getElementById('design-backgrounds');
  const status = document.getElementById('design-status');
  const upload = document.getElementById('design-upload');
  let settings = {};

  try {
    settings = JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    status.textContent = 'No se pudo recuperar el diseño guardado.';
  }

  function saveSettings() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
      status.textContent = '';
    } catch {
      status.textContent = 'El diseño se aplica, pero no se pudo guardar en este dispositivo.';
    }
  }

  function applyColor({ color, opacity, percentage }) {
    const name = color.dataset.themeColor;
    const savedColor = settings[name];
    const savedOpacity = settings[`${name}Opacity`];
    const hasColor = /^#[0-9a-f]{6}$/i.test(savedColor);
    const hasOpacity = Number.isInteger(savedOpacity) && savedOpacity >= 0 && savedOpacity <= 100;
    color.value = hasColor ? savedColor : color.defaultValue;
    opacity.value = hasOpacity ? savedOpacity : opacity.defaultValue;
    percentage.value = `${opacity.value}%`;

    if (hasColor || hasOpacity) {
      const rgb = color.value.slice(1).match(/../g).map(component => parseInt(component, 16));
      root.style.setProperty(`--theme-${name}`, `rgb(${rgb.join(' ')} / ${opacity.value}%)`);
    } else {
      root.style.removeProperty(`--theme-${name}`);
    }
  }

  function applyDesign() {
    colorFields.forEach(applyColor);
    const selected = backgrounds.find(item => item.id === settings.background) || backgrounds[0];
    root.style.setProperty('--theme-background', `url("${selected.url}")`);
    for (const button of gallery.children) {
      button.setAttribute('aria-pressed', button.dataset.background === selected.id);
    }
  }

  function addBackgroundButton(background) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-unit';
    button.dataset.background = background.id;

    const image = document.createElement('img');
    image.src = background.url;
    image.alt = '';
    button.append(image, background.name);
    button.addEventListener('click', () => {
      settings.background = background.id;
      applyDesign();
      saveSettings();
    });
    gallery.append(button);
  }

  const tabs = document.querySelectorAll('.design-tabs button');
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      for (const item of tabs) {
        const active = item === tab;
        const panel = document.getElementById(item.getAttribute('aria-controls'));
        panel.hidden = !active;
        item.setAttribute('aria-pressed', String(active));
      }
    });
  }
  for (const field of colorFields) {
    const name = field.color.dataset.themeColor;
    field.color.addEventListener('input', () => {
      settings[name] = field.color.value;
      applyColor(field);
      saveSettings();
    });
    field.opacity.addEventListener('input', () => {
      settings[`${name}Opacity`] = field.opacity.valueAsNumber;
      applyColor(field);
      saveSettings();
    });
  }
  document.getElementById('design-reset').addEventListener('click', () => {
    settings = {};
    applyDesign();
    saveSettings();
  });

  backgrounds.forEach(addBackgroundButton);
  applyDesign();

  function openBackgrounds() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('japolearn-backgrounds', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('images', { keyPath: 'id' });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function addImportedBackground({ id, name, file }) {
    const background = { id, name, url: URL.createObjectURL(file) };
    backgrounds.push(background);
    addBackgroundButton(background);
    return background;
  }

  const database = openBackgrounds();
  database.then(db => {
    const request = db.transaction('images').objectStore('images').getAll();
    request.onsuccess = () => {
      request.result.forEach(addImportedBackground);
      applyDesign();
    };
    request.onerror = () => { status.textContent = 'No se pudieron cargar los fondos guardados.'; };
  }).catch(() => {
    status.textContent = 'El almacenamiento de imágenes no está disponible en este navegador.';
  });

  upload.addEventListener('change', async () => {
    const [file] = upload.files;
    if (!file) return;
    upload.disabled = true;

    try {
      const previewUrl = URL.createObjectURL(file);
      try {
        const image = new Image();
        image.src = previewUrl;
        await image.decode();
      } finally {
        URL.revokeObjectURL(previewUrl);
      }

      const db = await database;
      const record = { id: crypto.randomUUID(), name: file.name, file };
      await new Promise((resolve, reject) => {
        const transaction = db.transaction('images', 'readwrite');
        transaction.oncomplete = resolve;
        transaction.onabort = () => reject(transaction.error);
        transaction.objectStore('images').put(record);
      });
      const background = addImportedBackground(record);
      settings.background = background.id;
      applyDesign();
      saveSettings();
    } catch {
      status.textContent = 'No se pudo agregar el fondo. Probá con otra imagen.';
    } finally {
      upload.value = '';
      upload.disabled = false;
    }
  });
})();
