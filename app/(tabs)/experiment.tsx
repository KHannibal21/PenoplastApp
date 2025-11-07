import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type PaintingMethod =
  'preparation' |
  'acrylic' |
  'latex' |
  'epoxy' |
  'spray' |
  'protection' |
  'maintenance';

interface MethodData {
  title: string;
  subtitle: string;
  icon: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  materials: string[];
  steps: {
    text: string;
    tip?: string;
    image?: string;
  }[];
  science: {
    title: string;
    description: string;
    details: string[];
  };
  realWorld: {
    applications: string[];
    examples: string[];
  };
  safety: string[];
  advantages: string[];
}

const PAINTING_METHODS: Record<PaintingMethod, MethodData> = {
  preparation: {
    title: 'Дайындық жұмыстары',
    subtitle: 'Пенопласт тіректерді бояуға дайындау әдістері',
    icon: '🧹',
    duration: '2-3 сағат',
    difficulty: 'beginner',
    materials: [
      'Жеңілдеткіш щетка',
      'Компрессор немесе үрлегіш',
      'Жуғыш құралдар',
      'Тозған бояу қабыршақтарын тазартқыш',
      'Антисептик ерітінді',
      'Бояуға арналған грунтовка'
    ],
    steps: [
      {
        text: 'Тіректерді мұқият тексеріп, зақымданған жерлерді анықтаңыз',
        tip: 'Тіректердің бүлінген жерлерін уақтылы жөндеу қажет'
      },
      {
        text: 'Тозған ескі бояу қабыршақтарын тазартыңыз',
        tip: 'Механикалық әдістермен немесе арнайы еріткіштерді қолданыңыз'
      },
      {
        text: 'Тіректерді толық құрғатып, шаң-тозаңнан тазартыңыз',
        tip: 'Компрессорды қолдану тиімді - жоғары қысыммен тазартады'
      },
      {
        text: 'Грибок пен саңырауқұлақтан тазарту үшін антисептикпен өңдеңіз',
        tip: 'Антисептик толық сіңгенше күтіңіз'
      },
      {
        text: 'Бояуға арналған грунтовканы қолданыңыз',
        tip: 'Грунтовка бояудың жақсы жабысуын қамтамасыз етеді'
      }
    ],
    science: {
      title: 'Дайындықтың маңызы',
      description: 'Дұрыс дайындық - бояудың ұзақ мерзімділігінің кепілі. Пенопласт бетінің тазалығы мен біртектілігі бояудың жабысу қабілетіне тікелей әсер етеді.',
      details: [
        'Тазартылмаған бетке бояу 30% нашар жабысады',
        'Дұрыс дайындық бояудың мерзімін 2-3 есе ұзартады',
        'Грунтовка бояудың тең бөлінуін қамтамасыз етеді',
        'Антисептик өңдеу материалды 5-7 жылға қорғайды'
      ]
    },
    realWorld: {
      applications: [
        'Көше тіректерін қайта бояу',
        'Сәулеттік элементтерді жөндеу',
        'Тарихи ескерткіштерді сақтау',
        'Сыртқы интерьер жұмыстары'
      ],
      examples: [
        'Астанадағы жаңа тіректерді дайындау',
        'Алматыдағы тарихи орталықтың тіректерін жөндеу',
        'Шымкенттегі декоративті тіректерді бояу',
        'Облыс орталықтарындағы көше жасалғастығы'
      ]
    },
    safety: [
      'Жұмыс кезінде респиратор мен қорғаныш көзілдірік киіңіз',
      'Антисептиктермен жұмыс істегенде қолғапсыз қолдаңбаңыз',
      'Жоғары қысымды құралдарды абайлап қолданыңыз',
      'Жұмыс аяқталған соң қолды сабынмен жуыңыз'
    ],
    advantages: [
      'Бояудың мерзімі 5-7 жылға ұзарады',
      'Жабысқақтық 40% артады',
      'Түстің біртектілігі қамтамасыз етіледі',
      'Материалдың тұрақтылығы жоғарылайды'
    ]
  },
  acrylic: {
    title: 'Акрилді бояу әдісі',
    subtitle: 'Суды негіздес акрилді бояуларды қолдану технологиясы',
    icon: '🎨',
    duration: '4-6 сағат',
    difficulty: 'intermediate',
    materials: [
      'Суды негіздес акрилді бояу',
      'Арнайы грунтовка',
      'Бояу щеткалары әртүрлі өлшемде',
      'Бояу ыдыстары',
      'Араластырғыш таяқша',
      'Қорғаныш пленкасы'
    ],
    steps: [
      {
        text: 'Бояуды өндірушінің нұсқауы бойынша мұқият араластырыңыз',
        tip: 'Бояуды біртекті консистенцияға дейін араластырыңыз'
      },
      {
        text: 'Бірінші қабатты жұқа төсеп, вертикаль бағытта жәңіз',
        tip: 'Бояуды тым қою қолданбаңыз - бұл қабыршақтануға әкеледі'
      },
      {
        text: 'Бірінші қабатты 2-4 сағат құрғатқан соң, екінші қабатты төсеңіз',
        tip: 'Екінші қабатты біріншіге перпендикуляр бағытта жәңіз'
      },
      {
        text: 'Түстің біртектілігін тексеріп, қажет болса үшінші қабатты төсеңіз',
        tip: 'Түс толық қаптағанына көз жеткізіңіз'
      },
      {
        text: 'Соңғы қабатты толық құрғатуға 24 сағат уақыт беріңіз',
        tip: 'Толық қатпаған бояуға механикалық әсер етпеңіз'
      }
    ],
    science: {
      title: 'Акрилді бояулардың ерекшеліктері',
      description: 'Акрилді бояулар полимерлік дисперсиялар негізінде жасалады. Олар атмосфералық әсерлерге төзімді, серпімді және тығыз қабық түзе алады.',
      details: [
        'Акрилді бояулар УФ сәулеленуге төзімді',
        'Серпімділігі 200% дейін жетеді',
        'Су өткізбейтін қасиеті бар',
        'Температураның ауытқуына төзімді (-40°C до +80°C)'
      ]
    },
    realWorld: {
      applications: [
        'Көше тіректерін бояу',
        'Сәулеттік конструкциялар',
        'Сыртқы қабырғалар',
        'Металл және ағаш беттер'
      ],
      examples: [
        'Нұр-Сұлтан көшелеріндегі тіректер',
        'Алматыдағы жаяу жүргіншілер алаңдары',
        'Шымкенттегі тарихи орталық',
        'Ақтаудағы теңіз жағалауының тіректері'
      ]
    },
    safety: [
      'Жұмыс кезінде желдетілетін жерде тұрыңыз',
      'Бояу буларын жұтпау үшін респиратор киіңіз',
      'Бояумен жұмыс істегенде қолғап тағыңыз',
      'Бояу қалдықтарын экологиялық таза әдіспен жою'
    ],
    advantages: [
      'Экологиялық таза - улы заттар жоқ',
      'Жылдам құрады - 30 минуттан кейін',
      'Жуыла алады',
      'Түсі 5-7 жыл бойы сақталады'
    ]
  },
  latex: {
    title: 'Латексді бояу технологиясы',
    subtitle: 'Серпімді және тығыз қабық түзетін латексді бояулар',
    icon: '🛡️',
    duration: '3-5 сағат',
    difficulty: 'intermediate',
    materials: [
      'Латексді бояу',
      'Арнайы грунтовка',
      'Бояу валиктері',
      'Қиық щеткалар',
      'Сүзгі торы',
      'Есептеу құралдары'
    ],
    steps: [
      {
        text: 'Бояуды сүзгі арқылы сүзіп, тұнбалардан тазартыңыз',
        tip: 'Сүзгі бояудағы тұнбаларды жояды'
      },
      {
        text: 'Бірінші қабатты жұқа төсеп, бір бағытта жәңіз',
        tip: 'Бояуды тең бөліп жәгу маңызды'
      },
      {
        text: 'Бірінші қабат құрғаған соң, екінші қабатты қарама-қарсы бағытта жәңіз',
        tip: 'Бұл әдіс түстің біртектілігін арттырады'
      },
      {
        text: 'Екінші қабатты да жұқа төсеп, ағып кетпеуін бақылаңыз',
        tip: 'Тым көп бояу ағып, "сүт ізі" пайда болуы мүмкін'
      },
      {
        text: 'Толық құрғатуға 12-24 сағат уақыт беріңіз',
        tip: 'Толық қатпаған бояу ылғалға сезімтал'
      }
    ],
    science: {
      title: 'Латексді бояулардың құрылымы',
      description: 'Латексді бояулар синтетикалық каучук негізінде жасалады. Олар жоғары серпімділік пен тығыздықты біріктіреді, бұл оларды механикалық әсерлерге төзімді етеді.',
      details: [
        'Серпімділік коэффициенті 300% дейін',
        'Суға төзімділік жоғары',
        'Температураның кен ауқымды өзгеруіне төзімді',
        'Микро жарықтарды "жауып" қояды'
      ]
    },
    realWorld: {
      applications: [
        'Жоғары жүктемелі тіректер',
        'Мектептер мен балабақшалар',
        'Сауда орталықтары',
        'Спорт алаңдары'
      ],
      examples: [
        'Астананың негізгі даңғылы',
        'Алматыдағы Бәйтерек аймағы',
        'Ақтөбедегі орталық стадион',
        'Қарағандыдағы мәдениет сарайы'
      ]
    },
    safety: [
      'Бояу буларын жұтпау үшін желдету қажет',
      'Теріге түскен бояуды бірден жуыңыз',
      'Бояу ыдыстарын балалардан алыс ұстаңыз',
      'Жұмыс киімдерін жұмыс аяқталған соң бірден ауыстырыңыз'
    ],
    advantages: [
      'Механикалық әсерлерге өте төзімді',
      'Жуылуға болады',
      'Түсі ұзақ сақталады',
      'Қатқан соң улы емес'
    ]
  },
  epoxy: {
    title: 'Эпоксидті бояу әдісі',
    subtitle: 'Ең төзімді және берік эпоксидті қоспалар',
    icon: '💎',
    duration: '6-8 сағат',
    difficulty: 'advanced',
    materials: [
      'Эпоксидті бояу (А және В компоненттері)',
      'Араластыру ыдыстары',
      'Дәл таразы',
      'Арнайы аппликаторлар',
      'Қорғаныш киімдер',
      'Уақыт таймеры'
    ],
    steps: [
      {
        text: 'Компоненттерді өндірушінің нұсқауы бойынша дәл есептеңіз',
        tip: 'Пропорцияларды дәл сақтау қажет - әйтпесе бояу қатпайды'
      },
      {
        text: 'А және В компоненттерін мұқият араластырыңыз',
        tip: 'Араластыруды кем дегенде 5 минут жалғастырыңыз'
      },
      {
        text: 'Араласқан қоспаны 30 минут ішінде қолданыңыз',
        tip: 'Эпоксидті бояу тез қата бастайды'
      },
      {
        text: 'Бояуды бір қабатта төсеңіз - қосымша қабаттар қажет емес',
        tip: 'Эпоксидті бояу жұқа қабатта да берік болады'
      },
      {
        text: 'Толық қатуына 24-48 сағат уақыт беріңіз',
        tip: 'Температура жоғарылаған сайын қату жылдамырақ жүреді'
      }
    ],
    science: {
      title: 'Эпоксидті қосылыстардың химиясы',
      description: 'Эпоксидті бояулар екі компонентті химиялық қосылыстар негізінде жасалады. Олар полимерлену реакциясы нәтижесінде өте берік, химиялық төзімді қабық түзеді.',
      details: [
        'Үш өлшемді торқа түйісетін полимерлер',
        'Химиялық төзімділік жоғары',
        'Механикалық беріктік 50 МПа дейін',
        'Су, май және химикаттарға төзімді'
      ]
    },
    realWorld: {
      applications: [
        'Өнеркәсіптік аймақтар',
        'Теңіз жағалаулары',
        'Жоғары ылғалдылығы бар жерлер',
        'Химиялық зауыттар маңайы'
      ],
      examples: [
        'Атыраудағы мұнай өңдеу зауыттары',
        'Ақтау портының аймағы',
        'Жезқазғандағы металлургия комбинаты',
        'Павлодардағы энергетикалық кешендер'
      ]
    },
    safety: [
      'Міндетті түрде респиратор мен көзілдірік киіңіз',
      'Қолғапсыз жұмыс істемеңіз',
      'Желдетілетін жерде жұмыс істеңіз',
      'Компоненттерді теріге түсірмеңіз'
    ],
    advantages: [
      'Ең төзімді бояу әдісі',
      'Химиялық әсерлерге төзімді',
      '20 жылдан астам мерзім',
      'Абразивтік тозуға төзімді'
    ]
  },
  spray: {
    title: 'Бүрку әдісі',
    subtitle: 'Бояуды бүркіп төсеудің заманауи технологиясы',
    icon: '💨',
    duration: '2-3 сағат',
    difficulty: 'advanced',
    materials: [
      'Бүрку қондырғысы',
      'Компрессор',
      'Бояу сүзгілері',
      'Қысым реттегіші',
      'Қорғаныш пленкасы',
      'Дыбыс өткізбейтін материалдар'
    ],
    steps: [
      {
        text: 'Бүрку аймағын қорғаныш пленкасымен жабыңыз',
        tip: 'Көршілес беттерді бояудан қорғау маңызды'
      },
      {
        text: 'Бояуды сүзгі арқылы сүзіп, қондырғыға құйыңыз',
        tip: 'Тұнбалар қондырғыны бұзады'
      },
      {
        text: 'Қысымды 2-3 атмосфераға реттеңіз',
        tip: 'Тым жоғары қысым бояуды тозаңдатады'
      },
      {
        text: 'Бояуды бір қалыпты қозғалыспен, 20-30 см қашықтықтан бүркіңіз',
        tip: 'Қозғалысты бір қалыпты жүргізіңіз'
      },
      {
        text: 'Бірнеше жұқа қабаттарда төсеп, әр қабат арасында 15 минут күтіңіз',
        tip: 'Бір уақытта тым көп бояу төсемеңіз'
      }
    ],
    science: {
      title: 'Аэрозольды бүрку физикасы',
      description: 'Бүрку әдісі бояуды іңгір түрінде төсеуге негізделген. Бұл әдіс бояудың тең бөлінуін, жоғары жабысқақтығын және уақытты үнемдеуді қамтамасыз етеді.',
      details: [
        'Бояу бөлшектерінің өлшемі 10-50 микрон',
        'Қысымның бояуға әсері 2-4 атмосфера',
        'Бүрку бұрышы 60-80 градус',
        'Таралу коэффициенті 95% дейін'
      ]
    },
    realWorld: {
      applications: [
        'Үлкен аумақтарды бояу',
        'Күрделі пішінді конструкциялар',
        'Жылдам бояу қажет болған жағдайлар',
        'Өнеркәсіптік объектілер'
      ],
      examples: [
        'Астана әуежайының тіректері',
        'Алматы метросының станциялары',
        'Қостанайдың өнеркәсіптік кешендері',
        'Түркістандағы туристік объектілер'
      ]
    },
    safety: [
      'Міндетті түрде респиратор киіңіз',
      'Көзілдіріксіз жұмыс істемеңіз',
      'Қондырғыны басқа адамдарға бағыттамаңыз',
      'Электр құбырларынан алыс жұмыс істеңіз'
    ],
    advantages: [
      'Жұмыс жылдамдығы 5 есе жоғары',
      'Бояудың тең бөлінуі',
      'Күрделі жерлерге жеңіл жету',
      'Материалды үнемдеу 20%'
    ]
  },
  protection: {
    title: 'Қорғаныш қабықтары',
    subtitle: 'Бояуды сыртқы әсерлерден қорғау әдістері',
    icon: '🛡️',
    duration: '1-2 сағат',
    difficulty: 'intermediate',
    materials: [
      'УФ қорғағыш заттар',
      'Гидрофобты қоспалар',
      'Антиграффити жабындар',
      'Аппликаторлар',
      'Сүзгілер',
      'Өлшеу құралдары'
    ],
    steps: [
      {
        text: 'Бояу толық қатқан соң, бетті антистатикалық ерітіндімен тазалаңыз',
        tip: 'Беттің тазалығы жабыстың сапасын анықтайды'
      },
      {
        text: 'УФ қорғағышты бір қалыпты төсеп, жұқа қабат жасаңыз',
        tip: 'Тым көп қолданбаңыз - бұл ағып кетуге әкеледі'
      },
      {
        text: 'Гидрофобты қоспаны төсеп, суды итергіштігін тексеріңіз',
        tip: 'Су тамшылары бетте шар тәрізді пішін алуы керек'
      },
      {
        text: 'Антиграффити жабынын қолданып, сынақ жасаңыз',
        tip: 'Кішкене аймақта сынап, нәтижені бағалаңыз'
      },
      {
        text: 'Қорғаныш қабықтарын толық құрғатыңыз',
        tip: 'Толық қатпаған жабынға әсер етпеңіз'
      }
    ],
    science: {
      title: 'Қорғаныш механизмдері',
      description: 'Қорғаныш қабықтары әртүрлі физикалық-химиялық механизмдер арқылы жұмыс істейді: УФ сәулелерін шағылыстыру, гидрофобты эффект және беттік керілуді өзгерту.',
      details: [
        'УФ қорғағыштар күн сәулесінің 99% сіңіреді',
        'Гидрофобты қоспалар судың беттік керілуін арттырады',
        'Антиграффити жабындарды жуу кезінде бояумен бірге кетеді',
        'Температуралық кеңею коэффициентін теңдейді'
      ]
    },
    realWorld: {
      applications: [
        'Күн сәулесіне көп ұшырайтын тіректер',
        'Жоғары ылғалдылығы бар аймақтар',
        'Граффити жиі жасалатын жерлер',
        'Өнеркәсіптік выбросы бар аймақтар'
      ],
      examples: [
        'Астананың оңтүстік тіректері',
        'Алматының таулы аймақтары',
        'Атыраудағы мұнай аймағы',
        'Тараздағы тарихи орталық'
      ]
    },
    safety: [
      'Қорғаныш қоспаларымен жұмыс істегенде желдетіңіз',
      'Теріге түскен қоспаларды бірден жуыңыз',
      'Көзілдірік киюді ұмытпаңыз',
      'Қоспаларді басқа ыдыстарға құймаңыз'
    ],
    advantages: [
      'Бояудың мерзімін 50% ұзартады',
      'Түстің тұрақтылығын арттырады',
      'Құрылымды ылғалдан қорғайды',
      'Граффитиден қорғау мүмкіндігі'
    ]
  },
  maintenance: {
    title: 'Техникалық қызмет көрсету',
    subtitle: 'Боялған тіректерді ұзақ мерзімді пайдалану технологиясы',
    icon: '🔧',
    duration: 'Үздіксіз',
    difficulty: 'beginner',
    materials: [
      'Техникалық күнделік',
      'Терезелік тексеру құралдары',
      'Жеңіл жөндеу жиынтығы',
      'Фотоаппарат',
      'Есептеу бағдарламасы',
      'Қаржылық жоспар'
    ],
    steps: [
      {
        text: 'Тіректерді кезекті тексеру жүргізіп, күйін тіркеңіз',
        tip: 'Тексеруді жылына екі рет өткізіңіз'
      },
      {
        text: 'Шағын зақымдарды уақытында жөндеңіз',
        tip: 'Шағын зақымдарды жөндеу үлкен жөндеуден арзан'
      },
      {
        text: 'Бояудың тозу дәрежесін бағалаңыз',
        tip: 'Тозу 30% жеткенде қайта бояуды жоспарлаңыз'
      },
      {
        text: 'Жабдықты жуу және күтіп-жабу жұмыстарын жүргізіңіз',
        tip: 'Уақытында тазарту бояудың мерзімін ұзартады'
      },
      {
        text: 'Қайта бояу кезегін есептеп, қаржыны бөліңіз',
        tip: 'Қаржылық жоспарлау күрделі жөндеуден сақтайды'
      }
    ],
    science: {
      title: 'Профилактикалық техникалық қызмет',
      description: 'Тізбекті техникалық қызмет бояудың мерзімін айтарлықтай ұзартады. Уақытында анықталған проблемаларды шешу құрылымның тұтастығын сақтауға көмектеседі.',
      details: [
        'Уақытында жөндеу мерзімді 3-5 жыл ұзартады',
        'Профилактикалық техникалық қызмет құны жөндеуден 70% төмен',
        'Жабдықтың орташа мерзімі 15-20 жыл',
        'Инвестицияның кері қайтарымы 200% дейін'
      ]
    },
    realWorld: {
      applications: [
        'Қалалық инфрақұрылым',
        'Тарихи ескерткіштер',
        'Туристік объектілер',
        'Мәдениет орталықтары'
      ],
      examples: [
        'Астананың орталық даңғылы',
        'Алматының "Алатау" ауданы',
        'Семейдің тарихи ескерткіштері',
        'Өскемендікі мәдениет үйі'
      ]
    },
    safety: [
      'Тексеру жұмыстарын екі адаммен жүргізіңіз',
      'Жоғары биіктікте жұмыс істегенде қауіпсіздік ережелерін сақтаңыз',
      'Электр құбырларына тимеңіз',
      'Күннің ыстық уақытында жұмыс істемеңіз'
    ],
    advantages: [
      'Құрылым мерзімі 2 есе ұзарады',
      'Жөндеу шығындары азаяды',
      'Қала көрінісі жақсарады',
      'Инвестицияларды тарту оңайырақ'
    ]
  }
};

