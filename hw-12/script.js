const recipeData = {
  'Паста з томатами': {
    description:
      'Соковита паста з базиліком та пармезаном — проста страва, яка завжди створює настрій.',
    ingredients: [
      'Паста — 200 г',
      'Томати чері — 150 г',
      'Базилік, пармезан, оливкова олія',
    ],
    tip: 'Додай трохи води, у якій варилася паста, щоб соус став ніжнішим.',
    emoji: '🍝',
    color: 'linear-gradient(135deg,#dcae82,#a65335)',
  },
  'Авокадо-тост': {
    description:
      'Хрусткий тост із ніжним авокадо — швидкий і поживний початок дня.',
    ingredients: [
      'Хліб для тостів — 2 скибки',
      'Авокадо — 1 шт.',
      'Лимонний сік, сіль та перець',
    ],
    tip: 'Додай яйце пашот або насіння для більш ситного сніданку.',
    emoji: '🥑',
    color: 'linear-gradient(135deg,#d4b88a,#718c61)',
  },
  'Салат із фетою': {
    description:
      'Легкий салат зі свіжих овочів, солоної фети та ароматної оливкової олії.',
    ingredients: [
      'Огірок і томати — по 1 шт.',
      'Фета — 100 г',
      'Оливки, зелень та оливкова олія',
    ],
    tip: 'Заправляй салат безпосередньо перед подачею, щоб овочі залишалися хрусткими.',
    emoji: '🥗',
    color: 'linear-gradient(135deg,#b8c99c,#65845d)',
  },
  'Шоколадний фондан': {
    description:
      "Невеликий шоколадний десерт із м'якою серединкою — для особливого настрою.",
    ingredients: [
      'Темний шоколад — 100 г',
      'Вершкове масло — 80 г',
      'Яйця — 2 шт., цукор і борошно',
    ],
    tip: 'Стеж за часом випікання: саме він допомагає зберегти ніжну серединку.',
    emoji: '🍫',
    color: 'linear-gradient(135deg,#a77a67,#49372f)',
  },
  'Боул із куркою': {
    description:
      'Збалансований боул із куркою, рисом та овочами — повноцінний обід в одній тарілці.',
    ingredients: [
      'Куряче філе — 150 г',
      'Рис — 100 г',
      'Огірок, морква та соус за смаком',
    ],
    tip: 'Наріж інгредієнти приблизно однаковими шматочками — так боул буде зручніше їсти.',
    emoji: '🍲',
    color: 'linear-gradient(135deg,#d8b27c,#8d9b6d)',
  },
  'Ягідний чізкейк': {
    description:
      'Вершковий десерт із ягідною ноткою, який чудово пасує до чаю.',
    ingredients: [
      'Печиво — 180 г',
      'Крем-сир — 400 г',
      'Ягоди, цукор та вершки',
    ],
    tip: 'Перед подачею охолоди чізкейк у холодильнику, щоб він добре тримав форму.',
    emoji: '🍰',
    color: 'linear-gradient(135deg,#d7a6a1,#8c5c63)',
  },
};

const modal = document.querySelector('#recipe-modal');
const dialog = modal.querySelector('.modal-dialog');
const closeButton = modal.querySelector('.modal-close');
const openButtons = document.querySelectorAll('[data-open-modal]');
let lastFocusedElement = null;

function openModal(card) {
  const name = card.dataset.name;
  const data = recipeData[name];
  if (!data) return;

  lastFocusedElement = document.activeElement;
  document.querySelector('#modal-title').textContent = name;
  document.querySelector('#modal-description').textContent = data.description;
  document.querySelector('#modal-emoji').textContent = data.emoji;
  document.querySelector('#modal-visual').style.background = data.color;
  document.querySelector('#modal-time').textContent =
    `⏱ ${card.dataset.time} хв`;
  document.querySelector('#modal-rating').textContent =
    `★ ${card.dataset.rating}`;
  document.querySelector('#modal-level').textContent = card.dataset.level;
  const ingredients = document.querySelector('#modal-ingredients');
  ingredients.replaceChildren(
    ...data.ingredients.map((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }),
  );
  document.querySelector('.modal-tip').textContent = `Порада: ${data.tip}`;

  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  closeButton.focus();
}

function closeModal() {
  if (!modal.classList.contains('is-visible')) return;
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocusedElement) lastFocusedElement.focus();
}

openButtons.forEach((button) => {
  button.addEventListener('click', () =>
    openModal(button.closest('.recipe-card')),
  );
});

closeButton.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (!modal.classList.contains('is-visible')) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key === 'Tab') {
    const focusable = [
      ...dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((element) => element.offsetParent !== null);

    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const dropdowns = [...document.querySelectorAll('.dropdown')];

function closeAllDropdowns(except = null) {
  dropdowns.forEach((dropdown) => {
    if (dropdown === except) return;
    dropdown.classList.remove('is-open');
    dropdown
      .querySelector('.dropdown-toggle')
      .setAttribute('aria-expanded', 'false');
  });
}

dropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector('.dropdown-toggle');
  toggle.addEventListener('click', () => {
    const shouldOpen = !dropdown.classList.contains('is-open');
    closeAllDropdowns(dropdown);
    dropdown.classList.toggle('is-open', shouldOpen);
    toggle.setAttribute('aria-expanded', String(shouldOpen));
  });

  dropdown.querySelectorAll('.dropdown-menu button').forEach((option) => {
    option.addEventListener('click', () => {
      const selectedText = option.textContent;
      toggle.innerHTML = `${selectedText} <span>⌄</span>`;
      closeAllDropdowns();
    });
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.dropdown')) closeAllDropdowns();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeAllDropdowns();
});

let activeCategory = 'all';
let activeLevel = 'all';
let activeSort = 'default';

document
  .querySelectorAll('.dropdown-menu [data-category]')
  .forEach((option) => {
    option.addEventListener('click', () => {
      activeCategory = option.dataset.category;
      applyFilters();
    });
  });

document.querySelectorAll('.dropdown-menu [data-level]').forEach((option) => {
  option.addEventListener('click', () => {
    activeLevel = option.dataset.level;
    applyFilters();
  });
});

document.querySelectorAll('.dropdown-menu [data-sort]').forEach((option) => {
  option.addEventListener('click', () => {
    activeSort = option.dataset.sort;
    applyFilters();
  });
});

function applyFilters() {
  console.log('Фільтрація запущена!');
  console.log('Категорія:', activeCategory);
  console.log('Складність:', activeLevel);

  const grid = document.querySelector('#recipe-grid');
  const cards = [...grid.querySelectorAll('.recipe-card')];

  cards.forEach((card) => {
    const categoryMatches =
      activeCategory === 'all' || card.dataset.category === activeCategory;
    const levelMatches =
      activeLevel === 'all' || card.dataset.level === activeLevel;
    card.hidden = !(categoryMatches && levelMatches);
  });

  const visibleCards = cards.filter((card) => !card.hidden);
  visibleCards.sort((a, b) => {
    if (activeSort === 'rating')
      return Number(b.dataset.rating) - Number(a.dataset.rating);
    if (activeSort === 'time')
      return Number(a.dataset.time) - Number(b.dataset.time);
    if (activeSort === 'name')
      return a.dataset.name.localeCompare(b.dataset.name, 'uk');
    return Number(a.dataset.index) - Number(b.dataset.index);
  });
  visibleCards.forEach((card) => grid.append(card));

  document.querySelector('#results-count').textContent =
    `${visibleCards.length} рецептів`;
  document.querySelector('#empty-state').hidden = visibleCards.length !== 0;
}

applyFilters();
