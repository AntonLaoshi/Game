// ==================== НАСТРОЙКИ (редактируйте здесь) ====================
// Темы для каждого ряда (левая колонка)
const ROWS_DATA = [
    { topic: "Лишнее слово" },
    { topic: "Назовите одним словом" },
    { topic: "Кто это?" },
    { topic: "Где работают люди?" },
    { topic: "Название месяцев" },
    { topic: "Составьте предложение" }
];

// Числа на карточках (всегда 100, 200, 300, 400, 500, 600)
const CARD_NUMBERS = [100, 200, 300, 400, 500, 600];

// РУЧНОЙ ВВОД вопросов и ответов для каждой карточки
// Ключ: `${rowIndex}_${number}` (rowIndex начинается с 0, number - число на карточке)
// Значение: объект с полями question и answer
const cardsCustomData = {
    // Ряд 0 (Лишнее слово)
    "0_100": {
        question: "Племянник, сестра, школьник, мать, бабушка",
        answer: "школьник"
    },
    "0_200": {
        question: "Плыть, бежать, ходить, бег, лететь",
        answer: "бег"
    },
    "0_300": {
        question: "Бутылка, стакан, коробка, рюмка, чашка",
        answer: "коробка"
    },
    "0_400": {
        question: "Конверт, телеграмма, деньги, марка, посылка",
        answer: "деньги"
    },
    "0_500": {
        question: "Шкаф, школа, магазин, ресторан, бар",
        answer: "шкаф"
    },
    "0_600": {
        question: "Тетрадь, журнал, блокнот, ручка, карандаш",
        answer: "журнал"
    },
    
    // Ряд 1 (Назовите одним словом)
    "1_100": {
        question: "Живёт рядом",
        answer: "сосед"
    },
    "1_200": {
        question: "Приходит за покупками в магазин",
        answer: "покупатель"
    },
    "1_300": {
        question: "Идет пешком",
        answer: "пешеход"
    },
    "1_400": {
        question: "Едет на велосипеде",
        answer: "велосипедист"
    },
    "1_500": {
        question: "Работает вместе с кем-либо в одном учреждении",
        answer: "коллега"
    },
    "1_600": {
        question: "Приходит в поликлинику чтобы лечиться",
        answer: "пациент"
    },
    
    // Ряд 2 (Кто это?)
    "2_100": {
        question: "Это символ Китая. Это животное доброе, оно черно-белого цвета, оно ест бамбук.",
        answer: "панда"
    },
    "2_200": {
        question: "Это животное дает людям молоко. Оно ест траву.",
        answer: "корова"
    },
    "2_300": {
        question: "Очень маленькое животное. У него острые зубы и длинный хвост. Живет оно почти во всех странах мира. Особенно любит сыр.",
        answer: "мышь"
    },
    "2_400": {
        question: "Это очень большое и сильное животное. Оно серое. Живет в Африке. Ест растения. У него длинный нос и 4 толстые ноги.",
        answer: "слон"
    },
    "2_500": {
        question: "Это животное живет в жарких странах, умеет лазить по деревьям, хорошо прыгает. Оно коричневого цвета. Любит фрукты.",
        answer: "обезьяна"
    },
    "2_600": {
        question: "Оно очень длинное и без ног. У него длинный язык. Ест маленьких животных.",
        answer: "змея"
    },
    
    // Ряд 3 (Где работают люди?)
    "3_100": {
        question: "Учитель",
        answer: "в школе"
    },
    "3_200": {
        question: "Врач",
        answer: "в больнице"
    },
    "3_300": {
        question: "Продавец",
        answer: "в магазине"
    },
    "3_400": {
        question: "Рабочий",
        answer: "на заводе"
    },
    "3_500": {
        question: "Актёр",
        answer: "в театре"
    },
    "3_600": {
        question: "Проводник",
        answer: "на поезде"
    },

     // Ряд 4 (Название месяцев)
    "4_100": {
        question: "Конец года ",
        answer: "декабрь"
    },
    "4_200": {
        question: "Самое короткое название",
        answer: "май"
    },
    "4_300": {
        question: "Последний месяц осени",
        answer: "ноябрь"
    },
    "4_400": {
        question: "Начинается учебный год в школах России",
        answer: "сентябрь"
    },
    "4_500": {
        question: "Начинается со дня юмора",
        answer: "апрель"
    },
    "4_600": {
        question: "Весеннее равноденствие",
        answer: "март"
    },

     // Ряд 5 (Составьте предложение)
    "5_100": {
        question: "Она, восхищаться, талант, брат.",
        answer: "Она восхищается талантом брата."
    },
    "5_200": {
        question: "Опера, не понравиться, все.",
        answer: "Опера не понравилась всем."
    },
    "5_300": {
        question: "Я, друг, не уметь, водить, машина.",
        answer: "Мой друг не умеет водить машину."
    },
    "5_400": {
        question: "Она, уважение, и любовь, относиться, Олег.",
        answer: "Она с уважением и любовью относится к Олегу."
    },
    "5_500": {
        question: "Он, потерять, голова, любовь, и, сделать, она, предложение.",
        answer: "Он потерял голову от любви и сделал ей предложение."
    },
    "5_600": {
        question: "Олег, обратить, внимание, студентка, когда, пять, год, назад, она, вернуться, в, свой, город.",
        answer: "Олег обратил внимание на студентку, когда пять лет назад она вернулась в свой город."
    }
};

