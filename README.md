![Максим Мерзляков · Python / Fullstack Developer](assets/cover6.svg)

Я занимаюсь разработкой больше четырёх лет. За это время выполнил **более 20 коммерческих проектов**. Большинство вёл самостоятельно — от обсуждения задачи с заказчиком до запуска и передачи кода.

Несколько фотографов используют мою CRM для бронирования съёмок и оформления договоров. Для детейлинг-студии я связал онлайн-запись, историю обслуживания автомобилей, склад и расчёт зарплат мастеров.

Сейчас работаю **разработчиком ML-систем**. В двух проектах отвечаю за архитектуру, распределение задач и проверку кода. В одной команде нас двое, в другой — трое. В одном из проектов мы автоматизируем выпуск чертежей по 3D-моделям в формате STEP.

<details>
<summary><strong>Основные языки и технологии — Python, JavaScript, TypeScript, SQL</strong></summary>

В отдельных проектах также применял C, C++, C#, Java и Dart.

- **Компьютерное зрение и языковые модели** — OpenCV, локальный запуск моделей, интеграция OpenAI API в веб-приложения и Telegram-ботов.
- **Автоматизация** — CRM, боты для Telegram, VK и MAX, мини-приложения для Telegram и VK.
- **Веб-разработка** — Django, DRF, FastAPI, Node.js, Express, React, Next.js, Vue, HTML и CSS.
- **Работа с данными** — PostgreSQL, SQLite, Django ORM, SQLAlchemy, проектирование схем и оптимизация запросов.
- **Приложения и игры** — Qt, React Native, Android, Unity и C#.
- **Сборка и развёртывание** — Git, Docker, GitHub Actions.

</details>

## Проекты

Здесь собрана **только часть моих работ**. Права на ряд проектов я передал заказчикам, поэтому не могу публиковать их исходный код. Некоторые ранние работы не сохранились.

В подборке — 20 проектов. Среди них есть упрощённые версии клиентских систем, личные разработки и технические демо.

### CRM для малого бизнеса

<table>
<tr>
<td width="38%" align="center"><a href="assets/studio.png"><img src="assets/studio.png" alt="Заказы и начисления в демоверсии" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/DetailingStudio">Detailing Studio</a></strong><br>В демоверсии CRM для детейлинга можно завершить заказ и проверить начисления мастеру. Для отчёта по десяти мастерам я сократил число SQL-запросов с 21 до одного. <a href="https://github.com/mmv2004/DetailingStudio/blob/main/check_portfolio.py">Проверка на SQLite</a><br><sub>Python · Django ORM · PostgreSQL</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/photo.png"><img src="assets/photo.png" alt="Расписание съёмок в демоверсии" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/photohub">PhotoHub</a></strong><br>У каждого фотографа свой календарь съёмок и список клиентов. В демоверсии можно создать съёмку и указать адрес вручную, если сервис геокодирования недоступен. <a href="https://github.com/mmv2004/photohub/blob/master/calendar_app/views.py">Выборка событий</a><br><sub>Python · Django · SQLite</sub></td>
</tr>
</table>

### Инженерные инструменты

<table>
<tr>
<td width="38%" align="center"><a href="assets/print-diff.png"><img src="assets/print-diff.png" alt="Сравнение редакций монтажной плиты" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/print-diff">Print Diff</a></strong><br>Сравнивает две версии чертежа с поправкой на сдвиг скана. В примере на монтажной плите одно отверстие сместилось, второе исчезло, а внизу появился паз. <a href="https://mmv2004.github.io/mmv2004/print-diff.html">Сравнить чертежи</a><br><sub>Python · OpenCV · NumPy</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/cut-plan.png"><img src="assets/cut-plan.png" alt="Карта раскроя 17 деталей из четырёх заготовок" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/cut-plan">Раскрой</a></strong><br>Как нарезать 17 деталей из четырёх шестиметровых профилей? Планировщик учитывает ширину пропила, отмечает пригодные остатки и выгружает карту резов в CSV. <a href="https://mmv2004.github.io/mmv2004/cut-plan/index.html">Открыть планировщик</a><br><sub>TypeScript · Алгоритмы оптимизации</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/lot-trace.png"><img src="assets/lot-trace.png" alt="Цепочка от партии алюминия до трёх отгрузок" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/lot-trace">Lot Trace</a></strong><br>Какие заказы нужно проверить при браке сырья? В примере одна партия алюминия попала в три отгрузки. Запрос находит все 50 изделий без двойного подсчёта. <a href="https://github.com/mmv2004/lot-trace/blob/main/genealogy.py">Обход связей в SQL</a><br><sub>Python · SQLite · Рекурсивные запросы</sub></td>
</tr>
</table>

