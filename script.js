
// =========================================
// ДАННЫЕ ФОТОАЛЬБОМА
// =========================================

const photos = [
    {
        image: "images/age5.jpg",
        title: "Маленькая мама",
        age: "5 лет",
        description: "Когда-то всё только начиналось... Тебе здесь было всего 3 года и ты только начала свою жизнь"
    },

    {
        image: "images/age10.jpg",
        title: "Школьные годы",
        age: "10 лет",
        description: "A тут ты уже пошла в 3 класс, в котором наступило время первых друзей, интересных открытий и весёлых приключений."
    },

    {
        image: "images/age15.jpg",
        title: "Прекрасная юность",
        age: "14 лет",
        description: "Здесь ты праздновала новый год и тебе уже было целых 14 лет."
    },

    {
        image: "images/age20.jpg",
        title: "Начало взрослой жизни",
        age: "21 год",
        description: "А в 21 год ты встретила Владимира Маркина это тот самый который пел 'Вижу тень на искосок рыжий берег с полоской ила я готов целовать песок по которому ты ходила' "
    },

    {
        image: "images/age25.jpg",
        title: "Новые воспоминания",
        age: "27 лет",
        description: "Тут тебе уже 27 лет и ты стоишь в осеннем лесу на пне, видимо он тебе в то время очень сильно понравился, на столько что фотография подписана 'На пне'."
    },

    {
        image: "images/age30.jpg",
        title: "Разделение жизни на до и после",
        age: "30 лет",
        description: "А в 30 лет у тебя появился я, как же быстро идет время, ведь мне уже 17."
    },

    {
        image: "images/age35.jpg",
        title: "Возвращение в школу",
        age: "37 лет",
        description: "В твои 37 я пошел в 1 класс, мама спасибо огромное что рисовала все рисунки которые мне задавали."
    },

    {
        image: "images/age40.jpg",
        title: "Первый в жизни полет",
        age: "41 год",
        description: "В 41 год ты в первый раз в жизни полетела на самолете, это был лучший полет из всех, ведь самолет был практически пустой. "
    },

    {
        image: "images/age45.jpg",
        title: "Медитация",
        age: "44 года",
        description: "Здесь ты уже прям на вид взрослая тетенька которой уже 44 года, но в душе тебе все те-же 20 "
    },

    {
        image: "images/age46.jpg",
        title: "За границей ",
        age: "46 лет",
        description: "Вот мы и подошли к концу, здесь тебе 46 лет и ты выбралась за границу в беларусь. "
    }
];


// ТЕКУЩАЯ ФОТОГРАФИЯ

let currentPhoto = 0;


// =========================================
// ОТКРЫТИЕ ФОТОАЛЬБОМА
// =========================================

function openAlbum() {

    document.getElementById("welcome").classList.add("hidden");

    const album = document.getElementById("album");

    album.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    currentPhoto = 0;

    showPhoto();
}


// =========================================
// ПОКАЗ ФОТОГРАФИИ
// =========================================

function showPhoto() {

    // Показываем обычную страницу альбома

    document.getElementById("albumHeading").classList.remove("hidden");

    document.getElementById("photoCard").classList.remove("hidden");

    document.getElementById("albumFooter").classList.remove("hidden");

    document.getElementById("finalPage").classList.add("hidden");


    // Получаем данные текущей фотографии

    const photo = photos[currentPhoto];

    const image = document.getElementById("photo");


    // Устанавливаем фотографию

    image.src = photo.image;

    image.alt = photo.title;


    // Устанавливаем текст

    document.getElementById("photoTitle").textContent = photo.title;

    document.getElementById("photoAge").textContent = photo.age;

    document.getElementById("photoDescription").textContent = photo.description;


    // Номер страницы

    document.getElementById("photoNumber").textContent =
        `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;


    // Счётчик фотографий

    document.getElementById("photoCounter").textContent =
        `${currentPhoto + 1} из ${photos.length}`;


    // Полоса прогресса

    document.getElementById("progressBar").style.width =
        `${((currentPhoto + 1) / photos.length) * 100}%`;


    // Возвращаем страницу вверх

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================================
// ФИНАЛЬНАЯ СТРАНИЦА С ПОЗДРАВЛЕНИЕМ
// =========================================

function showFinalPage() {

    // Скрываем фотографии

    document.getElementById("albumHeading").classList.add("hidden");

    document.getElementById("photoCard").classList.add("hidden");

    document.getElementById("albumFooter").classList.add("hidden");


    // Показываем поздравление

    document.getElementById("finalPage").classList.remove("hidden");


    // Прокручиваем страницу вверх

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================================
// СЛЕДУЮЩАЯ ФОТОГРАФИЯ
// =========================================

function nextPhoto() {

    // Если есть следующая фотография

    if (currentPhoto < photos.length - 1) {

        currentPhoto++;

        showPhoto();

    } else {

        // Если фотографии закончились,
        // открываем поздравление

        showFinalPage();

    }
}


// =========================================
// ПРЕДЫДУЩАЯ ФОТОГРАФИЯ
// =========================================

function previousPhoto() {

    // Не позволяем уйти назад за первую фотографию

    if (currentPhoto > 0) {

        currentPhoto--;

        showPhoto();

    }

}


// =========================================
// ВОЗВРАТ К ПОСЛЕДНЕЙ ФОТОГРАФИИ
// =========================================

function returnToLastPhoto() {

    currentPhoto = photos.length - 1;

    showPhoto();

}
