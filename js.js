let users = [];
let topick = [
    // Места учебы и работы
    '🏫 Школа',
    '🎓 Университет',
    '🏢 Офис',
    '💼 Работа',
    '👨‍🏫 Школа с учителем',
    '👩‍💻 IT-компания',
    
    // Общественные места
    '🍽️ Столовая',
    '🎬 Кинотеатр',
    '🛒 Супермаркет',
    '🏦 Банк',
    '📚 Библиотека',
    '🏥 Больница',
    '💒 Церковь',
    '🏟️ Стадион',
    '🎪 Цирк',
    '🎭 Театр',
    '🎨 Музей',
    '🎡 Парк аттракционов',
    
    // Развлечения
    '🎮 Игровой клуб',
    '🎳 Боулинг',
    '🎤 Караоке',
    '🎯 Тире',
    '🕹️ Аркада',
    '🎲 Казино',
    
    // Спорт
    '⚽ Футбольное поле',
    '🏀 Баскетбольный зал',
    '🏊 Бассейн',
    '💪 Спортзал',
    '🎾 Теннисный корт',
    '⛳ Гольф-клуб',
    '🎿 Горнолыжный курорт',
    '🚴 Велопарк',
    
    // Транспорт
    '✈️ Аэропорт',
    '🚉 Вокзал',
    '🚇 Метро',
    '🚌 Автобус',
    '🚢 Круизный лайнер',
    '🚂 Поезд',
    
    // Природа и отдых
    '🏖️ Пляж',
    '⛺ Кемпинг',
    '🏕️ Лагерь',
    '🌲 Лес',
    '🏞️ Национальный парк',
    '🗻 Горы',
    '🏝️ Остров',
    '🏜️ Пустыня',
    
    // Дом и быт
    '🏠 Дом',
    '🏡 Дача',
    '🛋️ Гостиная',
    '🍳 Кухня',
    '🛌 Спальня',
    '🛁 Ванная',
    '🏡 Деревня',
    '🏘️ Двор',
    
    // Специальные места
    '👮 Полицейский участок',
    '🚒 Пожарная часть',
    '👨‍🚀 Космическая станция',
    '⚓ Подводная лодка',
    '🏰 Замок',
    '🎡 Ярмарка',
    '🎪 Карнавал',
    '🎄 Новый год у елки',
    
    // Культура и искусство
    '🎻 Консерватория',
    '🎭 Опера',
    '🎪 Балет',
    '🖼️ Галерея',
    '📽️ Киностудия',
    '🎙️ Радиостанция',
    
    // Экзотические места
    '🐪 Верблюжья ферма',
    '🐘 Сафари',
    '🐳 Океанариум',
    '🦁 Зоопарк',
    '🌋 Вулкан',
    '🏔️ Ледник',
    
    // Технологии
    '🤖 Робо-завод',
    '🚀 Космодром',
    '🛰️ Спутник',
    '💻 Кибер-кафе',
    '📡 Станция связи',
    
    // История
    '🏺 Археологические раскопки',
    '⚔️ Рыцарский турнир',
    '👑 Королевский дворец',
    '🛡️ Крепость',
    '🏹 Стрелковый тир',
    
    // Фэнтези
    '🧙‍♂️ Школа магии',
    '🐉 Пещера дракона',
    '🏰 Волшебный замок',
    '🧚‍♀️ Страна фей',
    '🧜‍♀️ Подводное царство',
    
    // Кулинария
    '🍕 Пиццерия',
    '🍔 Бургерная',
    '🍣 Суши-бар',
    '☕ Кофейня',
    '🍦 Мороженое кафе',
    '🍫 Шоколадная фабрика',
    
    // Мода и красота
    '👗 Ателье',
    '💇 Салон красоты',
    '💄 Косметический магазин',
    '👔 Бутик',
    '👠 Обувной магазин',
    
    // Наука
    '🔬 Лаборатория',
    '👨‍🔬 Исследовательский центр',
    '🌌 Обсерватория',
    '🧪 Химический завод',
    '🧬 Генетическая лаборатория',
    
    // Криминал
    '🦹‍♂️ Штаб суперзлодея',
    '👮‍♂️ Тюрьма',
    '🕵️‍♂️ Детективное агентство',
    '💎 Ювелирный магазин',
    '🏦 Ограбление банка',
    
    // Медицина
    '👨‍⚕️ Операционная',
    '💊 Аптека',
    '🚑 Скорая помощь',
    '🧠 Психиатрическая больница',
    '🦷 Стоматология',
    
    // Образование
    '👶 Детский сад',
    '🎨 Школа искусств',
    '💃 Танцевальная студия',
    '🎤 Вокальная школа',
    '🥋 Спортивная секция',
    
    // Строительство
    '🏗️ Строительная площадка',
    '🚧 Ремонтная мастерская',
    '🔨 Завод',
    '🏭 Фабрика',
    '🚜 Ферма',
    
    // Военные
    '🎖️ Казарма',
    '🪖 Полигон',
    '🚁 Военная база',
    '⚓ Военный корабль',
    '🛩️ Авиабаза',
    
    // Приключения
    '🗺️ Экспедиция',
    '🧭 Поиск сокровищ',
    '⛵ Парусник',
    '🏍️ Мотоциклетный клуб',
    '🚗 Автогонки',
    
    // Игры
    '🎲 Настольные игры',
    '♟️ Шахматный клуб',
    '🎴 Карточный турнир',
    '🃏 Покер-рум',
    '🎰 Игровой автомат',
    
    // Музыка
    '🎸 Рок-концерт',
    '🎷 Джаз-клуб',
    '🎻 Симфонический оркестр',
    '🎵 Музыкальная школа',
    '🎤 Запись в студии',
    
    // Технологии будущего
    '🤖 Робототехника',
    '🧠 Виртуальная реальность',
    '🚀 Космический туризм',
    '⚡ Электростанция',
    '💡 Лаборатория изобретений',
    
    // Сельское хозяйство
    '🚜 Трактор',
    '🐄 Ферма',
    '🌾 Поле',
    '🍎 Сад',
    '🐝 Пасека',
    
    // Торговля
    '🛍️ Торговый центр',
    '🏪 Магазин',
    '🥕 Рынок',
    '📦 Склад',
    '🚚 Грузовик',
    
    // Отдых и туризм
    '🏨 Отель',
    '🏕️ Туристическая база',
    '🚐 Кемпер',
    '🗿 Достопримечательность',
    '📸 Фото-тур',
    
    // Вода
    '🚤 Яхта',
    '⛵ Парусная лодка',
    '🛶 Каноэ',
    '🏄 Серфинг',
    '🎣 Рыбалка',
    
    // Зима
    '❄️ Каток',
    '🎿 Лыжная база',
    '🏂 Сноуборд-парк',
    '⛄ Снежная крепость',
    '🎅 Мастерская Санты',
    
    // Лето
    '🌻 Поле подсолнухов',
    '🍓 Ягодная ферма',
    '🏖️ Курорт',
    '🌊 Водопад',
    '🏜️ Оазис',
    
    // Вечеринки
    '🎉 День рождения',
    '💃 Дискотека',
    '🍻 Бар',
    '🎭 Маскарад',
    '🎪 Фестиваль',
    
    // Общественный транспорт
    '🚕 Такси',
    '🚲 Велошеринг',
    '🚀 Гиперлуп',
    '🚞 Фуникулер',
    '🚠 Канатная дорога',
    
    // Образование для взрослых
    '👨‍🎓 Курсы',
    '📖 Лекторий',
    '🧠 Тренинг',
    '💬 Конференция',
    '🎤 Семинар',
    
    // Искусство и ремесла
    '🎨 Художественная студия',
    '✂️ Ателье мод',
    '🔧 Мастерская',
    '🧵 Швейная фабрика',
    '🖌️ Галерея',
    
    // Спорт экстрим
    '🪂 Парашютный клуб',
    '🧗 Скалодром',
    '🏄 Вейкборд',
    '🛹 Скейт-парк',
    '🤸 Акробатика',
    
    // Детские места
    '🎠 Детская площадка',
    '🧸 Игровая комната',
    '🎪 Луна-парк',
    '🤹 Цирковая школа',
    '🎨 Творческая мастерская',
    
    // Животные
    '🐶 Питомник',
    '🐱 Приют для животных',
    '🐴 Конюшня',
    '🐦 Птичий рынок',
    '🐠 Зоомагазин',
    
    // Кино и ТВ
    '🎥 Киносъемки',
    '📺 Телестудия',
    '🎙️ Радиоэфир',
    '📡 Спутниковая связь',
    '🎬 Премьера фильма',
    
    // Медиа
    '📰 Редакция газеты',
    '🎤 Пресс-конференция',
    '📸 Фотосессия',
    '🎭 Кастинг',
    '🎬 Студия дубляжа',
    
    // Технологии связи
    '📞 Колл-центр',
    '📱 Сервисный центр',
    '💾 Дата-центр',
    '🖥️ Компьютерный клуб',
    '📶 Вышка связи',
    
    // Еда и напитки
    '🍺 Пивоварня',
    '🍷 Винодельня',
    '🍯 Медоварня',
    '🧀 Сырный завод',
    '🍞 Пекарня',
    
    // Красота и здоровье
    '💆 Спа-салон',
    '🧖‍♀️ Сауна',
    '🏊‍♀️ Аквапарк',
    '🧘 Йога-студия',
    '💪 Фитнес-клуб',
    
    // Путешествия во времени
    '🦕 Эпоха динозавров',
    '🏺 Древний Рим',
    '⚔️ Средневековье',
    '🤠 Дикий Запад',
    '🚀 Будущее 3000 года',
    
    // Космос
    '🌕 Лунная база',
    '🪐 Марсианская колония',
    '🚀 Ракета',
    '🛸 НЛО',
    '⭐ Звездолет',
    
    // Под водой
    '🐠 Коралловый риф',
    '🐙 Глубоководная станция',
    '🦈 Подводная пещера',
    '🐳 Китовое пастбище',
    '🧜‍♀️ Русалочье царство',
    
    // В небе
    '☁️ Облачный город',
    '🦅 Гнездо орла',
    '🎈 Воздушный шар',
    '✈️ Самолет',
    '🚁 Вертолет',
    
    // Под землей
    '⛏️ Шахта',
    '🕳️ Пещера',
    '🚇 Метротоннель',
    '🏰 Подземелье',
    '💎 Алмазная шахта'
];

