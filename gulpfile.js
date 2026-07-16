const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const browserSync = require("browser-sync").create();
const autoprefixer = require("gulp-autoprefixer").default;
const cleanCSS = require("gulp-clean-css");

// 1. Компіляція SCSS у CSS + префікси + мінімізація
function styles() {
  return gulp
    .src("src/scss/**/*.scss") // Беремо всі SCSS файли
    .pipe(sass().on("error", sass.logError)) // Перетворюємо SCSS на CSS
    .pipe(
      autoprefixer({
        cascade: false,
      }),
    ) // Додаємо вендорні префікси (-webkit-, -moz- тощо)
    .pipe(cleanCSS({ compatibility: "ie8" })) // Стискаємо код (мінімізація)
    .pipe(gulp.dest("dist/css")) // Складаємо готовий файл у dist/css
    .pipe(browserSync.stream()); // Оновлюємо стилі в браузері
}

// 2. Копіювання HTML у папку dist
function html() {
  return gulp
    .src("src/*.html")
    .pipe(gulp.dest("dist")) // Копіюємо index.html в dist
    .pipe(browserSync.stream()); // Оновлюємо сторінку при зміні HTML
}

// 3. Запуск локального сервера та стеження за файлами
function serve() {
  browserSync.init({
    server: {
      baseDir: "./dist", // Сервер читає файли з папки dist
    },
  });

  gulp.watch("src/scss/**/*.scss", styles);
  gulp.watch("src/*.html", html);
}

exports.default = gulp.series(gulp.parallel(styles, html), serve);

