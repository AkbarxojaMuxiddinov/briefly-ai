const language = localStorage.getItem('briefly.language') === 'ru' ? 'ru' : 'uz'
const russian = {
    "Tahlil o‘chirilsinmi?": "Удалить анализ?",
    "Tahlil va unga bog‘langan barcha javoblar butunlay o‘chadi.": "Анализ и все связанные с ним ответы будут удалены безвозвратно.",
    "Bekor qilish": "Отмена",
    "O‘chirish": "Удалить",
    "O‘chirilmoqda…": "Удаление…",
    "Tahlil o‘chirildi.": "Анализ удалён.",
    "Tahlil topilmadi.": "Анализ не найден.",
    "Mijozning yangi javobi": "Новый ответ клиента",
    "AI javobni dastlabki tahlil bilan solishtiradi.": "ИИ сравнит ответ с исходным анализом.",
    "Javob qo‘shish": "Добавить ответ",
    "Mijozning keyingi xabarini shu yerga joylang…": "Вставьте новое сообщение клиента…",
    "Solishtirish": "Сравнить",
    "Yopish": "Свернуть",
    "Kelishildi": "Согласовано",
    "Keyinga qoldirildi": "Отложено",
    "Yangi talablar": "Новые требования",
    "Ochiq savollar": "Открытые вопросы",
    "Yangilanish": "Обновление",
    "Yo‘q": "Нет",
    "AI javobni solishtirmoqda…": "ИИ сравнивает ответ…",
    "Natija olinmadi. Qayta urinib ko‘ring.": "Не удалось получить результат. Попробуйте ещё раз.",
    "Yangilanish tarixga saqlandi.": "Обновление сохранено в истории.",
    "Profil": "Профиль",
    "Mijozga javob": "Ответ клиенту",
    "Inglizcha javob tayyorlash": "Подготовить ответ на английском",
    "Javobni nusxalash": "Скопировать ответ",
    "AI tahlildagi savollar asosida inglizcha xat yozadi.": "ИИ составит письмо на английском по вопросам из анализа.",
    "Javob tayyorlanmoqda…": "Готовим ответ…",
    "Nusxalashdan oldin matnni tahrirlashingiz mumkin.": "Перед копированием можно отредактировать текст.",
    "Javob nusxalandi.": "Ответ скопирован.",
    "Javob tayyorlab bo‘lmadi. Qayta urinib ko‘ring.": "Не удалось подготовить ответ. Попробуйте ещё раз.",
    "Tahlil": "Анализ",
    "Tarix": "История",
    "Chiqish": "Выйти",
    "Kirish": "Войти",
    "Ro‘yxatdan o‘tish": "Регистрация",
    "Buyurtma tahlili": "Анализ заказа",
    "AI yordamida mijoz xabarini aniq vazifalar va savollarga ajrating.": "Выделите задачи и вопросы из сообщения клиента с помощью ИИ.",
    "Mijoz xabari": "Сообщение клиента",
    "Namuna": "Пример",
    "Joylash": "Вставить",
    "Tahlil qilish": "Анализировать",
    "Tahlil natijasi": "Результат анализа",
    "Nusxalash": "Копировать",
    "Natija shu yerda ko‘rinadi": "Здесь появится результат",
    "Xabarni kiriting va «Tahlil qilish»": "Введите сообщение и нажмите",
    "tugmasini bosing.": "«Анализировать».",
    "So‘nggi tahlillar": "Последние разборы",
    "Barchasini ko‘rish": "Смотреть все",
    "Hisobga kirish": "Вход в аккаунт",
    "Tahlillaringizni davom ettirish uchun kiring.": "Войдите, чтобы продолжить работу.",
    "Foydalanuvchi nomi": "Имя пользователя",
    "Parol": "Пароль",
    "Hisobingiz yo‘qmi?": "Нет аккаунта?",
    "Tahlilga qaytish": "Вернуться к анализу",
    "Mijoz xabaridan": "От сообщения клиента",
    "aniq rejagacha.": "к понятному плану.",
    "Qisqa mazmun, vazifalar va mijozga savollar bir joyda.": "Краткое содержание, задачи и вопросы клиенту в одном месте.",
    "Buyurtmalaringizni bir joyda tahlil qiling.": "Анализируйте заказы в одном месте.",
    "Parolni tasdiqlang": "Подтвердите пароль",
    "Hisobingiz bormi?": "Есть аккаунт?",
    "Tahlillar tarixi": "История анализов",
    "Avvalgi xabarlar, vazifalar va savollarni qayta ko‘ring.": "Здесь хранятся ваши сообщения, задачи и вопросы.",
    "Avval yangilari": "Сначала новые",
    "Avval eskilari": "Сначала старые",
    "Parolni ko‘rsatish": "Показать пароль",
    "Sahifalar": "Страницы",
    "Sana bo‘yicha saralash": "Сортировка по дате",
    "Tahlillarni qidirish": "Найти анализ",
    "Xabarni tozalash": "Очистить сообщение",
    "Foydalanuvchi nomingiz": "Ваше имя пользователя",
    "Kamida 8 ta belgi": "Не менее 8 символов",
    "Mijozdan kelgan xabarni shu yerga yozing yoki joylang…": "Введите или вставьте сообщение клиента…",
    "Parolingizni kiriting": "Введите пароль",
    "Parolni takrorlang": "Повторите пароль",
    "Tahlillarni qidirish…": "Найти анализ…",
    "So‘rovlar ko‘payib ketdi. Birozdan keyin qayta urinib ko‘ring.": "Слишком много запросов. Попробуйте чуть позже.",
    "AI hozir javob bermadi. Matn maydonda qoldi, qayta urinib ko‘ring.": "ИИ не ответил. Текст сохранён в поле ввода. Попробуйте ещё раз.",
    "Serverda xatolik yuz berdi. Keyinroq qayta urinib ko‘ring.": "Ошибка сервера. Попробуйте позже.",
    "Foydalanuvchi nomi yoki parol noto‘g‘ri.": "Неверное имя пользователя или пароль.",
    "Bu nom band. Boshqa nom tanlang.": "Это имя занято. Выберите другое.",
    "Nomda harflar, raqamlar va @ . + - _ belgilaridan foydalaning.": "Используйте буквы, цифры и символы @ . + - _.",
    "Parol faqat raqamlardan iborat bo‘lmasin.": "Пароль не может состоять только из цифр.",
    "Parol kamida 8 ta belgidan iborat bo‘lsin.": "Пароль должен содержать не менее 8 символов.",
    "Bu parol juda oddiy. Murakkabroq parol tanlang.": "Этот пароль слишком простой.",
    "Xabar 1 dan 5 000 tagacha belgidan iborat bo‘lsin.": "Введите от 1 до 5 000 символов.",
    "So‘rov bajarilmadi. Qayta urinib ko‘ring.": "Не удалось выполнить запрос. Попробуйте ещё раз.",
    "Javob kechikdi. Qayta urinishdan oldin tarixni tekshiring.": "Ответ задерживается. Проверьте историю перед повторной попыткой.",
    "Serverga ulanib bo‘lmadi. Ulanishni tekshirib, qayta urinib ko‘ring.": "Не удалось подключиться к серверу. Проверьте соединение.",
    "Qayta kiring.": "Войдите снова.",
    "Parolni yashirish": "Скрыть пароль",
    "Foydalanuvchi nomini kiriting.": "Введите имя пользователя.",
    "Parollar bir xil bo‘lishi kerak.": "Пароли должны совпадать.",
    "Tekshirilmoqda…": "Проверяем…",
    "Kirishda xato yuz berdi.": "Не удалось войти.",
    "Hisob yaratildi. «Kirish» orqali hisobingizga kiring.": "Аккаунт создан. Нажмите «Войти».",
    "Tahlillar soni: ": "Количество анализов: ",
    "Hozircha tahlillar yo‘q": "Здесь пока пусто",
    "Birinchi tahlilingiz shu yerda saqlanadi.": "Здесь появится ваш первый анализ.",
    "Xabarni tahlil qilish": "Разобрать сообщение",
    "Tahlil topilmadi": "Ничего не найдено",
    "Boshqa so‘z bilan qidirib ko‘ring.": "Попробуйте другой запрос.",
    "Qidiruvni tozalash": "Сбросить поиск",
    "Tahlillarni saqlash uchun kiring": "Войдите, чтобы сохранять анализы",
    "Hisobingizda avvalgi natijalarni qayta ochishingiz mumkin.": "В аккаунте можно открыть предыдущие результаты.",
    "Tarix yuklanmoqda…": "Загружаем историю…",
    "Bu tahlil tarixingizda topilmadi.": "Такого анализа нет в вашей истории.",
    "Tarixni yuklab bo‘lmadi": "Не удалось загрузить историю",
    "Qayta urinish": "Попробовать снова",
    "Qisqacha mazmun": "Краткое содержание",
    "Vazifalar": "Задачи",
    "Aniq vazifa ko‘rsatilmagan.": "Конкретные задачи не указаны.",
    "Mijozga savollar": "Вопросы клиенту",
    "Qo‘shimcha savol yo‘q.": "Дополнительных вопросов нет.",
    "Avval xabar yozing yoki «Namuna»ni tanlang.": "Введите сообщение или нажмите «Пример».",
    "Xabar tahlil qilinmoqda…": "Анализируем сообщение…",
    "Tahlil bajarilmadi": "Не удалось выполнить анализ",
    "Matningiz namuna bilan almashtirilsinmi?": "Заменить ваш текст примером?",
    "Faqat 5 000 ta belgigacha joylash mumkin.": "Можно вставить до 5 000 символов.",
    "Matnni Ctrl + V bilan yoki maydonni bosib turib joylang.": "Нажмите Ctrl + V или удерживайте поле для вставки.",
    "Natija nusxalandi.": "Результат скопирован.",
    "Belgilangan matndan nusxa oling.": "Скопируйте выделенный текст.",
    "Salom! Kiyimlar uchun internet-do‘kon kerak. Mahsulotlarni o‘zimiz qo‘shib, narxlarini yangilab tursak. Xaridorlar o‘lcham va rang bo‘yicha qidira olsin. Buyurtmalar Telegramga kelsin.": "Здравствуйте! Нам нужен интернет-магазин одежды. Хотим сами добавлять товары и менять цены. Покупателям нужен поиск по размеру и цвету. Заказы должны приходить в Telegram."
}
function tr(text) {
    return language === 'ru' ? russian[text] ?? text : text
}

document.documentElement.lang = language
if (language === 'ru') {
    document.title = tr(document.title.split(' · ')[0]) + ' · Briefly'
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
        const item = walker.currentNode
        const value = item.nodeValue.trim()
        if (value && russian[value]) item.nodeValue = item.nodeValue.replace(value, tr(value))
    }
    for (const attr of ['placeholder', 'aria-label']) {
        document.querySelectorAll('[' + attr + ']').forEach(el => el.setAttribute(attr, tr(el.getAttribute(attr))))
    }
}
const picker = document.querySelector('#language')
picker.value = language
picker.onchange = () => {
    if (document.querySelector('#analyze')?.disabled || document.querySelector('#follow-text')?.readOnly) { picker.value = language; return }
    const draft = document.querySelector('#follow-text')
    if (draft?.value.trim()) sessionStorage.setItem('briefly.follow.' + location.search, draft.value)
    const input = document.querySelector('#message')
    if (input) sessionStorage.setItem('briefly.switchDraft', input.value)
    localStorage.setItem('briefly.language', picker.value)
    location.reload()
}