export default function StreetPolePaintingScreen() {
  const [activeMethod, setActiveMethod] = useState<PaintingMethod>('preparation');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'steps' | 'science' | 'applications'>('steps');

  const method = PAINTING_METHODS[activeMethod];

  const handleStepComplete = (stepIndex: number) => {
    if (completedSteps.includes(stepIndex)) {
      setCompletedSteps(completedSteps.filter(step => step !== stepIndex));
    } else {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const resetMethod = () => {
    setCompletedSteps([]);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#4CAF50';
      case 'intermediate': return '#FF9800';
      case 'advanced': return '#F44336';
      default: return '#666';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Бастапқы';
      case 'intermediate': return 'Орташа';
      case 'advanced': return 'Күрделі';
      default: return difficulty;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.contentScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>🎨 Пенопласт Тіректерін Бояу</Text>
          <Text style={styles.subtitle}>
            Көше тіректерін ұзақ мерзімді және тиімді бояудың заманауи әдістері
          </Text>
        </View>

        <View style={styles.methodSelector}>
          <Text style={styles.selectorTitle}>Бояу әдісін таңдаңыз:</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.methodScroll}
            contentContainerStyle={styles.methodScrollContent}
          >
            {(Object.keys(PAINTING_METHODS) as PaintingMethod[]).map((methodKey) => (
              <TouchableOpacity
                key={methodKey}
                style={[
                  styles.methodButton,
                  activeMethod === methodKey && styles.methodButtonActive
                ]}
                onPress={() => {
                  setActiveMethod(methodKey);
                  resetMethod();
                }}
              >
                <Text style={styles.methodIcon}>{PAINTING_METHODS[methodKey].icon}</Text>
                <Text style={[
                  styles.methodButtonText,
                  activeMethod === methodKey && styles.methodButtonTextActive
                ]}>
                  {PAINTING_METHODS[methodKey].title}
                </Text>
                <View style={[
                  styles.difficultyBadge,
                  { backgroundColor: getDifficultyColor(PAINTING_METHODS[methodKey].difficulty) }
                ]}>
                  <Text style={styles.difficultyText}>
                    {getDifficultyText(PAINTING_METHODS[methodKey].difficulty)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.methodCard}>
          <View style={styles.methodHeader}>
            <View style={styles.titleContainer}>
              <Text style={styles.methodTitle}>{method.title}</Text>
              <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
            </View>
            <Text style={styles.methodIconLarge}>{method.icon}</Text>
          </View>

          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color="#666" />
              <Text style={styles.metaText}>{method.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flash-outline" size={16} color="#666" />
              <Text style={styles.metaText}>
                {getDifficultyText(method.difficulty)}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="checkmark-done-outline" size={16} color="#666" />
              <Text style={styles.metaText}>
                {completedSteps.length}/{method.steps.length} қадам
              </Text>
            </View>
          </View>

          <View style={styles.tabNavigation}>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'steps' && styles.tabButtonActive]}
              onPress={() => setActiveTab('steps')}
            >
              <Text style={[styles.tabText, activeTab === 'steps' && styles.tabTextActive]}>
                Қадамдар
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'science' && styles.tabButtonActive]}
              onPress={() => setActiveTab('science')}
            >
              <Text style={[styles.tabText, activeTab === 'science' && styles.tabTextActive]}>
                Технология
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'applications' && styles.tabButtonActive]}
              onPress={() => setActiveTab('applications')}
            >
              <Text style={[styles.tabText, activeTab === 'applications' && styles.tabTextActive]}>
                Қолдану
              </Text>
            </TouchableOpacity>
          </View>

          {activeTab === 'steps' && (
            <View style={styles.tabContent}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>📦 Қажетті материалдар</Text>
                <View style={styles.materialsGrid}>
                  {method.materials.map((material, index) => (
                    <View key={index} style={styles.materialItem}>
                      <Ionicons name="cube-outline" size={20} color="#2196F3" />
                      <Text style={styles.materialText}>{material}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>👣 Бояу қадамдары</Text>
                <View style={styles.stepsList}>
                  {method.steps.map((step, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.stepItem,
                        completedSteps.includes(index) && styles.stepCompleted
                      ]}
                      onPress={() => handleStepComplete(index)}
                    >
                      <View style={styles.stepHeader}>
                        <View style={styles.stepNumber}>
                          <Text style={styles.stepNumberText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.stepText}>{step.text}</Text>
                        <Ionicons
                          name={completedSteps.includes(index) ? "checkmark-circle" : "ellipse-outline"}
                          size={24}
                          color={completedSteps.includes(index) ? "#4CAF50" : "#ccc"}
                        />
                      </View>
                      {step.tip && (
                        <View style={styles.tipContainer}>
                          <Ionicons name="bulb-outline" size={16} color="#FFD700" />
                          <Text style={styles.tipText}>{step.tip}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {activeTab === 'science' && (
            <View style={styles.tabContent}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🔬 Технологиялық түсіндірме</Text>
                <Text style={styles.scienceDescription}>
                  {method.science.description}
                </Text>
                <View style={styles.detailsList}>
                  {method.science.details.map((detail, index) => (
                    <View key={index} style={styles.detailItem}>
                      <Ionicons name="chevron-forward" size={16} color="#2196F3" />
                      <Text style={styles.detailText}>{detail}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>💎 Артықшылықтары</Text>
                <View style={styles.advantagesList}>
                  {method.advantages.map((advantage, index) => (
                    <View key={index} style={styles.advantageItem}>
                      <Text style={styles.advantageText}>{advantage}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}

          {activeTab === 'applications' && (
            <View style={styles.tabContent}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🏗️ Нақты қолданылуы</Text>
                <Text style={styles.applicationsTitle}>
                  Бұл әдістің негізгі қолданыс салалары:
                </Text>
                <View style={styles.applicationsList}>
                  {method.realWorld.applications.map((app, index) => (
                    <View key={index} style={styles.applicationItem}>
                      <Ionicons name="business-outline" size={20} color="#4CAF50" />
                      <Text style={styles.applicationText}>{app}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>📝 Қазақстандағы мысалдар</Text>
                <View style={styles.examplesList}>
                  {method.realWorld.examples.map((example, index) => (
                    <View key={index} style={styles.exampleItem}>
                      <Ionicons name="location-outline" size={16} color="#FF6B6B" />
                      <Text style={styles.exampleText}>{example}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}

          <View style={styles.controls}>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetMethod}
            >
              <Ionicons name="refresh-outline" size={20} color="#666" />
              <Text style={styles.resetButtonText}>Қайта бастау</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.completeButton,
                completedSteps.length === method.steps.length && styles.allCompleted
              ]}
            >
              <Text style={styles.completeButtonText}>
                {completedSteps.length === method.steps.length
                  ? '🎉 Әдіс меңгерілді!'
                  : 'Әдісті бастау'
                }
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.safetySection}>
            <Text style={styles.safetyTitle}>⚠️ Қауіпсіздік ескертулері</Text>
            <View style={styles.safetyList}>
              {method.safety.map((tip, index) => (
                <View key={index} style={styles.safetyItem}>
                  <Ionicons name="warning-outline" size={16} color="#FF6B6B" />
                  <Text style={styles.safetyText}>{tip}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>📚 Қосымша ақпарат</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="color-palette-outline" size={24} color="#1976D2" />
              </View>
              <Text style={styles.infoCardTitle}>Бояу рецептурасы</Text>
              <Text style={styles.infoCardText}>
                Пенопластты ксилолда 1:2 пропорцияда ерітіп, пигмент қосыңыз. 2-4 сағат араластырыңыз.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="time-outline" size={24} color="#388E3C" />
              </View>
              <Text style={styles.infoCardTitle}>Құрғау уақыты</Text>
              <Text style={styles.infoCardText}>
                Толық құрғауға 24 сағат керек. Температура +20°C болғанда ең жақсы нәтиже береді.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#FFF3E0' }]}>
                <Ionicons name="shield-checkmark-outline" size={24} color="#EF6C00" />
              </View>
              <Text style={styles.infoCardTitle}>Төзімділік</Text>
              <Text style={styles.infoCardText}>
                Бояу 5-7 жыл бойы түсін сақтайды. -30°C до +60°C температураға төзімді.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#FFEBEE' }]}>
                <Ionicons name="warning-outline" size={24} color="#D32F2F" />
              </View>
              <Text style={styles.infoCardTitle}>Қауіпсіздік</Text>
              <Text style={styles.infoCardText}>
                Еріткіштермен желдетілетін бөлмеде жұмыс істеңіз. Қолғап және респираторды қолданыңыз.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#F3E5F5' }]}>
                <Ionicons name="cash-outline" size={24} color="#7B1FA2" />
              </View>
              <Text style={styles.infoCardTitle}>Құны</Text>
              <Text style={styles.infoCardText}>
                1 литр бояу 300-500 теңге тұрады. Дәстүрлі бояуларға қарағанда 90% үнемді.
              </Text>
            </View>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: '#E0F2F1' }]}>
                <Ionicons name="leaf-outline" size={24} color="#00796B" />
              </View>
              <Text style={styles.infoCardTitle}>Экология</Text>
              <Text style={styles.infoCardText}>
                Қалдық пенопластты пайдалану қалдықтарды 40% азайтады. Улы заттар жоқ.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentScroll: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    textAlign: 'center',
  },
  methodSelector: {
    margin: 20,
    marginBottom: 0,
  },
  selectorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  methodScroll: {
    maxHeight: 150,
  },
  methodScrollContent: {
    paddingHorizontal: 5,
    paddingVertical: 8,
  },
  methodButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#f3f9fa',
    borderRadius: 16,
    marginHorizontal: 6,
    alignItems: 'center',
    minWidth: 120,
    maxWidth: 140,
    borderWidth: 2,
    borderColor: 'transparent',
    height: 100,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  methodButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  methodIcon: {
    fontSize: 18,
    marginBottom: 4,
  },
  methodButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 14,
  },
  methodButtonTextActive: {
    color: '#fff',
  },
  difficultyBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 9,
    color: '#fff',
    fontWeight: 'bold',
  },
  methodCard: {
    margin: 20,
    marginTop: 10,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  methodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  titleContainer: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  methodSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 20,
  },
  methodIconLarge: {
    fontSize: 40,
    marginLeft: 15,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  tabNavigation: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 4,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  tabButtonActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tabTextActive: {
    color: '#2196F3',
  },
  tabContent: {
    minHeight: 400,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 15,
  },
  materialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  materialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    flex: 1,
    minWidth: '45%',
    marginBottom: 8,
  },
  materialText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  stepsList: {
    gap: 12,
  },
  stepItem: {
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  stepCompleted: {
    backgroundColor: '#E8F5E8',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    color: '#333',
    marginRight: 12,
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#FFF9C4',
    borderRadius: 8,
    marginLeft: 44,
  },
  tipText: {
    fontSize: 14,
    color: '#F57F17',
    marginLeft: 6,
    flex: 1,
    fontStyle: 'italic',
  },
  scienceDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 15,
  },
  detailsList: {
    gap: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
    marginLeft: 8,
    flex: 1,
  },
  advantagesList: {
    gap: 12,
  },
  advantageItem: {
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  advantageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1565C0',
  },
  applicationsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  applicationsList: {
    gap: 10,
    marginBottom: 20,
  },
  applicationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  applicationText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  examplesList: {
    gap: 8,
  },
  exampleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  exampleText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
    marginLeft: 8,
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  resetButtonText: {
    color: '#666',
    fontWeight: '600',
    marginLeft: 6,
  },
  completeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 25,
    minWidth: 140,
    maxWidth: 180,
    flex: 1,
    marginLeft: 10,
  },
  allCompleted: {
    backgroundColor: '#4CAF50',
  },
  completeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  safetySection: {
    padding: 15,
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
  },
  safetyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 10,
  },
  safetyList: {
    gap: 8,
  },
  safetyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  safetyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#D32F2F',
    marginLeft: 8,
    flex: 1,
  },
  infoSection: {
    margin: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  infoCard: {
    width: '48%',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },
  infoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoCardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
    textAlign: 'center',
  },
  infoCardText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
});