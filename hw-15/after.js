//1 part
const movieTitle = 'Памфір';
const year = 2022;
const genres = ['драма', 'кримінал'];

for (let i = 0; i < genres.length; i++) {
  console.log(genres[i]);
}

//2 part
const label = `Фільм «${movieTitle}» (${year}), жанри: ${genres.join(', ')}.`;

const cardHtml = `<div class="movie-card">
  <h2>${movieTitle}</h2>
  <p>Рік: ${year}</p>
</div>`;

//3 part
const ratings = [8.4, 6.1, 9.2, 7.5, 5.8];

const rounded = ratings.map((r) => Math.round(r));
const good = ratings.filter((r) => r >= 7);
const sum = ratings.reduce((acc, r) => acc + r, 0);

setTimeout(() => {
  console.log('Каталог оновлено!');
}, 1000);

//4 part
const createMovie = (title, year, rating) => {
  return { title, year, rating };
};

const displayMovie = (movie) => {
  const { title, year, rating } = movie;
  console.log(`${title} (${year}) — рейтинг ${rating}`);
};

const watchlist = ['Дюна', 'Опенгеймер', 'Субстанція', 'Анора'];

const [next, afterThat, ...someday] = watchlist;

//5 part
const greetViewer = (name = 'кіномане') => {
  console.log(`Привіт, ${name}!`);
};

const mergeSettings = (defaults, userSettings) => {
  return { ...defaults, ...userSettings };
};

const totalWatchTime = (...durations) => {
  return durations.reduce((a, b) => a + b, 0);
};

//6 part
const getDirectorCountry = (movie) => {
  return movie?.director?.country ?? 'Невідомо';
};

const getPageSize = (options) => {
  const pageSize = options?.pageSize ?? 20;
  return pageSize;
};
