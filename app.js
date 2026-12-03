(function () {
  'use strict';
  const tg = window.Telegram && Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); tg.setHeaderColor('#faf8f4'); tg.setBackgroundColor('#faf8f4'); } catch (e) {} }
  const view = document.getElementById('view');
  const $ = (s, r) => (r || document).querySelector(s);

  // ---- i18n
  const T = {"en": {"Загружаю…": "Loading…", "Открыть": "Open", "Собрать корзину": "Build the cart", "Собери корзину на неделю": "Build a cart for the week", "Открой приложение через бота в Telegram": "Open the app through the bot in Telegram", "Корзины пока нет": "No cart yet", "Попроси бота собрать её в чате": "Ask the bot to build one in the chat", "Тапни на товар, чтобы вычеркнуть": "Tap an item to cross it off", "Итого, примерно": "Total, approx.", "Нет в наличии": "Out of stock", "нет в наличии": "out of stock", "Можно заменить на: ": "Can be replaced with: ", "Замены не нашлось, лучше выбрать самому": "No replacement found, better to pick yourself", "Положить всё в корзину магазина одной кнопкой": "Put everything into the store cart with one button", "Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.": "Prices are approximate. Check the exact price, availability and delivery slot in the store. You always pay yourself.", "⏳ Ищу ссылки на товары. Это может занять несколько минут, страница обновится сама": "⏳ Looking for product links. This may take a few minutes, the page will update by itself", "Холодильник": "Fridge", "Пока пусто": "Empty for now", "Расскажи боту, что у тебя дома, и оно появится здесь": "Tell the bot what you have at home and it will show up here", "Дома": "At home", "Ничего нет": "Nothing", "Закончилось": "Run out", "Траты": "Spending", "Покупок пока нет": "No purchases yet", "Здесь будут твои заказы и суммы": "Your orders and totals will appear here", "Всего": "Total", "заказ(ов), суммы в валюте магазина": "order(s), amounts in the store's currency", "Заказы": "Orders", "Заказ": "Order", "Ещё": "More", "Рецепты": "Recipes", "Пока нет сохранённых рецептов": "No saved recipes yet", "Утверждённые блюда появятся здесь": "Approved dishes will appear here", "Ингредиенты": "Ingredients", "Как готовить": "How to cook", "Меню": "Menu", "Меню пока нет": "No menu yet", "Попроси составить меню на неделю в чате «Спросить»": "Ask for a weekly menu in the Ask chat", "Неделя с ": "Week of ", "Завтрак": "Breakfast", "Обед": "Lunch", "Ужин": "Dinner", "ккал": "kcal", "Профиль": "Profile", "Профиль пока пустой": "Profile is empty for now", "Расскажи боту о себе: питание, аллергии, бюджет": "Tell the bot about yourself: diet, allergies, budget", "Чтобы изменить, напиши об этом в чате «Спросить» или боту": "To change it, write about it in the Ask chat or to the bot", "Как пользоваться": "How to use", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине.": "Your shopping list by store. Tap an item to cross it off and open its link in the store.", "Что есть дома и что закончилось. Обновляется, когда ты говоришь об этом боту.": "What you have at home and what ran out. Updates when you tell the bot.", "Твои заказы и суммы.": "Your orders and totals.", "Спросить": "Ask", "Пиши как человеку: «что приготовить», «добавь яйца в корзину». Подсказки прячутся за звёздочкой.": "Write like to a person: “what to cook”, “add eggs to the cart”. Hints hide behind the star.", "Оплата": "Payment", "OZI ничего не оплачивает и не просит пароли. Слот и оплату ты выбираешь сам в магазине.": "OZI never pays for anything or asks for passwords. You choose the slot and pay in the store yourself.", "Сохранённые блюда": "Saved dishes", "План на неделю": "Plan for the week", "Питание, аллергии, бюджет": "Diet, allergies, budget", "Коротко о разделах": "A quick tour of the sections", "Расширение для браузера": "Browser extension", "Корзина в магазин одной кнопкой, с компьютера": "Cart into the store with one button, from a computer", "Новый рецепт": "New recipe", "Что приготовить из того, что дома?": "What can I cook from what I have?", "Список покупок на неделю": "Shopping list for the week", "Что у меня закончилось?": "What have I run out of?", "Напиши сообщение": "Type a message", "Спрашивай что угодно": "Ask anything", "Рецепты, что приготовить, что купить. Я знаю, что у тебя дома": "Recipes, what to cook, what to buy. I know what you have at home", "Не получилось ответить, попробуй ещё раз": "Could not answer, please try again", "Подсказки": "Hints", "Не получилось загрузить": "Could not load", "Проверь интернет и попробуй ещё раз": "Check your connection and try again", "Корзина": "Cart", "Скоро здесь": "Coming soon", "С OZI можно общаться двумя способами: в диалоге с ботом в Telegram или здесь, в разделе «Спросить». Это единое пространство: всё, что ты напишешь или добавишь в одном месте, сразу появится в другом.": "You can talk to OZI two ways: in the chat with the bot in Telegram, or here in the Ask section. It is one shared space: whatever you write or add in one place shows up in the other right away.", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине. Всё это можно добавить в свою корзину самому, войдя в свой аккаунт в магазине. А если пользоваться расширением для браузера, OZI соберёт корзину в магазине сам, и тебе останется только оплатить.": "Your shopping list by store. Tap an item to cross it off and open its link in the store. You can add all of it to your own cart yourself by signing in to your store account. And if you use the browser extension, OZI builds the store cart for you, so you only have to pay.", "Что есть дома и что закончилось. Если что-то закончилось или нужно докупить, напиши об этом в чате бота или здесь, в «Спросить»: OZI сразу запомнит.": "What you have at home and what ran out. If something runs out or you need to buy more, tell the bot in Telegram or here in Ask: OZI remembers it right away.", "Имя": "Name", "Язык": "Language", "Город и страна": "City and country", "Питание": "Diet", "Аллергии": "Allergies", "Кто в семье": "Who's in the family", "Бюджет в неделю": "Weekly budget", "Магазины": "Stores", "Любимые бренды": "Favourite brands", "Оборудование и время": "Kitchen equipment and time", "Правила": "Rules", "Не заполнено": "Not filled in", "Добавить": "Add", "Изменить": "Edit", "Сохранить": "Save", "Отмена": "Cancel", "Не удалось сохранить": "Could not save", "Здесь всегда можно добавить или поменять свои данные. Чем больше заполнено, тем точнее OZI подбирает продукты и рецепты.": "You can add or change your details here at any time. The more you fill in, the better OZI picks products and recipes."}, "es": {"Загружаю…": "Cargando…", "Открыть": "Abrir", "Собрать корзину": "Armar la cesta", "Собери корзину на неделю": "Arma una cesta para la semana", "Открой приложение через бота в Telegram": "Abre la app desde el bot en Telegram", "Корзины пока нет": "Aún no hay cesta", "Попроси бота собрать её в чате": "Pídele al bot que la prepare en el chat", "Тапни на товар, чтобы вычеркнуть": "Toca un producto para tacharlo", "Итого, примерно": "Total aprox.", "Нет в наличии": "Agotado", "нет в наличии": "agotado", "Можно заменить на: ": "Se puede sustituir por: ", "Замены не нашлось, лучше выбрать самому": "No hay sustituto, mejor elige tú", "Положить всё в корзину магазина одной кнопкой": "Pon todo en la cesta de la tienda con un botón", "Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.": "Los precios son aproximados. Comprueba precio, disponibilidad y franja de entrega en la tienda. El pago siempre lo haces tú.", "⏳ Ищу ссылки на товары. Это может занять несколько минут, страница обновится сама": "⏳ Buscando enlaces. Puede tardar unos minutos, la página se actualizará sola", "Холодильник": "Nevera", "Пока пусто": "Vacío por ahora", "Расскажи боту, что у тебя дома, и оно появится здесь": "Cuéntale al bot qué tienes en casa y aparecerá aquí", "Дома": "En casa", "Ничего нет": "Nada", "Закончилось": "Se acabó", "Траты": "Gastos", "Покупок пока нет": "Aún no hay compras", "Здесь будут твои заказы и суммы": "Aquí verás tus pedidos y totales", "Всего": "Total", "заказ(ов), суммы в валюте магазина": "pedido(s), importes en la moneda de la tienda", "Заказы": "Pedidos", "Заказ": "Pedido", "Ещё": "Más", "Рецепты": "Recetas", "Пока нет сохранённых рецептов": "Aún no hay recetas guardadas", "Утверждённые блюда появятся здесь": "Los platos aprobados aparecerán aquí", "Ингредиенты": "Ingredientes", "Как готовить": "Cómo cocinar", "Меню": "Menú", "Меню пока нет": "Aún no hay menú", "Попроси составить меню на неделю в чате «Спросить»": "Pide un menú semanal en el chat «Preguntar»", "Неделя с ": "Semana del ", "Завтрак": "Desayuno", "Обед": "Comida", "Ужин": "Cena", "ккал": "kcal", "Профиль": "Perfil", "Профиль пока пустой": "El perfil está vacío", "Расскажи боту о себе: питание, аллергии, бюджет": "Cuéntale al bot sobre ti: dieta, alergias, presupuesto", "Чтобы изменить, напиши об этом в чате «Спросить» или боту": "Para cambiarlo, escríbelo en el chat «Preguntar» o al bot", "Как пользоваться": "Cómo usarlo", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине.": "Tu lista de compras por tienda. Toca un producto para tacharlo y abre su enlace en la tienda.", "Что есть дома и что закончилось. Обновляется, когда ты говоришь об этом боту.": "Lo que tienes en casa y lo que se acabó. Se actualiza cuando se lo dices al bot.", "Твои заказы и суммы.": "Tus pedidos y totales.", "Спросить": "Preguntar", "Пиши как человеку: «что приготовить», «добавь яйца в корзину». Подсказки прячутся за звёздочкой.": "Escribe como a una persona: «qué cocinar», «añade huevos a la cesta». Las sugerencias se esconden tras la estrella.", "Оплата": "Pago", "OZI ничего не оплачивает и не просит пароли. Слот и оплату ты выбираешь сам в магазине.": "OZI no paga nada ni pide contraseñas. La franja y el pago los eliges tú en la tienda.", "Сохранённые блюда": "Platos guardados", "План на неделю": "Plan semanal", "Питание, аллергии, бюджет": "Dieta, alergias, presupuesto", "Коротко о разделах": "Un repaso rápido", "Расширение для браузера": "Extensión del navegador", "Корзина в магазин одной кнопкой, с компьютера": "Cesta a la tienda con un botón, desde un ordenador", "Новый рецепт": "Receta nueva", "Что приготовить из того, что дома?": "¿Qué cocino con lo que tengo?", "Список покупок на неделю": "Lista de compras semanal", "Что у меня закончилось?": "¿Qué se me ha acabado?", "Напиши сообщение": "Escribe un mensaje", "Спрашивай что угодно": "Pregunta lo que quieras", "Рецепты, что приготовить, что купить. Я знаю, что у тебя дома": "Recetas, qué cocinar, qué comprar. Sé lo que tienes en casa", "Не получилось ответить, попробуй ещё раз": "No pude responder, inténtalo otra vez", "Подсказки": "Sugerencias", "Не получилось загрузить": "No se pudo cargar", "Проверь интернет и попробуй ещё раз": "Revisa tu conexión e inténtalo de nuevo", "Корзина": "Cesta", "Скоро здесь": "Pronto", "С OZI можно общаться двумя способами: в диалоге с ботом в Telegram или здесь, в разделе «Спросить». Это единое пространство: всё, что ты напишешь или добавишь в одном месте, сразу появится в другом.": "Puedes hablar con OZI de dos maneras: en el chat con el bot en Telegram o aquí, en Preguntar. Es un espacio único: lo que escribas o añadas en un lugar aparece enseguida en el otro.", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине. Всё это можно добавить в свою корзину самому, войдя в свой аккаунт в магазине. А если пользоваться расширением для браузера, OZI соберёт корзину в магазине сам, и тебе останется только оплатить.": "Tu lista de compras por tienda. Toca un producto para tacharlo y abre su enlace en la tienda. Puedes añadirlo todo a tu propia cesta iniciando sesión en tu cuenta de la tienda. Y si usas la extensión del navegador, OZI prepara la cesta en la tienda por ti y solo te queda pagar.", "Что есть дома и что закончилось. Если что-то закончилось или нужно докупить, напиши об этом в чате бота или здесь, в «Спросить»: OZI сразу запомнит.": "Lo que tienes en casa y lo que se acabó. Si algo se acaba o hay que comprar más, escríbelo en el chat del bot o aquí en Preguntar: OZI lo recuerda al instante.", "Имя": "Nombre", "Язык": "Idioma", "Город и страна": "Ciudad y país", "Питание": "Alimentación", "Аллергии": "Alergias", "Кто в семье": "Quién vive contigo", "Бюджет в неделю": "Presupuesto semanal", "Магазины": "Tiendas", "Любимые бренды": "Marcas favoritas", "Оборудование и время": "Equipo de cocina y tiempo", "Правила": "Reglas", "Не заполнено": "Sin rellenar", "Добавить": "Añadir", "Изменить": "Cambiar", "Сохранить": "Guardar", "Отмена": "Cancelar", "Не удалось сохранить": "No se pudo guardar", "Здесь всегда можно добавить или поменять свои данные. Чем больше заполнено, тем точнее OZI подбирает продукты и рецепты.": "Aquí puedes añadir o cambiar tus datos cuando quieras. Cuanto más rellenes, mejor elige OZI productos y recetas."}, "de": {"Загружаю…": "Lädt…", "Открыть": "Öffnen", "Собрать корзину": "Warenkorb zusammenstellen", "Собери корзину на неделю": "Stelle einen Warenkorb für die Woche zusammen", "Открой приложение через бота в Telegram": "Öffne die App über den Bot in Telegram", "Корзины пока нет": "Noch kein Warenkorb", "Попроси бота собрать её в чате": "Bitte den Bot im Chat, einen zu erstellen", "Тапни на товар, чтобы вычеркнуть": "Tippe auf einen Artikel, um ihn abzuhaken", "Итого, примерно": "Gesamt, ca.", "Нет в наличии": "Nicht verfügbar", "нет в наличии": "nicht verfügbar", "Можно заменить на: ": "Ersatz möglich: ", "Замены не нашлось, лучше выбрать самому": "Kein Ersatz gefunden, wähle lieber selbst", "Положить всё в корзину магазина одной кнопкой": "Alles mit einem Klick in den Shop-Warenkorb legen", "Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.": "Preise sind ungefähr. Genauen Preis, Verfügbarkeit und Lieferzeit prüfst du im Shop. Bezahlt wird immer von dir.", "⏳ Ищу ссылки на товары. Это может занять несколько минут, страница обновится сама": "⏳ Suche Produktlinks. Das kann ein paar Minuten dauern, die Seite aktualisiert sich selbst", "Холодильник": "Kühlschrank", "Пока пусто": "Noch leer", "Расскажи боту, что у тебя дома, и оно появится здесь": "Sag dem Bot, was du zu Hause hast, dann erscheint es hier", "Дома": "Zu Hause", "Ничего нет": "Nichts", "Закончилось": "Aufgebraucht", "Траты": "Ausgaben", "Покупок пока нет": "Noch keine Einkäufe", "Здесь будут твои заказы и суммы": "Hier erscheinen deine Bestellungen und Summen", "Всего": "Gesamt", "заказ(ов), суммы в валюте магазина": "Bestellung(en), Beträge in der Währung des Shops", "Заказы": "Bestellungen", "Заказ": "Bestellung", "Ещё": "Mehr", "Рецепты": "Rezepte", "Пока нет сохранённых рецептов": "Noch keine gespeicherten Rezepte", "Утверждённые блюда появятся здесь": "Bestätigte Gerichte erscheinen hier", "Ингредиенты": "Zutaten", "Как готовить": "Zubereitung", "Меню": "Menü", "Меню пока нет": "Noch kein Menü", "Попроси составить меню на неделю в чате «Спросить»": "Bitte im Chat «Fragen» um einen Wochenplan", "Неделя с ": "Woche ab ", "Завтрак": "Frühstück", "Обед": "Mittagessen", "Ужин": "Abendessen", "ккал": "kcal", "Профиль": "Profil", "Профиль пока пустой": "Profil ist noch leer", "Расскажи боту о себе: питание, аллергии, бюджет": "Erzähl dem Bot von dir: Ernährung, Allergien, Budget", "Чтобы изменить, напиши об этом в чате «Спросить» или боту": "Zum Ändern schreibe es im Chat «Fragen» oder dem Bot", "Как пользоваться": "So funktioniert's", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине.": "Deine Einkaufsliste nach Shops. Tippe auf einen Artikel, um ihn abzuhaken, und öffne seinen Link im Shop.", "Что есть дома и что закончилось. Обновляется, когда ты говоришь об этом боту.": "Was du zu Hause hast und was fehlt. Wird aktualisiert, wenn du es dem Bot sagst.", "Твои заказы и суммы.": "Deine Bestellungen und Summen.", "Спросить": "Fragen", "Пиши как человеку: «что приготовить», «добавь яйца в корзину». Подсказки прячутся за звёздочкой.": "Schreib wie einem Menschen: «was kochen», «Eier in den Warenkorb». Die Tipps verstecken sich hinter dem Stern.", "Оплата": "Zahlung", "OZI ничего не оплачивает и не просит пароли. Слот и оплату ты выбираешь сам в магазине.": "OZI bezahlt nichts und fragt nie nach Passwörtern. Termin und Zahlung wählst du selbst im Shop.", "Сохранённые блюда": "Gespeicherte Gerichte", "План на неделю": "Plan für die Woche", "Питание, аллергии, бюджет": "Ernährung, Allergien, Budget", "Коротко о разделах": "Kurz erklärt", "Расширение для браузера": "Browser-Erweiterung", "Корзина в магазин одной кнопкой, с компьютера": "Warenkorb mit einem Klick in den Shop, vom Computer", "Новый рецепт": "Neues Rezept", "Что приготовить из того, что дома?": "Was kann ich aus meinen Vorräten kochen?", "Список покупок на неделю": "Einkaufsliste für die Woche", "Что у меня закончилось?": "Was ist mir ausgegangen?", "Напиши сообщение": "Nachricht schreiben", "Спрашивай что угодно": "Frag mich alles", "Рецепты, что приготовить, что купить. Я знаю, что у тебя дома": "Rezepte, was kochen, was kaufen. Ich weiß, was du zu Hause hast", "Не получилось ответить, попробуй ещё раз": "Das hat nicht geklappt, versuch es nochmal", "Подсказки": "Tipps", "Не получилось загрузить": "Laden fehlgeschlagen", "Проверь интернет и попробуй ещё раз": "Prüfe die Verbindung und versuche es erneut", "Корзина": "Warenkorb", "Скоро здесь": "Bald hier", "С OZI можно общаться двумя способами: в диалоге с ботом в Telegram или здесь, в разделе «Спросить». Это единое пространство: всё, что ты напишешь или добавишь в одном месте, сразу появится в другом.": "Du kannst auf zwei Wegen mit OZI sprechen: im Chat mit dem Bot in Telegram oder hier unter «Fragen». Es ist ein gemeinsamer Raum: Was du an einem Ort schreibst oder hinzufügst, erscheint sofort auch am anderen.", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине. Всё это можно добавить в свою корзину самому, войдя в свой аккаунт в магазине. А если пользоваться расширением для браузера, OZI соберёт корзину в магазине сам, и тебе останется только оплатить.": "Deine Einkaufsliste nach Shops. Tippe auf einen Artikel, um ihn abzuhaken, und öffne seinen Link im Shop. Du kannst alles selbst in deinen Warenkorb legen, indem du dich in deinem Shop-Konto anmeldest. Mit der Browser-Erweiterung baut OZI den Warenkorb im Shop für dich, du musst nur noch bezahlen.", "Что есть дома и что закончилось. Если что-то закончилось или нужно докупить, напиши об этом в чате бота или здесь, в «Спросить»: OZI сразу запомнит.": "Was du zu Hause hast und was fehlt. Wenn etwas ausgeht oder du nachkaufen musst, schreib es dem Bot in Telegram oder hier unter «Fragen»: OZI merkt es sich sofort.", "Имя": "Name", "Язык": "Sprache", "Город и страна": "Stadt und Land", "Питание": "Ernährung", "Аллергии": "Allergien", "Кто в семье": "Wer isst mit", "Бюджет в неделю": "Wochenbudget", "Магазины": "Shops", "Любимые бренды": "Lieblingsmarken", "Оборудование и время": "Küchenausstattung und Zeit", "Правила": "Regeln", "Не заполнено": "Nicht ausgefüllt", "Добавить": "Hinzufügen", "Изменить": "Ändern", "Сохранить": "Speichern", "Отмена": "Abbrechen", "Не удалось сохранить": "Speichern fehlgeschlagen", "Здесь всегда можно добавить или поменять свои данные. Чем больше заполнено, тем точнее OZI подбирает продукты и рецепты.": "Hier kannst du deine Angaben jederzeit ergänzen oder ändern. Je mehr du ausfüllst, desto besser wählt OZI Produkte und Rezepte aus."}, "he": {"Загружаю…": "טוען…", "Открыть": "פתח", "Собрать корзину": "להכין סל", "Собери корзину на неделю": "הכינו סל לשבוע", "Открой приложение через бота в Telegram": "פתחו את האפליקציה דרך הבוט בטלגרם", "Корзины пока нет": "אין עדיין סל", "Попроси бота собрать её в чате": "בקשו מהבוט להכין סל בצ'אט", "Тапни на товар, чтобы вычеркнуть": "הקישו על פריט כדי לסמן אותו", "Итого, примерно": "סה״כ בקירוב", "Нет в наличии": "אזל מהמלאי", "нет в наличии": "אזל מהמלאי", "Можно заменить на: ": "אפשר להחליף ב: ", "Замены не нашлось, лучше выбрать самому": "לא נמצאה החלפה, עדיף לבחור בעצמכם", "Положить всё в корзину магазина одной кнопкой": "להכניס הכול לסל החנות בלחיצה אחת", "Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.": "המחירים בקירוב. את המחיר המדויק, הזמינות ומועד המשלוח בדקו בחנות. את התשלום אתם מבצעים תמיד בעצמכם.", "⏳ Ищу ссылки на товары. Это может занять несколько минут, страница обновится сама": "⏳ מחפש קישורים למוצרים. זה עשוי לקחת כמה דקות, הדף יתעדכן לבד", "Холодильник": "מקרר", "Пока пусто": "ריק בינתיים", "Расскажи боту, что у тебя дома, и оно появится здесь": "ספרו לבוט מה יש בבית וזה יופיע כאן", "Дома": "בבית", "Ничего нет": "אין כלום", "Закончилось": "נגמר", "Траты": "הוצאות", "Покупок пока нет": "אין עדיין קניות", "Здесь будут твои заказы и суммы": "כאן יופיעו ההזמנות והסכומים שלכם", "Всего": "סה״כ", "заказ(ов), суммы в валюте магазина": "הזמנות, הסכומים במטבע החנות", "Заказы": "הזמנות", "Заказ": "הזמנה", "Ещё": "עוד", "Рецепты": "מתכונים", "Пока нет сохранённых рецептов": "אין עדיין מתכונים שמורים", "Утверждённые блюда появятся здесь": "מנות שאושרו יופיעו כאן", "Ингредиенты": "מרכיבים", "Как готовить": "אופן ההכנה", "Меню": "תפריט", "Меню пока нет": "אין עדיין תפריט", "Попроси составить меню на неделю в чате «Спросить»": "בקשו תפריט שבועי בצ'אט «לשאול»", "Неделя с ": "שבוע מ-", "Завтрак": "ארוחת בוקר", "Обед": "ארוחת צהריים", "Ужин": "ארוחת ערב", "ккал": "קק״ל", "Профиль": "פרופיל", "Профиль пока пустой": "הפרופיל ריק בינתיים", "Расскажи боту о себе: питание, аллергии, бюджет": "ספרו לבוט על עצמכם: תזונה, אלרגיות, תקציב", "Чтобы изменить, напиши об этом в чате «Спросить» или боту": "כדי לשנות, כתבו על כך בצ'אט «לשאול» או לבוט", "Как пользоваться": "איך משתמשים", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине.": "רשימת הקניות לפי חנויות. הקישו על פריט כדי לסמן אותו ופתחו את הקישור שלו בחנות.", "Что есть дома и что закончилось. Обновляется, когда ты говоришь об этом боту.": "מה יש בבית ומה נגמר. מתעדכן כשאתם מספרים לבוט.", "Твои заказы и суммы.": "ההזמנות והסכומים שלכם.", "Спросить": "לשאול", "Пиши как человеку: «что приготовить», «добавь яйца в корзину». Подсказки прячутся за звёздочкой.": "כתבו כמו לאדם: «מה לבשל», «הוסף ביצים לסל». הרמזים מוסתרים מאחורי הכוכב.", "Оплата": "תשלום", "OZI ничего не оплачивает и не просит пароли. Слот и оплату ты выбираешь сам в магазине.": "OZI לא משלם על כלום ולא מבקש סיסמאות. את המועד והתשלום אתם בוחרים בעצמכם בחנות.", "Сохранённые блюда": "מנות שמורות", "План на неделю": "תוכנית לשבוע", "Питание, аллергии, бюджет": "תזונה, אלרגיות, תקציב", "Коротко о разделах": "בקצרה על הפרקים", "Расширение для браузера": "תוסף לדפדפן", "Корзина в магазин одной кнопкой, с компьютера": "סל לחנות בלחיצה אחת, ממחשב", "Новый рецепт": "מתכון חדש", "Что приготовить из того, что дома?": "מה אפשר לבשל ממה שיש בבית?", "Список покупок на неделю": "רשימת קניות לשבוע", "Что у меня закончилось?": "מה נגמר לי?", "Напиши сообщение": "כתבו הודעה", "Спрашивай что угодно": "שאלו כל דבר", "Рецепты, что приготовить, что купить. Я знаю, что у тебя дома": "מתכונים, מה לבשל, מה לקנות. אני יודע מה יש לכם בבית", "Не получилось ответить, попробуй ещё раз": "לא הצלחתי לענות, נסו שוב", "Подсказки": "רמזים", "Не получилось загрузить": "הטעינה נכשלה", "Проверь интернет и попробуй ещё раз": "בדקו את החיבור ונסו שוב", "Корзина": "סל", "Скоро здесь": "בקרוב", "С OZI можно общаться двумя способами: в диалоге с ботом в Telegram или здесь, в разделе «Спросить». Это единое пространство: всё, что ты напишешь или добавишь в одном месте, сразу появится в другом.": "אפשר לדבר עם OZI בשתי דרכים: בצ'אט עם הבוט בטלגרם או כאן בחלק «לשאול». זה מרחב אחד משותף: כל מה שתכתבו או תוסיפו במקום אחד יופיע מיד בשני.", "Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине. Всё это можно добавить в свою корзину самому, войдя в свой аккаунт в магазине. А если пользоваться расширением для браузера, OZI соберёт корзину в магазине сам, и тебе останется только оплатить.": "רשימת הקניות לפי חנויות. הקישו על פריט כדי לסמן אותו ופתחו את הקישור שלו בחנות. אפשר להוסיף הכול לסל שלכם בעצמכם על ידי כניסה לחשבון שלכם בחנות. ואם משתמשים בתוסף לדפדפן, OZI מרכיב את הסל בחנות בשבילכם ונשאר רק לשלם.", "Что есть дома и что закончилось. Если что-то закончилось или нужно докупить, напиши об этом в чате бота или здесь, в «Спросить»: OZI сразу запомнит.": "מה יש בבית ומה נגמר. אם משהו נגמר או צריך לקנות עוד, כתבו על כך לבוט בטלגרם או כאן ב«לשאול»: OZI זוכר מיד.", "Имя": "שם", "Язык": "שפה", "Город и страна": "עיר ומדינה", "Питание": "תזונה", "Аллергии": "אלרגיות", "Кто в семье": "מי במשפחה", "Бюджет в неделю": "תקציב שבועי", "Магазины": "חנויות", "Любимые бренды": "מותגים אהובים", "Оборудование и время": "ציוד מטבח וזמן", "Правила": "כללים", "Не заполнено": "לא מולא", "Добавить": "הוסף", "Изменить": "שנה", "Сохранить": "שמור", "Отмена": "ביטול", "Не удалось сохранить": "השמירה נכשלה", "Здесь всегда можно добавить или поменять свои данные. Чем больше заполнено, тем точнее OZI подбирает продукты и рецепты.": "כאן תמיד אפשר להוסיף או לשנות את הפרטים. ככל שתמלאו יותר, OZI יבחר מוצרים ומתכונים טוב יותר."}};
  const LANGS = ['ru', 'en', 'es', 'de', 'he'];
  const pickLang = () => { let c = ''; try { c = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code) || ''; } catch (e) {} try { const q = new URLSearchParams(location.search).get('lang'); if (q) c = q; } catch (e) {} c = String(c || navigator.language || 'en').slice(0, 2).toLowerCase(); return LANGS.includes(c) ? c : 'en'; };
  const LANG = pickLang();
  const t = s => (LANG !== 'ru' && T[LANG] && T[LANG][s]) || s;
  document.documentElement.lang = LANG; if (LANG === 'he') document.documentElement.dir = 'rtl';
  const EXT = () => window.OZI_EXT + '?l=' + (LANG === 'ru' ? 'ru' : 'en');

  // ---- helpers
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in (attrs || {})) {
      if (k === 'class') el.className = attrs[k];
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  }
  const fmt = v => v >= 1000 ? Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : Number(v).toFixed(2);
  const safeUrl = u => /^https:\/\//i.test(u || '') ? u : null;
  const openLink = u => { if (tg && tg.openLink) tg.openLink(u); else window.open(u, '_blank', 'noopener'); };

  // short-lived cache for read screens: tab switches are instant, writes clear it
  const READ = new Set(['cart', 'fridge', 'spend', 'recipes', 'menu', 'profile']);
  let CACHE = {};
  function api(action, payload, opts) {
    const isRead = READ.has(action) && !payload;
    const c = isRead ? CACHE[action] : null;
    if (c && !(opts && opts.fresh) && Date.now() - c.t < 30000) return c.p;
    const p = rawApi(action, payload);
    if (isRead) {
      CACHE[action] = { t: Date.now(), p };
      p.catch(() => { if (CACHE[action] && CACHE[action].p === p) delete CACHE[action]; });
    } else if (action !== 'translate') {
      const clear = () => { CACHE = {}; };
      p.then(clear, clear);
    }
    return p;
  }
  async function rawApi(action, payload) {
    const r = await fetch(window.OZI_API, {
      method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(Object.assign({ action, initData: tg ? tg.initData : '' }, payload || {}))
    });
    if (!r.ok) throw new Error('api ' + r.status);
    return r.json();
  }
  const state = { user: null };
  // translations of product names (cached per language)
  let TR = {}; try { TR = JSON.parse(localStorage.getItem('ozi:tr:' + LANG) || '{}'); } catch (e) {}
  const trn = n => (TR[n] && String(TR[n]).trim()) || n;
  const trTried = new Set();
  async function ensureTr(d, quiet) {
    const names = [];
    (d.items || []).forEach(i => { [i.name, i.alt].forEach(n => { if (n && !TR[n] && !trTried.has(n)) names.push(n); }); });
    const list = [...new Set(names)].slice(0, 40);
    if (!list.length) return 0;
    list.forEach(n => trTried.add(n));
    const wait = !!quiet;
    try {
      const r = await api('translate', { names: list, lang: LANG });
      const m = r && r.map || {};
      let got = 0;
      list.forEach(n => { if (m[n]) { TR[n] = m[n]; got++; } });
      if (got) { try { localStorage.setItem('ozi:tr:' + LANG, JSON.stringify(TR)); } catch (e) {} if (!wait && window.__cur === 'cart') { lastCart = ''; screenCart(true).catch(() => {}); } }
      return got;
    } catch (e) { return 0; }
  }

  // ---- screens
  function loading() { view.replaceChildren(h('div', { class: 'spin' }, t('Загружаю…'))); }
  const pic = n => h('img', { class: 'pic', src: 'img/' + n + '.png?v=15', alt: '' });
  function empty(icon, text, sub) { return h('div', { class: 'empty' }, /^[a-z-]+$/.test(icon) ? pic(icon) : h('b', {}, icon), text, sub ? h('div', { class: 'mut' }, sub) : null); }

  function checkKey(cartId, i) { return 'ozi:' + cartId + ':' + i; }
  function itemRow(cartId, it, idx) {
    const key = checkKey(cartId, idx);
    let on = false; try { on = localStorage.getItem(key) === '1'; } catch (e) {}
    const cb = h('input', { type: 'checkbox', checked: on ? '' : null, onchange: e => { try { localStorage.setItem(key, e.target.checked ? '1' : '0'); } catch (x) {} } });
    if (on) cb.checked = true;
    const url = safeUrl(it.url);
    return h('div', { class: 'row' },
      h('label', {}, cb, h('span', { class: 'n' }, trn(it.name), it.qty ? [' ', h('i', {}, it.qty)] : null, trn(it.name) !== it.name ? h('small', { class: 'orig' }, it.name) : null)),
      it.price ? h('span', { class: 'p' }, fmt(it.price) + ' ' + (it.cur || '€')) : null,
      url ? h('a', { class: 'btn', href: url, onclick: e => { e.preventDefault(); openLink(url); } }, t('Открыть')) : null);
  }

  let lastCart = '', polls = 0, relinkUntil = 0;
  const lacks = i => i.status !== 'нет' && !i.url && (!i.status || i.status === 'без ссылки');
  const isPending = d => {
    const hv = (d.items || []).filter(i => i.status !== 'нет');
    const fresh = typeof d.ageSec === 'number' && d.ageSec < 240;
    return (fresh && hv.some(i => !i.status && !i.url)) || (Date.now() < relinkUntil && hv.some(lacks));
  };
  async function screenCart(silent) {
    if (!silent) { loading(); polls = 0; lastCart = ''; }
    const d = await api('cart', undefined, { fresh: !!silent });
    const sig = JSON.stringify(d);
    if (silent && sig === lastCart) return schedulePoll(d);
    lastCart = sig;
    if (d.error) return view.replaceChildren(empty('crown', t('Открой приложение через бота в Telegram')));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    if (!d.items || !d.items.length) return view.replaceChildren(empty('receipt', t('Корзины пока нет'), t('Попроси бота собрать её в чате')),
      h('button', { class: 'btn big', onclick: () => { window.__prefill = t('Собери корзину на неделю'); location.hash = '#chat'; } }, t('Собрать корзину')));
    if ((d.items || []).some(i => [i.name, i.alt].some(n => n && !TR[n] && !trTried.has(n)))) {
      view.replaceChildren(h('div', { class: 'spin' }, t('Загружаю…')));
      let ok = false;
      const p = ensureTr(d, true).then(g => { ok = true; return g; });
      await Promise.race([p, new Promise(r => setTimeout(r, 9000))]);
      if (!ok) p.then(g => { if (g && window.__cur === 'cart') { lastCart = ''; screenCart(true).catch(() => {}); } });
    }
    const have = d.items.filter(i => i.status !== 'нет');
    const miss = d.items.filter(i => i.status === 'нет');
    const pending = isPending(d);
    const groups = {};
    have.forEach((it, idx) => { it._i = idx; (groups[it.store || '—'] = groups[it.store || '—'] || []).push(it); });
    const out = [h('div', { class: 'mut' }, t('Тапни на товар, чтобы вычеркнуть'))];
    Object.keys(groups).forEach((s, k) => {
      let sum = 0, cur = '€';
      groups[s].forEach(i => { sum += Number(i.price) || 0; if (i.cur) cur = i.cur; });
      out.push(h('section', { class: 'store c' + (k % 4) },
        h('h2', {}, s), h('div', { class: 'card' }, groups[s].map(i => itemRow(d.cart, i, i._i))),
        h('div', { class: 'tot' }, h('span', {}, t('Итого, примерно')), h('b', {}, fmt(sum) + ' ' + cur))));
    });
    if (miss.length) {
      out.push(h('section', { class: 'store miss' }, h('h2', {}, t('Нет в наличии')),
        h('div', { class: 'card' }, miss.map(it => {
          const au = safeUrl(it.altUrl);
          return h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:0' },
            h('span', { class: 'x' }, trn(it.name)), ' ', h('span', { class: 'na' }, t('нет в наличии') + (it.store ? ' · ' + it.store : '')),
            it.alt && au ? h('div', { class: 'alt' }, t('Можно заменить на: '), h('b', {}, trn(it.alt)), it.altPrice ? ' · ' + fmt(it.altPrice) + ' ' + (it.cur || '€') : '')
                         : h('div', { class: 'alt' }, t('Замены не нашлось, лучше выбрать самому'))),
            au ? h('a', { class: 'btn', href: au, onclick: e => { e.preventDefault(); openLink(au); } }, t('Открыть')) : null);
        }))));
    }
    out.push(h('a', { class: 'btn big ghost', href: EXT(), onclick: e => { e.preventDefault(); openLink(EXT()); } },
      t('Положить всё в корзину магазина одной кнопкой')),
      h('div', { class: 'mut' }, t('Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.')));
    if (pending) out.unshift(h('div', { class: 'mut' }, t('⏳ Ищу ссылки на товары. Это может занять несколько минут, страница обновится сама')));
    else if (have.some(lacks)) out.unshift(h('button', { class: 'btn big', onclick: async e => {
      e.target.disabled = true;
      try { await api('relink'); relinkUntil = Date.now() + 240000; polls = 0; lastCart = ''; screenCart(true).catch(() => {}); }
      catch (x) { e.target.disabled = false; }
    } }, t('Собрать корзину')));
    view.replaceChildren(...out);
    schedulePoll(d, pending);
    ensureTr(d);
  }
  function schedulePoll(d, pending) {
    if (pending === undefined) pending = isPending(d);
    if (!pending || polls >= (Date.now() < relinkUntil ? 30 : 12)) return;
    polls++;
    setTimeout(() => { if (window.__cur === 'cart') screenCart(true).catch(() => {}); }, 8000);
  }

  const soon = (icon, title, text) => () => view.replaceChildren(h('h2', { class: 'plain' }, title), empty(icon, t('Скоро здесь'), text));
  const qtyFmt = n => String(Math.round(n * 100) / 100).replace('.', ',');

  async function screenFridge() {
    loading();
    const d = await api('fridge');
    if (d.error) return view.replaceChildren(empty('crown', t('Открой приложение через бота в Telegram')));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    const all = d.fridge || [];
    if (!all.length) return view.replaceChildren(h('h2', { class: 'plain' }, t('Холодильник')), empty('fridge-open', t('Пока пусто'), t('Расскажи боту, что у тебя дома, и оно появится здесь')));
    const have = all.filter(i => i.qty > 0), out = all.filter(i => !(i.qty > 0));
    const list = a => h('div', { class: 'card' }, a.map(i => h('div', { class: 'row' }, h('span', { class: 'n' }, i.name), h('span', { class: 'qty' }, i.qty > 0 ? qtyFmt(i.qty) : '0'))));
    const res = [h('h2', { class: 'plain' }, t('Холодильник'))];
    res.push(h('section', { class: 'store c1' }, h('h2', {}, t('Дома') + ' · ' + have.length), have.length ? list(have) : h('div', { class: 'mut' }, t('Ничего нет'))));
    if (out.length) res.push(h('section', { class: 'store miss' }, h('h2', {}, t('Закончилось') + ' · ' + out.length), list(out)));
    view.replaceChildren(...res);
  }

  const dateFmt = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); if (!m) return s; try { return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)).toLocaleDateString(LANG, { day: 'numeric', month: 'long', timeZone: 'UTC' }); } catch (e) { return s; } };
  async function screenSpend() {
    loading();
    const d = await api('spend');
    if (d.error) return view.replaceChildren(empty('crown', t('Открой приложение через бота в Telegram')));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    const o = d.orders || [];
    if (!o.length) return view.replaceChildren(h('h2', { class: 'plain' }, t('Траты')), empty('piggy', t('Покупок пока нет'), t('Здесь будут твои заказы и суммы')));
    const total = o.reduce((a, x) => a + x.sum, 0);
    const res = [h('h2', { class: 'plain' }, t('Траты')),
      h('section', { class: 'store c2' }, h('h2', {}, t('Всего')), h('div', { class: 'big' }, fmt(total)), h('div', { class: 'mut w' }, o.length + ' ' + t('заказ(ов), суммы в валюте магазина')))];
    res.push(h('section', { class: 'store c0' }, h('h2', {}, t('Заказы')), h('div', { class: 'card' }, o.map(x =>
      h('div', { class: 'row' }, h('span', { class: 'n' }, x.store || t('Заказ'), h('i', {}, ' ' + dateFmt(x.date))), h('span', { class: 'qty' }, fmt(x.sum)))))));
    view.replaceChildren(...res);
  }

  const back = () => h('a', { class: 'back', href: '#more' }, '← ' + t('Ещё'));
  const needTg = () => view.replaceChildren(empty('crown', t('Открой приложение через бота в Telegram')));

  async function screenRecipes() {
    loading();
    const d = await api('recipes');
    if (d.error) return needTg();
    const r = d.recipes || [];
    if (!r.length) return view.replaceChildren(back(), h('h2', { class: 'plain' }, t('Рецепты')), empty('milk', t('Пока нет сохранённых рецептов'), t('Утверждённые блюда появятся здесь')));
    view.replaceChildren(back(), h('h2', { class: 'plain' }, t('Рецепты')), ...r.map((x, k) =>
      h('details', { class: 'store c' + (k % 4) + ' rec' },
        h('summary', {}, h('span', { class: 'rt' }, x.name), x.meal ? h('i', {}, x.meal) : null, x.times > 1 ? h('em', {}, '×' + x.times) : null),
        h('div', { class: 'card txt' },
          x.photo && safeUrl(x.photo) ? h('img', { class: 'ph', src: x.photo, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : null,
          x.ingr ? [h('b', {}, t('Ингредиенты')), h('div', {}, x.ingr)] : null,
          x.recipe ? [h('b', {}, t('Как готовить')), h('div', {}, x.recipe)] : null))));
  }

  async function screenMenu() {
    loading();
    const d = await api('menu');
    if (d.error) return needTg();
    const m = d.menu || [];
    if (!m.length) return view.replaceChildren(back(), h('h2', { class: 'plain' }, t('Меню')), empty('cheese', t('Меню пока нет'), t('Попроси составить меню на неделю в чате «Спросить»')));
    const weeks = {};
    m.forEach(x => { (weeks[x.week || '—'] = weeks[x.week || '—'] || []).push(x); });
    const ws = Object.keys(weeks).sort().reverse();
    const out = [back(), h('h2', { class: 'plain' }, t('Меню'))];
    ws.slice(0, 2).forEach((w, wi) => {
      out.push(h('div', { class: 'mut' }, t('Неделя с ') + dateFmt(w) + (weeks[w][0].status ? ' · ' + weeks[w][0].status : '')));
      weeks[w].sort((p, q) => (p.date || '') < (q.date || '') ? -1 : 1).forEach((x, k) => {
        const meal = (t, v) => v ? h('div', { class: 'meal' }, h('b', {}, t), ' ' + v) : null;
        out.push(h('section', { class: 'store c' + ((k + wi) % 4) }, h('h2', {}, x.day), h('div', { class: 'card txt' },
          meal(t('Завтрак'), x.b), meal(t('Обед'), x.l), meal(t('Ужин'), x.d),
          x.kcal ? h('div', { class: 'mut' }, x.kcal + ' ' + t('ккал') + ' · ' + (LANG === 'ru' ? 'Б' : 'P') + ' ' + x.p + ' · ' + (LANG === 'ru' ? 'Ж' : 'F') + ' ' + x.f + ' · ' + (LANG === 'ru' ? 'У' : 'C') + ' ' + x.c) : null)));
      });
    });
    view.replaceChildren(...out);
  }

  async function screenProfile() {
    loading();
    const d = await api('profile');
    if (d.error) return needTg();
    const p = d.profile || [];
    const rows = p.map(x => {
      const row = h('div', { class: 'row pf' });
      const draw = () => {
        const val = h('div', { class: 'v' }, x.v ? x.v : h('span', { class: 'mut' }, t('Не заполнено')));
        const btn = h('button', { class: 'lnk', onclick: edit }, x.v ? t('Изменить') : t('Добавить'));
        row.replaceChildren(h('b', {}, t(x.k)), val, btn);
      };
      const edit = () => {
        const ta = h('textarea', { rows: 2 }); ta.value = x.v || '';
        const save = h('button', { class: 'btn sm', onclick: async () => {
          save.disabled = true;
          try { const r = await api('profile_save', { fields: { [x.k]: ta.value.trim() } }); if (!r || !r.records) throw new Error('x'); x.v = ta.value.trim(); draw(); }
          catch (e) { save.disabled = false; save.textContent = t('Не удалось сохранить'); }
        } }, t('Сохранить'));
        row.replaceChildren(h('b', {}, t(x.k)), ta, h('div', { class: 'acts' }, save, h('button', { class: 'lnk', onclick: draw }, t('Отмена'))));
        ta.focus();
      };
      draw();
      return row;
    });
    view.replaceChildren(back(), h('h2', { class: 'plain' }, t('Профиль')),
      h('div', { class: 'card kv' }, rows),
      h('div', { class: 'mut' }, t('Здесь всегда можно добавить или поменять свои данные. Чем больше заполнено, тем точнее OZI подбирает продукты и рецепты.')));
  }

  function screenHelp() {
    const tip = (t, x) => h('div', { class: 'row tip' }, h('b', {}, t), h('div', { class: 'v' }, x));
    view.replaceChildren(back(), h('h2', { class: 'plain' }, t('Как пользоваться')), h('div', { class: 'card txt' }, t('С OZI можно общаться двумя способами: в диалоге с ботом в Telegram или здесь, в разделе «Спросить». Это единое пространство: всё, что ты напишешь или добавишь в одном месте, сразу появится в другом.')), h('div', { class: 'card kv' },
      tip(t('Корзина'), t('Здесь список покупок по магазинам. Тапни на товар, чтобы вычеркнуть, и открой ссылку на него в магазине. Всё это можно добавить в свою корзину самому, войдя в свой аккаунт в магазине. А если пользоваться расширением для браузера, OZI соберёт корзину в магазине сам, и тебе останется только оплатить.')),
      tip(t('Холодильник'), t('Что есть дома и что закончилось. Если что-то закончилось или нужно докупить, напиши об этом в чате бота или здесь, в «Спросить»: OZI сразу запомнит.')),
      tip(t('Траты'), t('Твои заказы и суммы.')),
      tip(t('Спросить'), t('Пиши как человеку: «что приготовить», «добавь яйца в корзину». Подсказки прячутся за звёздочкой.')),
      tip(t('Оплата'), t('OZI ничего не оплачивает и не просит пароли. Слот и оплату ты выбираешь сам в магазине.'))));
  }

  function screenMore() {
    const go = (hash, pic, title, sub, cls) => h('a', { class: 'tile ' + cls, href: '#' + hash }, h('img', { src: 'img/' + pic + '.png?v=15', alt: '' }), h('div', {}, h('b', {}, title), h('span', {}, sub)));
    view.replaceChildren(h('h2', { class: 'plain' }, t('Ещё')),
      go('recipes', 'milk', t('Рецепты'), t('Сохранённые блюда'), 'c0'),
      go('menu', 'cheese', t('Меню'), t('План на неделю'), 'c1'),
      go('profile', 'heart', t('Профиль'), t('Питание, аллергии, бюджет'), 'c2'),
      go('help', 'sparkle', t('Как пользоваться'), t('Коротко о разделах'), 'c3'),
      h('a', { class: 'tile c4', href: EXT(), onclick: e => { e.preventDefault(); openLink(EXT()); } },
        h('img', { src: 'img/phone.png?v=15', alt: '' }), h('div', {}, h('b', {}, t('Расширение для браузера')), h('span', {}, t('Корзина в магазин одной кнопкой, с компьютера')))));
  }

  // ---- chat
  let chatLog = [];
  try { chatLog = JSON.parse(localStorage.getItem('ozi:chat') || '[]'); } catch (e) {}
  const saveChat = () => { try { localStorage.setItem('ozi:chat', JSON.stringify(chatLog.slice(-30))); } catch (e) {} };
  const CHIPS = [t('Новый рецепт'), t('Что приготовить из того, что дома?'), t('Список покупок на неделю'), t('Что у меня закончилось?')];
  function screenChat() {
    const list = h('div', { class: 'msgs' });
    const chips = h('div', { class: 'chips' });
    const input = h('input', { type: 'text', placeholder: t('Напиши сообщение'), enterkeyhint: 'send' });
    let busy = false;
    const toBottom = () => { const l = list.lastElementChild; if (l && l.scrollIntoView) l.scrollIntoView({ block: 'end', behavior: 'smooth' }); };
    const draw = () => {
      list.replaceChildren(...chatLog.map(m => h('div', { class: 'msg ' + m.r }, m.t)));
      empt.hidden = chatLog.length > 0;
      chips.hidden = chatLog.length > 0 ? !chipsOpen : false;
      more.hidden = chatLog.length === 0;
    };
    let chipsOpen = false;
    const empt = empty('heart', t('Спрашивай что угодно'), t('Рецепты, что приготовить, что купить. Я знаю, что у тебя дома'));
    const send = async text => {
      text = (text || '').trim(); if (!text || busy) return;
      busy = true; input.value = ''; chipsOpen = false;
      const hist = chatLog.slice(-8);
      chatLog.push({ r: 'user', t: text }); draw();
      const typing = h('div', { class: 'msg bot typing' }, '···'); list.append(typing); toBottom();
      try {
        const d = await api('chat', { text, history: hist });
        chatLog.push({ r: 'bot', t: d.error ? t('Открой приложение через бота в Telegram') : (d.reply || t('Не получилось ответить, попробуй ещё раз')) });
      } catch (e) { chatLog.push({ r: 'bot', t: t('Не получилось ответить, попробуй ещё раз') }); }
      busy = false; saveChat(); draw(); toBottom();
    };
    chips.append(...CHIPS.map(c => h('button', { onclick: () => send(c) }, c)));
    const more = h('button', { class: 'more', 'aria-label': t('Подсказки'), onclick: () => { chipsOpen = !chipsOpen; chips.hidden = !chipsOpen; } }, '✦');
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(input.value); });
    view.replaceChildren(h('h2', { class: 'plain' }, t('Спросить')), empt, list,
      h('div', { class: 'dock' }, chips, h('div', { class: 'bar' }, more, input, h('button', { class: 'go', onclick: () => send(input.value) }, '↑'))));
    draw();
    if (chatLog.length) setTimeout(toBottom, 50);
    if (window.__prefill) { const p = window.__prefill; window.__prefill = null; setTimeout(() => send(p), 150); }
  }

  const screens = {
    chat: screenChat,
    cart: screenCart,
    fridge: screenFridge,
    spend: screenSpend,
    more: screenMore,
    recipes: screenRecipes,
    menu: screenMenu,
    profile: screenProfile,
    help: screenHelp
  };

  function route() {
    let hs = (location.hash || '').slice(1).split(/[&?]/)[0];
    if (!screens[hs]) { try { const go = new URLSearchParams(location.search).get('go'); if (go && !window.__went) hs = go; } catch (e) {} }
    window.__went = true;
    if (!screens[hs]) hs = 'chat';
    const name = screens[hs] ? hs : 'chat'; window.__cur = name;
    document.querySelectorAll('#tabs a').forEach(a => { const sp = a.querySelector('span'); if (sp && !sp.dataset.done) { sp.textContent = t(({ cart: 'Корзина', fridge: 'Холодильник', spend: 'Траты', chat: 'Спросить', more: 'Ещё' })[a.dataset.t]); sp.dataset.done = '1'; } a.classList.toggle('on', a.dataset.t === name || (name !== 'cart' && ['recipes','menu','profile','help'].includes(name) && a.dataset.t === 'more')); });
    Promise.resolve(screens[name]()).catch(() => view.replaceChildren(empty('sparkle', t('Не получилось загрузить'), t('Проверь интернет и попробуй ещё раз'))));
  }
  window.addEventListener('hashchange', route);
  route();
  // warm the other screens one by one in the background
  if (tg && tg.initData) {
    const warm = ['cart', 'fridge', 'spend', 'menu', 'recipes', 'profile'];
    const next = () => { const a = warm.shift(); if (!a) return; api(a).catch(() => {}).then(() => setTimeout(next, 400)); };
    setTimeout(next, 2500);
  }
})();
