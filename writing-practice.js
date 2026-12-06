window.VilkaWriting = {
  checks: {
    ru: [
      'Я ответил(а) на все части задания.',
      'Я использовал(а) полезные фразы и связал(а) предложения.',
      'Я проверил(а) окончания, литовские буквы и пунктуацию.'
    ],
    en: [
      'I answered every part of the task.',
      'I used useful phrases and connected my sentences.',
      'I checked endings, Lithuanian letters, and punctuation.'
    ]
  },
  levels: {
    A1: [
      {
        id: 'a1-introduction', min: 15, max: 55,
        title: { ru: 'Представься', en: 'Introduce yourself' },
        task: {
          ru: 'Напиши 4–6 коротких предложений: как тебя зовут, откуда ты, где живёшь, чем занимаешься и что тебе нравится.',
          en: 'Write 4–6 short sentences: your name, where you are from, where you live, what you do, and one thing you like.'
        },
        bank: [
          ['Mano vardas ...', 'Меня зовут ...', 'My name is ...'],
          ['Esu iš ...', 'Я из ...', 'I am from ...'],
          ['Gyvenu ...', 'Я живу ...', 'I live ...'],
          ['Man patinka ...', 'Мне нравится ...', 'I like ...'],
          ['Mokausi lietuvių kalbos.', 'Я учу литовский язык.', 'I am learning Lithuanian.']
        ],
        model: {
          lt: 'Sveiki! Mano vardas Lina. Esu iš Latvijos, bet dabar gyvenu Kaune. Dirbu kavinėje ir mokausi lietuvių kalbos. Laisvalaikiu mėgstu skaityti ir vaikščioti parke.',
          ru: 'Здравствуйте! Меня зовут Лина. Я из Латвии, но сейчас живу в Каунасе. Я работаю в кафе и учу литовский. В свободное время люблю читать и гулять в парке.',
          en: 'Hello! My name is Lina. I am from Latvia, but now I live in Kaunas. I work in a café and learn Lithuanian. In my free time I like reading and walking in the park.'
        }
      },
      {
        id: 'a1-invitation', min: 15, max: 50,
        title: { ru: 'Приглашение другу', en: 'Invite a friend' },
        task: {
          ru: 'Напиши другу короткое сообщение: предложи встретиться, укажи день, место и время, спроси, подходит ли ему план.',
          en: 'Write a short message to a friend: suggest meeting, give a day, place, and time, and ask if the plan works.'
        },
        bank: [
          ['Ar nori susitikti?', 'Хочешь встретиться?', 'Would you like to meet?'],
          ['šeštadienį', 'в субботу', 'on Saturday'],
          ['Susitikime prie ...', 'Давай встретимся у ...', 'Let’s meet by ...'],
          ['Ar tau tinka?', 'Тебе подходит?', 'Does that work for you?']
        ],
        model: {
          lt: 'Labas, Tomai! Ar nori šeštadienį susitikti? Galime eiti į parką ir gerti kavą. Susitikime prie stoties trečią valandą. Parašyk, ar tau tinka. Iki!',
          ru: 'Привет, Томас! Хочешь встретиться в субботу? Можем пойти в парк и выпить кофе. Давай встретимся у вокзала в три часа. Напиши, подходит ли тебе. Пока!',
          en: 'Hi, Tomas! Would you like to meet on Saturday? We can go to the park and have coffee. Let’s meet by the station at three. Write back and tell me if that works. Bye!'
        }
      },
      {
        id: 'a1-routine', min: 15, max: 55,
        title: { ru: 'Мой обычный день', en: 'My usual day' },
        task: {
          ru: 'Опиши обычный будний день в 4–6 предложениях: когда встаёшь, что делаешь утром, днём и вечером.',
          en: 'Describe a usual weekday in 4–6 sentences: when you get up and what you do in the morning, afternoon, and evening.'
        },
        bank: [
          ['Atsikeliu ... valandą.', 'Я встаю в ... часов.', 'I get up at ...'],
          ['Ryte ...', 'Утром ...', 'In the morning ...'],
          ['Po darbo ...', 'После работы ...', 'After work ...'],
          ['Vakare ...', 'Вечером ...', 'In the evening ...']
        ],
        model: {
          lt: 'Darbo dienomis keliuosi septintą valandą. Pusryčiauju namuose, o paskui važiuoju į darbą. Po darbo einu į parduotuvę arba sportuoju. Vakare vakarieniauju ir skaitau knygą. Einu miegoti apie vienuoliktą.',
          ru: 'В будни я встаю в семь часов. Завтракаю дома, а потом еду на работу. После работы иду в магазин или занимаюсь спортом. Вечером ужинаю и читаю книгу. Ложусь спать около одиннадцати.',
          en: 'On weekdays I get up at seven. I have breakfast at home and then go to work. After work I go to the shop or exercise. In the evening I have dinner and read a book. I go to bed around eleven.'
        }
      }
    ],
    A2: [
      {
        id: 'a2-weekend-email', min: 25, max: 90,
        title: { ru: 'Письмо о планах', en: 'An email about plans' },
        task: {
          ru: 'Напиши знакомому короткое письмо о планах на выходные. Укажи, куда поедешь, с кем, что хочешь увидеть и что делать, если пойдёт дождь.',
          en: 'Write a short email to someone you know about your weekend plans. Say where you will go, with whom, what you want to see, and what you will do if it rains.'
        },
        bank: [
          ['Šį savaitgalį ketinu ...', 'В эти выходные собираюсь ...', 'This weekend I plan to ...'],
          ['važiuosiu į ...', 'поеду в ...', 'I will go to ...'],
          ['Jeigu lis, ...', 'Если будет дождь, ...', 'If it rains, ...'],
          ['Labai laukiu, nes ...', 'Очень жду, потому что ...', 'I am looking forward to it because ...']
        ],
        model: {
          lt: 'Labas, Egle! Šį savaitgalį ketinu važiuoti į Trakus su sese. Norime pasivaikščioti prie ežero ir paragauti kibinų. Šeštadienį išvyksime ryte, kad turėtume daugiau laiko. Jeigu lis, aplankysime pilį ir užsuksime į kavinę. Vakare grįšime į Vilnių. O kokie tavo planai?',
          ru: 'Привет, Эгле! В эти выходные я собираюсь поехать в Тракай с сестрой. Мы хотим погулять у озера и попробовать кибинай. В субботу выедем утром, чтобы у нас было больше времени. Если будет дождь, посетим замок и зайдём в кафе. Вечером вернёмся в Вильнюс. А какие у тебя планы?',
          en: 'Hi, Eglė! This weekend I plan to go to Trakai with my sister. We want to walk by the lake and try kibinai. We will leave on Saturday morning so that we have more time. If it rains, we will visit the castle and stop at a café. We will return to Vilnius in the evening. What are your plans?'
        }
      },
      {
        id: 'a2-trip-story', min: 25, max: 95,
        title: { ru: 'Небольшая поездка', en: 'A short trip' },
        task: {
          ru: 'Расскажи о недавней поездке: куда ездил(а), как добирался(ась), что делал(а) и что понравилось больше всего.',
          en: 'Write about a recent trip: where you went, how you travelled, what you did, and what you liked most.'
        },
        bank: [
          ['Praėjusį savaitgalį ...', 'В прошлые выходные ...', 'Last weekend ...'],
          ['Nuvažiavome autobusu.', 'Мы поехали на автобусе.', 'We went by bus.'],
          ['Pirmiausia ..., paskui ...', 'Сначала ..., потом ...', 'First ..., then ...'],
          ['Labiausiai patiko ...', 'Больше всего понравилось ...', 'I liked ... the most.']
        ],
        model: {
          lt: 'Praėjusį savaitgalį su draugais nuvažiavome į Klaipėdą. Iš Vilniaus keliavome traukiniu, todėl galėjome ramiai skaityti ir kalbėtis. Atvykę pirmiausia pasivaikščiojome senamiestyje, o paskui nuėjome prie jūros. Vėjas buvo stiprus, bet oras buvo saulėtas. Vakare valgėme žuvies restorane. Labiausiai man patiko pasivaikščiojimas prie vandens.',
          ru: 'В прошлые выходные мы с друзьями ездили в Клайпеду. Из Вильнюса мы ехали на поезде, поэтому могли спокойно читать и разговаривать. Приехав, сначала погуляли в старом городе, а потом пошли к морю. Ветер был сильный, но погода солнечная. Вечером ели в рыбном ресторане. Больше всего мне понравилась прогулка у воды.',
          en: 'Last weekend my friends and I went to Klaipėda. We travelled from Vilnius by train, so we could read and talk quietly. After arriving, we first walked around the old town and then went to the sea. The wind was strong, but the weather was sunny. In the evening we ate at a fish restaurant. I liked the walk by the water most.'
        }
      },
      {
        id: 'a2-repair-request', min: 25, max: 85,
        title: { ru: 'Вежливая просьба', en: 'A polite request' },
        task: {
          ru: 'Напиши владельцу квартиры или сотруднику службы короткое сообщение: опиши бытовую проблему, когда она началась и о чём ты просишь.',
          en: 'Write a short message to a landlord or service worker: describe a household problem, when it began, and what you are asking for.'
        },
        bank: [
          ['Norėčiau pranešti, kad ...', 'Хотел(а) бы сообщить, что ...', 'I would like to let you know that ...'],
          ['Nuo vakar neveikia ...', 'Со вчерашнего дня не работает ...', '... has not worked since yesterday.'],
          ['Gal galėtumėte ...?', 'Не могли бы вы ...?', 'Could you ...?'],
          ['Kada būtų patogu?', 'Когда вам было бы удобно?', 'When would be convenient?']
        ],
        model: {
          lt: 'Laba diena, norėčiau pranešti, kad nuo vakar neveikia virtuvės maišytuvas. Iš čiaupo nuolat laša vanduo. Ar galėtumėte atsiųsti meistrą šią savaitę? Man patogu trečiadienį po penktos valandos arba ketvirtadienį ryte. Parašykite, kada būtų patogu jums. Ačiū!',
          ru: 'Добрый день, хотел(а) бы сообщить, что со вчерашнего дня не работает кухонный кран. Из него постоянно капает вода. Не могли бы вы прислать мастера на этой неделе? Мне удобно в среду после пяти или в четверг утром. Напишите, когда вам удобно. Спасибо!',
          en: 'Good afternoon, I would like to let you know that the kitchen tap has not worked since yesterday. Water is dripping constantly. Could you send a repair person this week? Wednesday after five or Thursday morning works for me. Please write when it would be convenient for you. Thank you!'
        }
      }
    ],
    B1: [
      {
        id: 'b1-city-opinion', min: 45, max: 140,
        title: { ru: 'Мнение с аргументами', en: 'An opinion with reasons' },
        task: {
          ru: 'Напиши короткое мнение о жизни в городе или небольшом населённом пункте. Назови два преимущества, один недостаток и объясни, какой вариант предпочитаешь.',
          en: 'Write a short opinion about living in a city or a small town. Give two advantages, one disadvantage, and explain which option you prefer.'
        },
        bank: [
          ['Mano nuomone, ...', 'По моему мнению, ...', 'In my opinion, ...'],
          ['Viena vertus ..., kita vertus ...', 'С одной стороны ..., с другой стороны ...', 'On the one hand ..., on the other hand ...'],
          ['Didžiausias privalumas yra ...', 'Главное преимущество — ...', 'The main advantage is ...'],
          ['Nors ..., vis tiek ...', 'Хотя ..., всё же ...', 'Although ..., still ...']
        ],
        model: {
          lt: 'Mano nuomone, gyvenimas mieste yra patogus, bet ne visiems tinkamas. Didžiausias privalumas yra paslaugų ir darbo vietų pasirinkimas. Be to, mieste lengviau naudotis viešuoju transportu. Kita vertus, centre dažnai būna triukšminga, o būstas brangus. Nors mažame miestelyje pasirinkimas mažesnis, ten paprastai ramiau. Aš rinkčiausi miestą prie parko, nes taip būtų galima suderinti patogumą ir poilsį.',
          ru: 'По моему мнению, жизнь в городе удобна, но подходит не всем. Главное преимущество — выбор услуг и рабочих мест. Кроме того, в городе проще пользоваться общественным транспортом. С другой стороны, в центре часто шумно, а жильё дорогое. Хотя в небольшом городе выбор меньше, там обычно спокойнее. Я бы выбрал(а) город рядом с парком, потому что так можно совместить удобство и отдых.',
          en: 'In my opinion, city life is convenient but not suitable for everyone. The main advantage is the choice of services and jobs. It is also easier to use public transport in a city. On the other hand, the centre is often noisy and housing is expensive. Although a small town offers fewer choices, it is usually quieter. I would choose a city near a park because it would combine convenience and relaxation.'
        }
      },
      {
        id: 'b1-memorable-event', min: 45, max: 140,
        title: { ru: 'Запомнившееся событие', en: 'A memorable event' },
        task: {
          ru: 'Расскажи о событии, которое хорошо запомнилось. Опиши, что произошло сначала, что случилось потом, как ты себя чувствовал(а) и почему это важно.',
          en: 'Write about an event you remember well. Describe what happened first, what happened next, how you felt, and why it matters to you.'
        },
        bank: [
          ['Iš pradžių ...', 'Сначала ...', 'At first ...'],
          ['Netrukus ...', 'Вскоре ...', 'Soon ...'],
          ['Tuo metu jaučiausi ...', 'В тот момент я чувствовал(а) ...', 'At that moment I felt ...'],
          ['Šis įvykis man svarbus, nes ...', 'Это событие важно для меня, потому что ...', 'This event matters to me because ...']
        ],
        model: {
          lt: 'Praėjusį pavasarį pirmą kartą dalyvavau miesto bėgime. Iš pradžių jaudinausi, nes nežinojau, ar įveiksiu visą trasą. Netrukus sutikau kaimynę, kuri taip pat bėgo, todėl nusprendėme laikytis kartu. Bėgome lėtai ir kalbėjomės. Finišą pasiekėme vėliau už daugelį dalyvių, bet buvome labai patenkintos. Šis įvykis man svarbus, nes supratau, kad galiu siekti tikslo neturėdama patirties.',
          ru: 'Прошлой весной я впервые участвовал(а) в городском забеге. Сначала я волновался(ась), потому что не знал(а), смогу ли преодолеть всю дистанцию. Вскоре я встретил(а) соседку, которая тоже бежала, и мы решили держаться вместе. Мы бежали медленно и разговаривали. Мы финишировали позже многих участников, но были очень довольны. Это событие важно для меня, потому что я понял(а), что могу стремиться к цели, даже если у меня нет опыта.',
          en: 'Last spring I took part in a city run for the first time. At first I was nervous because I did not know whether I could finish the whole route. Soon I met a neighbour who was also running, so we decided to stay together. We ran slowly and talked. We finished later than many participants, but we were very pleased. This event matters to me because I realised I can work towards a goal even without experience.'
        }
      },
      {
        id: 'b1-service-email', min: 45, max: 130,
        title: { ru: 'Письмо в службу поддержки', en: 'An email to customer support' },
        task: {
          ru: 'Напиши службе поддержки о проблеме с купленной услугой или товаром. Укажи, что произошло, когда ты уже обращался(ась) и какого решения ждёшь.',
          en: 'Write to customer support about a problem with a service or product. Say what happened, when you contacted them before, and what resolution you expect.'
        },
        bank: [
          ['Kreipiuosi dėl ...', 'Обращаюсь по поводу ...', 'I am contacting you about ...'],
          ['Problema kilo ...', 'Проблема возникла ...', 'The problem occurred ...'],
          ['Jau bandžiau ..., tačiau ...', 'Я уже пробовал(а) ..., однако ...', 'I have already tried ..., but ...'],
          ['Prašyčiau ...', 'Прошу ...', 'I would ask you to ...']
        ],
        model: {
          lt: 'Laba diena, kreipiuosi dėl interneto ryšio mano bute. Problema kilo prieš tris dienas: ryšys nuolat nutrūksta, ypač vakare. Jau paleidau maršrutizatorių iš naujo ir patikrinau laidus, tačiau tai nepadėjo. Vakar jau kreipiausi į jūsų pagalbos tarnybą, bet atsakymo dar negavau. Prašyčiau patikrinti ryšį arba pasiūlyti kitą sprendimą. Galiu priimti techniką darbo dienomis po ketvirtos valandos. Lauksiu jūsų atsakymo.',
          ru: 'Добрый день, обращаюсь по поводу интернет-соединения в моей квартире. Проблема возникла три дня назад: связь постоянно пропадает, особенно вечером. Я уже перезагрузил(а) маршрутизатор и проверил(а) кабели, но это не помогло. Вчера я уже обращался(ась) в вашу службу поддержки, но пока не получил(а) ответа. Прошу проверить соединение или предложить другое решение. Я могу принять специалиста в будние дни после четырёх часов. Буду ждать вашего ответа.',
          en: 'Good afternoon, I am contacting you about the internet connection in my flat. The problem started three days ago: the connection keeps dropping, especially in the evening. I have already restarted the router and checked the cables, but that did not help. I contacted your support team yesterday and have yet to hear back. Please check the connection or suggest another solution. I can meet a technician on weekdays after four. I look forward to your reply.'
        }
      }
    ],
    B2: [
      {
        id: 'b2-public-transport', min: 80, max: 210,
        title: { ru: 'Аргументированное мнение', en: 'A reasoned opinion' },
        task: {
          ru: 'Напиши текст для городского форума: стоит ли городу больше инвестировать в общественный транспорт? Сформулируй позицию, приведи два аргумента, учти противоположную точку зрения и сделай вывод.',
          en: 'Write a post for a city forum: should the city invest more in public transport? State your position, give two reasons, address an opposing view, and conclude.'
        },
        bank: [
          ['Svarbu atsižvelgti į ...', 'Важно учитывать ...', 'It is important to take ... into account.'],
          ['Pirma ..., antra ...', 'Во-первых ..., во-вторых ...', 'First ..., second ...'],
          ['Nors galima teigti, kad ..., vis dėlto ...', 'Хотя можно утверждать, что ..., всё же ...', 'Although it can be argued that ..., nevertheless ...'],
          ['Ilgainiui tai leistų ...', 'Со временем это позволило бы ...', 'In the long term, this would allow ...']
        ],
        model: {
          lt: 'Miesto investicijos į viešąjį transportą turėtų būti didinamos, tačiau kartu būtina gerinti paslaugų patikimumą. Pirma, dažnesni maršrutai padėtų gyventojams pasiekti darbą ir mokymo įstaigas be automobilio. Antra, patogus susisiekimas mažintų priklausomybę nuo asmeninio transporto ir sudarytų daugiau pasirinkimų žmonėms, kurie negali vairuoti. Žinoma, infrastruktūros atnaujinimas kainuoja, o kai kuriuose rajonuose keleivių srautai nedideli. Vis dėlto lėšas galima skirti etapais, pirmiausia gerinant maršrutus, kurių poreikis didžiausias. Svarbu ne tik pirkti naujas transporto priemones, bet ir derinti tvarkaraščius, bilietų sistemą bei persėdimus. Taigi ilgalaikė investicija būtų pagrįsta, jei jos rezultatai būtų reguliariai vertinami pagal keleivių patirtį ir paslaugų kokybę.',
          ru: 'Городские инвестиции в общественный транспорт следует увеличить, но одновременно необходимо повышать надёжность услуг. Во-первых, более частые маршруты помогут жителям добираться до работы и учебных заведений без автомобиля. Во-вторых, удобное сообщение снизит зависимость от личного транспорта и даст больше возможностей людям, которые не могут водить. Конечно, обновление инфраструктуры стоит денег, а в некоторых районах пассажиропоток невелик. Тем не менее средства можно выделять поэтапно, в первую очередь улучшая маршруты с наибольшей потребностью. Важно не только покупать новые транспортные средства, но и согласовывать расписание, систему билетов и пересадки. Таким образом, долгосрочные инвестиции оправданы, если их результаты регулярно оцениваются по опыту пассажиров и качеству услуг.',
          en: 'The city should increase investment in public transport, while also improving reliability. First, more frequent routes would help residents reach work and education without a car. Second, convenient connections would reduce dependence on private transport and offer more options to people who cannot drive. Of course, infrastructure upgrades are costly, and passenger numbers are low in some districts. Nevertheless, funding can be phased, starting with routes where demand is highest. It is important not only to buy new vehicles, but also to coordinate timetables, ticketing, and transfers. In short, long-term investment is justified if its results are regularly assessed through passenger experience and service quality.'
        }
      },
      {
        id: 'b2-formal-complaint', min: 80, max: 190,
        title: { ru: 'Официальная претензия', en: 'A formal complaint' },
        task: {
          ru: 'Составь официальное письмо компании: опиши проблему с заказом или услугой, укажи важные даты, объясни последствия и сформулируй, какого решения ожидаешь.',
          en: 'Write a formal letter to a company: describe a problem with an order or service, give relevant dates, explain the impact, and state the resolution you expect.'
        },
        bank: [
          ['Rašau norėdamas atkreipti dėmesį į ...', 'Пишу, чтобы обратить внимание на ...', 'I am writing to draw your attention to ...'],
          ['Nepaisant ankstesnio kreipimosi, ...', 'Несмотря на предыдущее обращение, ...', 'Despite my earlier contact, ...'],
          ['Dėl šios priežasties ...', 'По этой причине ...', 'For this reason ...'],
          ['Prašau išnagrinėti situaciją ir ...', 'Прошу рассмотреть ситуацию и ...', 'Please review the situation and ...']
        ],
        model: {
          lt: 'Laba diena, rašau norėdamas atkreipti dėmesį į užsakymo Nr. 5841 pristatymo problemą. Pagal patvirtinimą prekė turėjo būti pristatyta gegužės 12 d., tačiau jos negavau. Gegužės 14 d. kreipiausi į klientų aptarnavimo skyrių ir man buvo pranešta, kad siunta bus pristatyta kitą dieną. Iki šiol negavau nei siuntos, nei naujos informacijos. Dėl šios priežasties negaliu laiku pradėti suplanuoto darbo. Prašau patikrinti siuntos būklę ir per tris darbo dienas informuoti, kada ji bus pristatyta. Jeigu pristatymas neįmanomas, prašau grąžinti už prekę sumokėtą sumą. Tikiuosi, kad situacija bus išspręsta greitai.',
          ru: 'Добрый день, пишу, чтобы обратить внимание на проблему с доставкой заказа № 5841. Согласно подтверждению, товар должны были доставить 12 мая, но я его не получил(а). 14 мая я обратился(ась) в службу поддержки, где мне сообщили, что посылка будет доставлена на следующий день. До сих пор я не получил(а) ни посылку, ни новую информацию. По этой причине я не могу вовремя приступить к запланированной работе. Прошу проверить статус посылки и в течение трёх рабочих дней сообщить, когда её доставят. Если доставка невозможна, прошу вернуть уплаченную сумму. Надеюсь на скорое решение ситуации.',
          en: 'Good afternoon, I am writing about a delivery problem with order no. 5841. According to the confirmation, the item was due on 12 May, but I did not receive it. I contacted customer support on 14 May and was told the parcel would arrive the following day. I have still received neither the parcel nor an update. As a result, I cannot begin the planned work on time. Please check the parcel status and tell me within three working days when it will be delivered. If delivery is not possible, please refund the amount paid. I hope the matter can be resolved soon.'
        }
      },
      {
        id: 'b2-event-proposal', min: 80, max: 190,
        title: { ru: 'Предложение проекта', en: 'A project proposal' },
        task: {
          ru: 'Предложи библиотеке или местному центру провести общественное мероприятие. Опиши цель, аудиторию, основные шаги, необходимые ресурсы и способ оценить результат.',
          en: 'Propose a community event to a library or local centre. Describe its purpose, audience, main steps, resources needed, and how to evaluate the result.'
        },
        bank: [
          ['Siūlau surengti ...', 'Предлагаю провести ...', 'I propose organising ...'],
          ['Renginys būtų skirtas ...', 'Мероприятие было бы предназначено для ...', 'The event would be aimed at ...'],
          ['Kad projektas būtų įgyvendinamas, ...', 'Чтобы проект был реализуем, ...', 'To make the project feasible, ...'],
          ['Sėkmę būtų galima įvertinti pagal ...', 'Успех можно было бы оценить по ...', 'Success could be evaluated by ...']
        ],
        model: {
          lt: 'Siūlau surengti šeštadieninį skaitymo ir kalbų mainų renginį miesto bibliotekoje. Jis būtų skirtas suaugusiesiems, kurie mokosi lietuvių kalbos, ir norintiems padėti savanoriams. Dalyviai galėtų mažose grupėse skaityti trumpus tekstus, aptarti naujus žodžius ir atlikti praktinę užduotį. Renginiui reikėtų vienos salės, kelių savanorių ir iš anksto paruoštos medžiagos. Kad projektas būtų įgyvendinamas, pradžioje siūlau surengti bandomąjį susitikimą dvidešimčiai žmonių. Vėliau dalyviai užpildytų trumpą atsiliepimų anketą. Sėkmę būtų galima įvertinti pagal dalyvių skaičių, jų pasitenkinimą ir norą sugrįžti. Jei rezultatai būtų geri, renginį būtų galima organizuoti kas mėnesį.',
          ru: 'Предлагаю провести в городской библиотеке субботнее мероприятие для чтения и языкового общения. Оно было бы предназначено для взрослых, изучающих литовский язык, и добровольцев, желающих помочь. Участники могли бы в небольших группах читать короткие тексты, обсуждать новые слова и выполнять практическое задание. Для мероприятия понадобится один зал, несколько добровольцев и заранее подготовленные материалы. Чтобы проект был реализуем, сначала предлагаю провести пробную встречу для двадцати человек. Затем участники заполнят короткую анкету. Успех можно оценить по числу участников, их удовлетворённости и желанию вернуться. Если результаты будут хорошими, мероприятие можно проводить ежемесячно.',
          en: 'I propose a Saturday reading and language exchange event at the city library. It would be for adults learning Lithuanian and volunteers who want to help. Participants could read short texts in small groups, discuss new words, and complete a practical task. The event would need one room, several volunteers, and prepared materials. To keep the project feasible, I suggest starting with a pilot meeting for twenty people. Participants could then complete a short feedback form. Success could be measured by attendance, participant satisfaction, and willingness to return. If the results are positive, the event could be held monthly.'
        }
      }
    ],
    C1: [
      {
        id: 'c1-balanced-argument', min: 110, max: 260,
        title: { ru: 'Взвешенная аргументация', en: 'A balanced argument' },
        task: {
          ru: 'Напиши аналитический текст о дистанционной работе. Рассмотри не менее двух преимуществ и двух рисков, учти разные обстоятельства работников и сформулируй вывод с условиями, при которых такой формат наиболее эффективен.',
          en: 'Write an analytical text about remote work. Consider at least two benefits and two risks, account for different workers’ circumstances, and conclude by stating when this arrangement is most effective.'
        },
        bank: [
          ['Vertinant šį klausimą svarbu atskirti ...', 'При рассмотрении этого вопроса важно различать ...', 'In assessing this issue, it is important to distinguish ...'],
          ['Viena vertus ..., kita vertus ...', 'С одной стороны ..., с другой стороны ...', 'On the one hand ..., on the other hand ...'],
          ['Šis argumentas galioja tik tada, kai ...', 'Этот аргумент справедлив только тогда, когда ...', 'This argument holds only when ...'],
          ['Todėl veiksmingiausias sprendimas būtų ...', 'Поэтому наиболее эффективным решением было бы ...', 'Therefore, the most effective approach would be ...']
        ],
        model: {
          lt: 'Nuotolinis darbas dažnai pristatomas kaip lankstesnė alternatyva biurui, tačiau jo poveikis priklauso nuo darbo pobūdžio ir darbuotojo sąlygų. Viena vertus, sumažėja laikas, skiriamas kelionei, o žmogus gali geriau planuoti kasdienę veiklą. Tai ypač naudinga tiems, kurie gyvena toli nuo darbo vietos arba derina darbą su šeimos priežiūra. Kita vertus, lankstumas savaime negarantuoja geresnės savijautos. Kai nėra aiškių ribų, darbo diena gali pailgėti, o atsitiktiniai pokalbiai su kolegomis tampa retesni. Be to, ne kiekvienas turi namuose tinkamą darbo vietą. Todėl diskusijoje nederėtų rinktis tarp visiškai nuotolinio ir vien biure vykdomo darbo kaip universalių modelių. Veiksmingiausias sprendimas būtų suteikti komandoms galimybę susitarti dėl bendrų buvimo biure dienų, kartu paliekant lankstumo individualiems poreikiams. Tokia tvarka turėtų būti reguliariai peržiūrima, remiantis ne vien produktyvumo rodikliais, bet ir darbuotojų patirtimi.',
          ru: 'Дистанционную работу часто представляют как более гибкую альтернативу офису, однако её влияние зависит от характера работы и условий сотрудника. С одной стороны, сокращается время на дорогу, а человек может лучше планировать повседневные дела. Это особенно полезно тем, кто живёт далеко от места работы или совмещает работу с заботой о семье. С другой стороны, гибкость сама по себе не гарантирует хорошего самочувствия. Если границы не определены, рабочий день может удлиняться, а случайные разговоры с коллегами становятся реже. Кроме того, не у всех дома есть подходящее рабочее место. Поэтому не следует выбирать между полностью удалённой работой и постоянным присутствием в офисе как универсальными моделями. Эффективнее дать командам возможность договариваться о совместных днях в офисе, сохранив гибкость для индивидуальных потребностей. Такой порядок следует регулярно пересматривать, опираясь не только на показатели продуктивности, но и на опыт сотрудников.',
          en: 'Remote work is often presented as a more flexible alternative to the office, yet its effects depend on the nature of the job and the worker’s circumstances. On the one hand, commuting time is reduced and people can organise their daily routines more effectively. This is particularly useful for those who live far from work or combine employment with family care. On the other hand, flexibility alone does not guarantee well-being. Without clear boundaries, the working day may become longer, while informal conversations with colleagues become less frequent. Not everyone also has a suitable workspace at home. It would therefore be unhelpful to treat either fully remote work or permanent office attendance as a universal model. A more effective approach would allow teams to agree on shared office days while preserving flexibility for individual needs. Such arrangements should be reviewed regularly, taking account not only of productivity measures but also of employees’ experience.'
        }
      },
      {
        id: 'c1-synthesis', min: 110, max: 260,
        title: { ru: 'Сопоставь две позиции', en: 'Compare two positions' },
        task: {
          ru: 'Сопоставь эти позиции: «Miestų centruose reikėtų riboti automobilių eismą, nes taip mažėtų triukšmas ir tarša» и «Ribojimai apsunkintų žmonių, kuriems automobilis būtinas, kasdienybę». Обобщи обе стороны, назови общий вопрос и предложи решение, учитывающее разные потребности.',
          en: 'Compare these positions: “Car traffic in city centres should be restricted to reduce noise and pollution” and “Restrictions would make daily life harder for people who depend on cars.” Summarise both sides, identify the shared issue, and propose a solution that accounts for different needs.'
        },
        bank: [
          ['Abiejose pozicijose pripažįstama, kad ...', 'В обеих позициях признаётся, что ...', 'Both positions acknowledge that ...'],
          ['Pagrindinis nesutarimas kyla dėl ...', 'Главное расхождение связано с ...', 'The main disagreement concerns ...'],
          ['Užuot taikius vienodą ribojimą, ...', 'Вместо одинакового ограничения ...', 'Rather than applying a uniform restriction, ...'],
          ['Toks sprendimas leistų suderinti ...', 'Такое решение позволило бы согласовать ...', 'Such an approach would reconcile ...']
        ],
        model: {
          lt: 'Abi pozicijos remiasi svarbiais, tačiau skirtingais miesto gyventojų poreikiais. Vienoje pabrėžiama, kad mažesnis automobilių srautas centre galėtų pagerinti oro kokybę ir sumažinti triukšmą. Kitoje atkreipiamas dėmesys į žmones, kurie dėl negalios, darbo pobūdžio ar gyvenamosios vietos negali patogiai rinktis kitų transporto priemonių. Taigi pagrindinis klausimas nėra vien tai, ar riboti eismą, bet ir kaip užtikrinti prieinamumą. Užuot taikius vienodą draudimą, būtų galima nustatyti riboto eismo zonas, numatyti išimtis gyventojams ir paslaugų teikėjams bei prieš pakeitimus pagerinti viešojo transporto maršrutus. Šios priemonės turėtų būti išbandomos palaipsniui, o jų poveikis vertinamas pagal oro kokybę, triukšmo lygį ir gyventojų galimybes pasiekti svarbias paslaugas. Toks sprendimas nepašalintų visų prieštaravimų, tačiau leistų juos spręsti remiantis duomenimis ir skirtingų grupių patirtimi.',
          ru: 'Обе позиции опираются на важные, но разные потребности жителей города. В одной подчёркивается, что сокращение автомобильного потока в центре может улучшить качество воздуха и снизить шум. В другой обращается внимание на людей, которые из-за инвалидности, характера работы или места жительства не могут удобно пользоваться другими видами транспорта. Поэтому главный вопрос не только в том, ограничивать ли движение, но и в том, как обеспечить доступность. Вместо одинакового запрета можно создать зоны ограниченного движения, предусмотреть исключения для жителей и поставщиков услуг, а до введения изменений улучшить маршруты общественного транспорта. Эти меры следует вводить постепенно, оценивая их влияние на качество воздуха, уровень шума и возможность жителей добираться до важных услуг. Такое решение не устранит все разногласия, но позволит обсуждать их, опираясь на данные и опыт разных групп.',
          en: 'Both positions reflect important but different needs of city residents. One emphasises that fewer cars in the centre could improve air quality and reduce noise. The other points to people who cannot easily use alternative transport because of disability, the nature of their work, or where they live. The central question is therefore not simply whether to restrict traffic, but how to preserve access. Rather than applying a uniform ban, the city could establish restricted-traffic zones, make exceptions for residents and service providers, and improve public transport before introducing changes. These measures should be phased in and assessed against air quality, noise levels, and residents’ ability to reach essential services. This would not remove every disagreement, but it would allow decisions to be informed by evidence and by the experience of different groups.'
        }
      },
      {
        id: 'c1-policy-memo', min: 110, max: 280,
        title: { ru: 'Записка с рекомендацией', en: 'A recommendation memo' },
        task: {
          ru: 'Напиши краткую записку руководству культурного центра: предложи, как сделать его мероприятия доступнее для новых жителей города. Обозначь проблему, назови несколько мер, учти ресурсы и предложи способ оценить результат.',
          en: 'Write a short memo to the management of a cultural centre proposing how to make its events more accessible to newcomers. Define the issue, suggest several measures, consider resources, and propose how to assess results.'
        },
        bank: [
          ['Rekomenduojama pradėti nuo ...', 'Рекомендуется начать с ...', 'It is recommended to begin with ...'],
          ['Įgyvendinant pasiūlymą reikėtų atsižvelgti į ...', 'При реализации предложения следует учитывать ...', 'Implementation should take ... into account.'],
          ['Kad sprendimas būtų tvarus, ...', 'Чтобы решение было устойчивым, ...', 'For the approach to be sustainable, ...'],
          ['Poveikį būtų galima vertinti pagal ...', 'Влияние можно оценивать по ...', 'The impact could be assessed by ...']
        ],
        model: {
          lt: 'Rekomenduojama pradėti nuo aiškesnės informacijos apie kultūros centro renginius ir kelių bandomųjų veiklų, skirtų naujiems miesto gyventojams. Šiuo metu renginių aprašymai ne visada pateikiami paprasta kalba, o pirmą kartą atvykusiems žmonėms gali būti neaišku, ar būtina registruotis ir kokių kalbos žinių reikia. Siūloma kiekviename skelbime trumpai nurodyti renginio eigą, trukmę, kainą, registracijos tvarką ir kalbos lygį. Taip pat būtų naudinga kartą per mėnesį surengti atvirą susitikimą, kuriame dalyviai galėtų užduoti klausimų ir susipažinti su centro veikla. Kad sprendimas būtų tvarus, pirmiausia reikėtų pasinaudoti esamais darbuotojų ir savanorių ištekliais, o papildomas išlaidas įvertinti po trijų mėnesių. Poveikį būtų galima vertinti pagal pirmą kartą apsilankiusių žmonių skaičių, jų atsiliepimus ir pakartotinius apsilankymus. Po bandomojo laikotarpio rekomenduojama peržiūrėti veiklas kartu su dalyviais ir nuspręsti, kurias verta tęsti.',
          ru: 'Рекомендуется начать с более понятной информации о мероприятиях культурного центра и нескольких пробных событий для новых жителей города. Сейчас описания мероприятий не всегда написаны простым языком, а впервые пришедшим людям может быть неясно, нужна ли регистрация и какой уровень языка требуется. Предлагается в каждом объявлении кратко указывать ход мероприятия, продолжительность, стоимость, правила регистрации и языковой уровень. Также полезно раз в месяц проводить открытую встречу, где участники смогут задать вопросы и познакомиться с работой центра. Чтобы решение было устойчивым, сначала следует использовать имеющиеся ресурсы сотрудников и волонтёров, а дополнительные расходы оценить через три месяца. Результат можно оценивать по числу новых посетителей, их отзывам и повторным визитам. После пробного периода стоит обсудить мероприятия с участниками и решить, какие из них продолжать.',
          en: 'It is recommended to begin with clearer information about the cultural centre’s events and several pilot activities for newcomers. At present, event descriptions are not always written in plain language, and first-time visitors may not know whether registration is required or what language level is expected. Each announcement should briefly explain the format, duration, cost, registration process, and language level. It would also be useful to hold an open meeting once a month where participants can ask questions and learn about the centre. To keep the approach sustainable, existing staff and volunteer capacity should be used first, with any additional costs reviewed after three months. Impact could be assessed through the number of first-time visitors, their feedback, and repeat attendance. After the pilot period, activities should be reviewed with participants to decide which ones to continue.'
        }
      }
    ]
  }
};
