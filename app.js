
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

tg.MainButton.color = "#c9a66b";
tg.MainButton.textColor = "#17130e";

let gender = "";
let category = "";
let selectedPerfume = "";

// Список парфюмерии
const perfumes = {

    fresh_men: [
        "Acqua di Gio",
        "Light Blue",
        "CK One"
    ],

    fresh_women: [
        "Light Blue",
        "Chance Eau Fraîche",
        "Daisy"
    ],

    woody_men: [
        "Sauvage",
        "Terre d'Hermès",
        "Oud Wood"
    ],

    woody_women: [
        "Black Orchid",
        "Coco Mademoiselle",
        "Sì"
    ],

    citrus_men: [
        "Eau de Rochas",
        "Colonia",
        "Eau Sauvage"
    ],

    citrus_women: [
        "Chance Eau Tendre",
        "Orange Sanguine",
        "Eau de Rochas"
    ]

};

// Названия пола
const genderNames = {
    men: "Мужские",
    women: "Женские"
};

// Названия категорий
const categoryNames = {
    fresh: "Свежие",
    woody: "Древесные",
    citrus: "Цитрусовые"
};


// Переключение экранов
function showSection(sectionId) {

    const sections = [
        "gender-section",
        "catalog-section",
        "perfume-section",
        "result-section"
    ];

    sections.forEach(function(id) {
        document.getElementById(id).hidden = true;
    });

    document.getElementById(sectionId).hidden = false;
}


// Выбор пола
function selectGender(value) {

    gender = value;
    category = "";
    selectedPerfume = "";

    document.getElementById("catalog-title").textContent =
        genderNames[gender] + " ароматы";

    // Фотографии направлений для выбранного пола
    document.getElementById("fresh-img").src =
        `images/${gender}_fresh.jpg`;

    document.getElementById("woody-img").src =
        `images/${gender}_woody.jpg`;

    document.getElementById("citrus-img").src =
        `images/${gender}_citrus.jpg`;

    tg.MainButton.hide();

    showSection("catalog-section");
}


// Выбор направления
function selectCategory(value) {

    category = value;
    selectedPerfume = "";

    const key = category + "_" + gender;
    const list = perfumes[key];

    document.getElementById("perfume-title").textContent =
        categoryNames[category] + " ароматы";

    // Фотография выбранного направления
    document.getElementById("category-photo").src =
        `images/${gender}_${category}.jpg`;

    // Создание кнопок с названиями духов
    const buttonsContainer =
        document.getElementById("perfume-buttons");

    buttonsContainer.innerHTML = "";

    list.forEach(function(perfume) {

        const button = document.createElement("button");

        button.className = "perfume-btn";
        button.textContent = perfume;

        button.onclick = function() {
            selectPerfume(perfume);
        };

        buttonsContainer.appendChild(button);

    });

    tg.MainButton.hide();

    showSection("perfume-section");
}


// Выбор конкретного парфюма
function selectPerfume(perfume) {

    selectedPerfume = perfume;

    document.getElementById("selected-perfume").textContent =
        perfume;

    document.getElementById("selected-description").textContent =
        genderNames[gender] + " парфюм · " +
        categoryNames[category].toLowerCase() + " аромат";

    showSection("result-section");

    tg.MainButton.setText("Получить рекомендацию");
    tg.MainButton.show();
}


// Возврат назад
function goBack(destination) {

    tg.MainButton.hide();

    if (destination === "gender") {
        showSection("gender-section");
    }

    if (destination === "category") {
        showSection("catalog-section");
    }

    if (destination === "perfumes") {
        showSection("perfume-section");
    }

}


// Отправка выбранного парфюма боту
tg.MainButton.onClick(function() {

    if (gender && category && selectedPerfume) {

        const data = {
            gender: gender,
            category: category,
            perfume: selectedPerfume
        };

        tg.sendData(JSON.stringify(data));

    }

});
window.selectGender = selectGender;
window.selectCategory = selectCategory;
window.selectPerfume = selectPerfume;
window.goBack = goBack;
