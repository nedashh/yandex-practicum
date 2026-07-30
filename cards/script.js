//двумерный массив 
let heroes = [["res/gojo.gif", "Сатору Годжо", "Особый ранг", 80, 95, 50, 10], ["res/choso.gif", "Чосо", "Особый ранг", 70, 82, 75, 50]];

//функция, ищущая контейнер для карточек + заполнение контейнера карточками
function displayHeroes() {
    let heroesContainer = document.getElementById("heroesContainer");
    heroesContainer.innerHTML = '';

    for (let i = 0; i < heroes.length; i++) {
        let heroDiv = document.createElement("div");
        heroDiv.classList.add('card');
        let imageElement = document.createElement("img");
        imageElement.src = heroes[i][0];
        heroDiv.appendChild(imageElement);
        heroDiv.innerHTML = `<img src="${heroes[i][0]}" alt="${heroes[i][1]}">
        <h3>Имя персонажа: ${heroes[i][1]}</h3>
        <p>Описание: ${heroes[i][2]}</p>
        <p>Сила: ${heroes[i][3]}</p>
        <p>Ловкость: ${heroes[i][4]}</p>
        <p>Очки жизни: ${heroes[i][5]}</p>
        <p>Интеллект: ${heroes[i][6]}</p>`;
        heroesContainer.appendChild(heroDiv);
    }
}
//вызов функции
displayHeroes();

//функция для добавления новых карточек
function addHero() {
    let nameInput = document.getElementById("heroName");
    let descriptionInput = document.getElementById("heroDescription");
    let imageInput = document.getElementById("heroImage");
    let strInput = document.getElementById("str");
    let agiInput = document.getElementById("agi");
    let hpInput = document.getElementById("hp");
    let intInput = document.getElementById("int");

    //чтение файлов
    let reader = new FileReader();
    //свойство объекта FileReader, которое устанавливает обработчик события, вызываемый при успешном завершении операции чтения файла
    reader.onload = function (e) {
        //новый массив
        let newHero = [e.target.result, nameInput.value, descriptionInput.value, strInput.value, agiInput.value, hpInput.value, intInput.value];   //e.target.result содержит данные файла в виде data URL
        heroes.push(newHero);
        //вызов функции для обновления верстки
        displayHeroes();
        //очищение полей
        imageInput.value = "";
        nameInput.value = "";
        descriptionInput.value = "";
        strInput.value = "";
        agiInput.value = "";
        hpInput.value = "";
        intInput.value = "";
    };
    //для чтения файла и возвращения в виде url
    reader.readAsDataURL(imageInput.files[0]);
}
//событие добавления новой карточки при нажатии на кнопку
document.getElementById("addButton").addEventListener("click", addHero);





//Получение элементов формы
const form = document.forms.addHero; // Получаем форму
const titleInput = form.elements.title; // Получаем поле с именем
const descriptionInput = form.elements.description; // Получаем поле с описанием
const strInput = form.elements.str; // Получаем поле с уровнем силы
const agiInput = form.elements.agi; // Получаем поле с уровнем ловкости
const hpInput = form.elements.hp; // Получаем поле с уровнем здоровья
const intInput = form.elements.int; // Получаем поле с уровнем интеллекта
//Сохраняем почту для доступа к проекту
const studentEmail = "daryaomurzakova@yandex.ru";

// Вешаем на форму обработчик события submit
form.addEventListener("submit", function (evt) {
    // Отменяем стандартное поведение
    evt.preventDefault();

    // Создаём объект с новым персонажем и записываем данные
    let newHero = {
                title: titleInput.value,
        description: descriptionInput.value,
        str: strInput.value,
        agi: agiInput.value,
        hp: hpInput.value,
        int: intInput.value,
                // Чтобы выделить карточки проекта, указываем почту 
        studentEmail: studentEmail,
    };
    // Формируем JSON-строку из объекта
    let newHeroJSON = JSON.stringify(newHero);fetch("https://api-code.practicum-team.ru/heroes", {
        method: "POST", // POST нужен для сохранения и записи данных
        body: newHeroJSON, // Тело запроса в JSON-формате
        headers: {
            // Добавляем необходимые заголовки
            "Content-type": "application/json; charset=UTF-8",
        },
    })
        .then((response) => response.json())
        .then((data) => {
                        console.log(data); // Смотрим ответ сервера на наш запрос
            cards.push(data); // Добавляем в переменную cards данные о новой карточке
            renderCards(cards); // Отображаем обновлённый набор карточек
            form.reset(); // Сбрасываем все поля формы
        })
}); 