### Веб-приложения и API

<table>
<tr>
<td width="38%" align="center"><a href="assets/relay.png"><img src="assets/relay.png" alt="Журнал событий и повторных запросов" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/relay-desk">Relay Desk</a></strong><br>Симулятор доставки вебхуков на FastAPI. Четыре одновременных запроса с одним ключом создают одну запись. Если повторно использовать ключ с другой темой, сервер вернёт HTTP 409. <a href="https://github.com/mmv2004/relay-desk/blob/main/test_api.py">Тест на дубликаты</a><br><sub>FastAPI · SQLite · Docker</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/margin.png"><img src="assets/margin.png" alt="Сравнение пяти товаров в калькуляторе" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/margin-lab">Margin Lab</a></strong><br>Калькулятор для продавцов. Показывает, сколько останется с продажи после скидки, комиссии и доставки. Расчёт можно выгрузить в CSV. <a href="https://mmv2004.github.io/mmv2004/margin.html">Демо</a><br><sub>React · TypeScript</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/book7.png"><img src="assets/book7.png" alt="Форма React с тестовым списком услуг" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/AssetMabager">Studio Booking</a></strong><br>Онлайн-запись в студию звукозаписи. Форма показывает занятое время выбранного звукорежиссёра. Даты вроде 29 февраля невисокосного года сервер отклоняет до запроса в базу.<br><sub>React · TypeScript · Express · PostgreSQL</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/vk7.png"><img src="assets/vk7.png" alt="Страница заказов из шаблона Django с тестовыми данными" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/RussianFury">Russian Fury</a></strong><br>Магазин зарубежных товаров внутри VK. Покупатель добавляет товары в избранное, собирает корзину и отслеживает заказ. В демоверсии оплата имитируется.<br><sub>VK Mini Apps · Django</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/form7.png"><img src="assets/form7.png" alt="Анкета из шаблона Django с тестовыми вопросами" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/BernautDetector">Опросники выгорания</a></strong><br>Сервис анкетирования по теме профессионального выгорания. Проверяет связь каждого ответа с вопросом и сохраняет ответы вместе с баллами по шкалам в одной транзакции.<br><sub>Python · Django</sub></td>
</tr>
</table>

### Настольные и мобильные приложения

<table>
<tr>
<td width="38%" align="center"><a href="assets/ledger-match.png"><img src="assets/ledger-match.png" alt="Ledger Match" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/ledger-match">Ledger Match</a></strong><br>Сверяет заказы и платежи из двух CSV. Две частичные оплаты закрывают один заказ, недоплаты и платежи без заказа попадают в отдельный отчёт.<br><sub>Python · PySide6 · Qt</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/field-round.png"><img src="assets/field-round.png" alt="Веб-версия Expo" width="126"></a><br><sub>Веб-версия Expo</sub></td>
<td><strong><a href="https://github.com/mmv2004/field-round">Field Round</a></strong><br>Чек-лист приёмки планшета из пяти пунктов. Черновик сохраняется на устройстве. Чтобы отправить отчёт, нужно описать каждый обнаруженный дефект.<br><sub>React Native · Expo · TypeScript</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/split-trip.png"><img src="assets/split-trip.png" alt="Мобильный браузер" width="126"></a><br><sub>Мобильный браузер</sub></td>
<td><strong><a href="https://github.com/mmv2004/split-trip">Split Trip</a></strong><br>Мобильное веб-приложение для общих расходов в поездке. Рассчитывает переводы между участниками и работает без сети после первой загрузки.<br><sub>Vue 3 · JavaScript · Service Worker</sub></td>
</tr>
</table>

### Инструменты и сервисы