// Функция получения вопроса/ответа по индексу ряда и числу
function getCardContent(rowIndex, number) {
    const key = `${rowIndex}_${number}`;
    const defaultContent = {
        question: "❓ Вопрос не задан. Напишите его в cardsCustomData.",
        answer: "✅ Ответ не задан."
    };
    return cardsCustomData[key] || defaultContent;
}

// ==================== ГЕНЕРАЦИЯ СЕТКИ ====================
const gridContainer = document.getElementById('cardsGrid');

ROWS_DATA.forEach((row, rowIndex) => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'grid-row';
    
    // Левая ячейка с темой
    const topicCell = document.createElement('div');
    topicCell.className = 'topic-cell';
    topicCell.textContent = row.topic;
    rowDiv.appendChild(topicCell);
    
    // Создаём 6 карточек с числами
    CARD_NUMBERS.forEach(number => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-row', rowIndex);
        card.setAttribute('data-number', number);
        card.textContent = number;
        
        // Обработчик клика
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            if (activeOverlay || card.classList.contains('hidden')) return;
            openFullscreen(card, rowIndex, number);
        });
        
        rowDiv.appendChild(card);
    });
    
    gridContainer.appendChild(rowDiv);
});

// ==================== ПОЛНОЭКРАННАЯ ЛОГИКА ====================
let activeOverlay = null;
let currentCardElement = null;
let currentStep = 1; // 1: вопрос, 2: ответ, 3: закрыть и скрыть

function openFullscreen(cardElement, rowIndex, number) {
    if (activeOverlay) return;
    
    currentCardElement = cardElement;
    currentStep = 1;
    
    const content = getCardContent(rowIndex, number);
    
    // Создаём оверлей
    const overlay = document.createElement('div');
    overlay.className = 'fullscreen-overlay';
    
    const contentCard = document.createElement('div');
    contentCard.className = 'fullscreen-card';
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'fullscreen-question';
    questionDiv.textContent = content.question;
    contentCard.appendChild(questionDiv);
    
    overlay.appendChild(contentCard);
    
    // Кнопка закрытия
    const closeBtn = document.createElement('div');
    closeBtn.className = 'close-overlay';
    closeBtn.innerHTML = '✕';
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAndHideCard();
    });
    document.body.appendChild(closeBtn);
    
    // Обработчик клика по оверлею
    overlay.addEventListener('click', (e) => {
        if (e.target === closeBtn || closeBtn.contains(e.target)) return;
        
        if (currentStep === 1) {
            // Показываем ответ
            const answerDiv = document.createElement('div');
            answerDiv.className = 'fullscreen-answer';
            answerDiv.textContent = content.answer;
            contentCard.appendChild(answerDiv);
            currentStep = 2;
        } else if (currentStep === 2) {
            closeAndHideCard();
        }
    });
    
    document.body.appendChild(overlay);
    activeOverlay = overlay;
    document.body.classList.add('modal-open');
}

function closeAndHideCard() {
    if (!activeOverlay) return;
    
    activeOverlay.remove();
    activeOverlay = null;
    
    const closeBtn = document.querySelector('.close-overlay');
    if (closeBtn) closeBtn.remove();
    
    if (currentCardElement && !currentCardElement.classList.contains('hidden')) {
        currentCardElement.classList.add('hidden');
    }
    
    document.body.classList.remove('modal-open');
    currentCardElement = null;
    currentStep = 1;
}