let currentPlayerIndex = 0;
let spy = '';
let currentTopic = '';
let spyIndex = 0;

function getRandomSpy() {
    if (users.length === 0) return -1;
    
    const seed = Date.now() % 1000;
    const randomValue = Math.random() * seed;
    
    spyIndex = Math.floor(randomValue % users.length);
    
    return spyIndex;
}

function getTrueRandomSpy() {
    if (users.length === 0) return -1;
    
    const sources = [
        Math.random(),
        Date.now() % 1000 / 1000,
        performance.now() % 1000 / 1000,
        Math.sin(Date.now()) % 1
    ];
    
    let totalRandom = 0;
    for (let source of sources) {
        totalRandom += source;
    }
    
    totalRandom = totalRandom % 1;
    
    spyIndex = Math.floor(totalRandom * users.length);
    
    if (spyIndex < 0) spyIndex = 0;
    if (spyIndex >= users.length) spyIndex = users.length - 1;
    
    return spyIndex;
}

function getSimpleRandomSpy() {
    if (users.length === 0) return -1;
    
    spyIndex = Math.floor(Math.random() * users.length);
    
    return spyIndex;
}

function startGame() {
    if (users.length < 3) {
        alert('Нужно минимум 3 игрока!');
        return;
    }
    
    const topicIndex = Math.floor(Math.random() * topick.length);
    currentTopic = topick[topicIndex];
    
    spyIndex = Math.floor(Math.random() * users.length);
    spy = users[spyIndex];
    
    console.log('🎲 Случайно выбран шпион: ' + spy);
    console.log('📍 Тема игры: ' + currentTopic);
    console.log('👥 Всего игроков: ' + users.length);
    console.log('🎯 Шанс быть шпионом: ' + (1/users.length*100).toFixed(1) + '%');
    
    currentPlayerIndex = 0;
    showPassScreen();
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.style.display = 'none';
    });
    document.getElementById(screenId).style.display = 'block';
}