<table>
<tr>
<td width="38%" align="center"><a href="assets/take-notes.png"><img src="assets/take-notes.png" alt="Форма волны и комментарии к фрагментам записи" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/take-notes">Take Notes</a></strong><br>Монтажный лист для голосовых записей. Можно прослушать фразу на повторе, оставить замечание на выделенном участке и сохранить метки для Audacity или выгрузить проект в JSON.<br><sub>JavaScript · Web Audio · Canvas</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/seat-hold.png"><img src="assets/seat-hold.png" alt="Seat Hold" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/seat-hold">Seat Hold</a></strong><br>Сервис бронирования мест на 90 секунд. В тесте за одно кресло одновременно конкурируют 100 горутин. Только одна получает бронь. <a href="https://github.com/mmv2004/seat-hold/blob/main/main_test.go">Проверка конкурентного доступа</a><br><sub>Go · HTTP · JavaScript</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/latency-lens.png"><img src="assets/latency-lens.png" alt="Latency Lens" width="360"></a></td>
<td><strong><a href="https://github.com/mmv2004/latency-lens">Latency Lens</a></strong><br>Консольная утилита строит локальный HTML-отчёт по времени ответа API. Сравнивает p50, p95, p99 и количество ошибок 5xx для каждого маршрута.<br><sub>C++17 · CLI · HTML</sub></td>
</tr>
</table>

### Telegram-боты

<table>
<tr>
<td width="38%" align="center"><a href="assets/booking7.png"><img src="assets/booking7.png" alt="Макет диалога по коду бота · демонстрационные данные" width="360"></a><br><sub>Макет диалога</sub></td>
<td><strong><a href="https://github.com/mmv2004/StudioBookTGBot">StudioBook</a></strong><br>Запись в студию через Telegram. Бот показывает свободное время и перед подтверждением проверяет, доступен ли выбранный интервал.<br><sub>Python · aiogram · SQLAlchemy · PostgreSQL</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/cart7.png"><img src="assets/cart7.png" alt="Макет корзины по коду бота · демонстрационные данные" width="360"></a><br><sub>Макет диалога</sub></td>
<td><strong><a href="https://github.com/mmv2004/OverseasShopTGBot">Overseas Shop</a></strong><br>Магазин в Telegram. После оформления заказа бот хранит его состав отдельно от корзины. Изменения в новой корзине не влияют на историю покупок. Оплата и доставка в демо моделируются.<br><sub>Python · aiogram · SQLAlchemy · PostgreSQL</sub></td>
</tr>
</table>

### Игры

<table>
<tr>
<td width="38%" align="center"><a href="assets/tag7.png"><img src="assets/tag7.png" alt="Три кадра из записи игры на Android" width="360"></a><br><sub>Кадры из игры</sub></td>
<td><strong><a href="https://github.com/mmv2004/TagGames">TagGames</a></strong><br>Пятнашки для Android с тремя размерами поля, таймером, счётчиком ходов и таблицей рекордов. <a href="https://github.com/mmv2004/TagGames/blob/main/20251224_073923.mp4">Видео</a><br><sub>Android</sub></td>
</tr>
<tr>
<td width="38%" align="center"><a href="assets/parry6.jpg"><img src="assets/parry6.jpg" alt="Реконструкции сцен по спрайтам и координатам из Windows-сборки" width="360"></a><br><sub>Реконструкция сцен</sub></td>
<td><strong><a href="https://github.com/mmv2004/ParryCog">Parry Cog</a></strong><br>2D-платформер с тремя уровнями. Если поднять щит за 0,2 секунды до попадания, лазер вернётся в турель. Обычный блок уменьшает урон вдвое.<br><sub>Unity 6 · C#</sub></td>
</tr>
</table>

## Образование

**Магистратура · Высшая школа экономики и управления**  
Сейчас учусь по направлению 38.04.02 «Менеджмент». Программа — «Экономика промышленности и управление проектами».

**Южно-Уральский государственный университет, 2026**  
Фундаментальная информатика и информационные технологии. Диплом с отличием.

### Дополнительное обучение

- **Samsung Innovation Campus, 2025** — «Искусственный интеллект».
- **Samsung Innovation Campus, 2025** — «Мобильная разработка на Java».
- **Skillbox** — курсы по разработке программного обеспечения.

Самостоятельно изучал компьютерное зрение, интеграцию языковых моделей, проектирование API, оптимизацию SQL и игровую механику в Unity.
