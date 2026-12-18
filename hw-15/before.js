//1 part

var movieTitle = 'Памфір';
var year = 2022;
var genres = ['драма', 'кримінал'];
for (var i = 0; i < genres.length; i++) {
  console.log(genres[i]);
}

//2 part

var label =
  'Фільм «' +
  movieTitle +
  '» (' +
  year +
  '), жанри: ' +
  genres.join(', ') +
  '.';

var cardHtml =
  '<div class="movie-card">\n' +
  '  <h2>' +
  movieTitle +
  '</h2>\n' +
  '  <p>Рік: ' +
  year +
  '</p>\n' +
  '</div>';

//3 part

var ratings = [8.4, 6.1, 9.2, 7.5, 5.8];
var rounded = ratings.map(function (r) {
  return Math.round(r);
});
var good = ratings.filter(function (r) {
  return r >= 7;
});
var sum = ratings.reduce(function (acc, r) {
  return acc + r;
}, 0);

setTimeout(function () {
  console.log('Каталог оновлено!');
}, 1000);

//4 part

function createMovie(title, year, rating) {
  return { title: title, year: year, rating: rating };
}

function displayMovie(movie) {
  var title = movie.title;
  var year = movie.year;
  var rating = movie.rating;
  console.log(title + ' (' + year + ') — рейтинг ' + rating);
}

var watchlist = ['Дюна', 'Опенгеймер', 'Субстанція', 'Анора'];
var next = watchlist[0];
var afterThat = watchlist[1];
var someday = watchlist.slice(2);

//5 part

function greetViewer(name) {
  name = name || 'кіномане';
  console.log('Привіт, ' + name + '!');
}

function mergeSettings(defaults, userSettings) {
  var result = {};
  for (var key in defaults) {
    result[key] = defaults[key];
  }
  for (var key in userSettings) {
    result[key] = userSettings[key];
  }
  return result;
}

function totalWatchTime() {
  var durations = Array.prototype.slice.call(arguments);
  return durations.reduce(function (a, b) {
    return a + b;
  }, 0);
}

//6 part

function getDirectorCountry(movie) {
  if (movie && movie.director && movie.director.country) {
    return movie.director.country;
  }
  return 'Невідомо';
}

function getPageSize(options) {
  var pageSize =
    options && options.pageSize !== null && options.pageSize !== undefined
      ? options.pageSize
      : 20;
  return pageSize;
}