function addPlayer() {
    const nameInput = document.getElementById('playerName');
    const name = nameInput.value.trim();
    
    if (name === '') {
        alert('Введите имя игрока');
        return;
    }
    
    if (name.toLowerCase() === 'стоп') {
        alert('Имя "стоп" зарезервировано');
        return;
    }
    
    if (users.includes(name)) {
        alert('Игрок с таким именем уже есть!');
        return;
    }
    
    users.push(name);
    nameInput.value = '';
    nameInput.focus();
    
    updatePlayersList();
    
    if (users.length >= 3) {
        document.getElementById('startBtn').disabled = false;
    }
}

function updatePlayersList() {
    const playersList = document.getElementById('playersList');
    playersList.innerHTML = '';
    
    if (users.length === 0) {
        playersList.innerHTML = '<p style="color: #999;">Игроки будут здесь</p>';
        return;
    }
    
    users.forEach((player, index) => {
        const playerTag = document.createElement('div');
        playerTag.className = 'player-tag';
        playerTag.textContent = player;
        playersList.appendChild(playerTag);
    });
}

function showPassScreen() {
    document.getElementById('currentPlayerName').textContent = 
        users[currentPlayerIndex];
    
    updateProgressDots();
    
    showScreen('passScreen');
}

function updateProgressDots() {
    const progressDots = document.getElementById('progressDots');
    progressDots.innerHTML = '';
    
    users.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = 'progress-dot';
        
        if (index < currentPlayerIndex) {
            dot.classList.add('done');
        } else if (index === currentPlayerIndex) {
            dot.classList.add('active');
        }
        
        progressDots.appendChild(dot);
    });
}

function showCard() {
    const playerCard = document.getElementById('playerCard');
    const currentPlayer = users[currentPlayerIndex];
    const isSpy = currentPlayerIndex === spyIndex;
    
    playerCard.innerHTML = '';
    playerCard.className = 'player-card';
    
    if (isSpy) {
        playerCard.classList.add('spy-card');
        playerCard.innerHTML = `
            <div class="card-title">${currentPlayer}</div>
            <div class="card-location">🕵️ ВЫ ШПИОН!</div>
            <div class="card-role">Вы не знаете локацию</div>
            <div class="instructions">
                Ваша задача: угадать, где находятся все остальные.
                Не раскрывайте, что вы шпион!
            </div>
        `;
    } else {
        playerCard.innerHTML = `
            <div class="card-title">${currentPlayer}</div>
            <div class="card-location">${currentTopic}</div>
            <div class="card-role">Вы знаете локацию</div>
            <div class="instructions">
                Все остальные игроки тоже знают эту локацию.
                Один из игроков — шпион и не знает где вы находитесь.
            </div>
        `;
    }
    
    showScreen('cardScreen');
}

function nextPlayer() {
    currentPlayerIndex++;
    
    if (currentPlayerIndex >= users.length) {
        showScreen('endScreen');
        return;
    }
    
    showPassScreen();
}

function resetGame() {
    users = [];
    currentPlayerIndex = 0;
    spy = '';
    currentTopic = '';
    spyIndex = 0;
    
    document.getElementById('playerName').value = '';
    document.getElementById('startBtn').disabled = true;
    
    updatePlayersList();
    showScreen('setup');
}

window.onload = function() {
    showScreen('setup');
};