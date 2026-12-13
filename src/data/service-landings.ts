import type { ImageMetadata } from 'astro';
import bracesImage from '../assets/services/orthodontics.png';
import cariesHero from '../assets/services/caries-hero.png';
import cariesSteps from '../assets/services/caries-treatment.png';
import implantHero from '../assets/services/implantation.png';
import prostheticsHero from '../assets/services/orthopedics.png';
import hygieneHero from '../assets/services/hygiene.png';
import hygieneExam from '../assets/services/hygiene-exam.png';
import diagnosticsImage from '../assets/services/endodontics.png';
import braces1Before from '../assets/services/cases/braces-1-before.webp';
import braces1After from '../assets/services/cases/braces-1-after.webp';
import braces1Stage1 from '../assets/services/cases/braces-1-stage-1.webp';
import braces1Stage2 from '../assets/services/cases/braces-1-stage-2.webp';
import braces2Before from '../assets/services/cases/braces-2-before.webp';
import braces2After from '../assets/services/cases/braces-2-after.webp';
import braces2Stage1 from '../assets/services/cases/braces-2-stage-1.webp';
import braces2Stage2 from '../assets/services/cases/braces-2-stage-2.webp';
import braces3Before from '../assets/services/cases/braces-3-before.webp';
import braces3After from '../assets/services/cases/braces-3-after.webp';
import braces3Stage1 from '../assets/services/cases/braces-3-stage-1.webp';
import braces3Stage2 from '../assets/services/cases/braces-3-stage-2.webp';
import implantStraumannBefore from '../assets/services/cases/implant-straumann-before.webp';
import implantStraumannAfter from '../assets/services/cases/implant-straumann-after.webp';
import implantBarBefore from '../assets/services/cases/implant-bar-before.webp';
import implantBarAfter from '../assets/services/cases/implant-bar-after.webp';
import implantBarStage1 from '../assets/services/cases/implant-bar-stage-1.webp';
import implantBarStage2 from '../assets/services/cases/implant-bar-stage-2.webp';
import implantBarStage3 from '../assets/services/cases/implant-bar-stage-3.webp';
import implantBarStage4 from '../assets/services/cases/implant-bar-stage-4.webp';
import implantBarStage5 from '../assets/services/cases/implant-bar-stage-5.webp';
import implantTotalBefore from '../assets/services/cases/implant-total-before.webp';
import implantTotalAfter from '../assets/services/cases/implant-total-after.webp';
import implantTotalStage1 from '../assets/services/cases/implant-total-stage-1.webp';
import implantTotalStage2 from '../assets/services/cases/implant-total-stage-2.webp';
import implantStraumannStage1 from '../assets/services/cases/implant-straumann-stage-1.webp';
import implantStraumannStage2 from '../assets/services/cases/implant-straumann-stage-2.webp';
import implantStraumannStage3 from '../assets/services/cases/implant-straumann-stage-3.webp';
import caries6Before from '../assets/services/cases/caries-6-before.webp';
import caries6After from '../assets/services/cases/caries-6-after.webp';
import veneersEmaxBefore from '../assets/services/cases/veneers-emax-before.webp';
import veneersEmaxAfter from '../assets/services/cases/veneers-emax-after.webp';
import crownsTmjBefore from '../assets/services/cases/crowns-tmj-before.webp';
import crownsTmjAfter from '../assets/services/cases/crowns-tmj-after.webp';
import crownsEmax1Before from '../assets/services/cases/crowns-emax-1-before.webp';
import crownsEmax1After from '../assets/services/cases/crowns-emax-1-after.webp';
import crownsEmax2Before from '../assets/services/cases/crowns-emax-2-before.webp';
import crownsEmax2After from '../assets/services/cases/crowns-emax-2-after.webp';

import caries1Before from '../assets/services/cases/caries-1-before.webp';
import caries1After from '../assets/services/cases/caries-1-after.webp';
import caries2Before from '../assets/services/cases/caries-2-before.webp';
import caries2After from '../assets/services/cases/caries-2-after.webp';
import caries3Before from '../assets/services/cases/caries-3-before.webp';
import caries3After from '../assets/services/cases/caries-3-after.webp';
import caries4Before from '../assets/services/cases/caries-4-before.webp';
import caries4After from '../assets/services/cases/caries-4-after.webp';
import caries5Before from '../assets/services/cases/caries-5-before.webp';
import caries5After from '../assets/services/cases/caries-5-after.webp';
import hygiene1Before from '../assets/services/cases/hygiene-1-before.webp';
import hygiene1After from '../assets/services/cases/hygiene-1-after.webp';
import hygiene2Before from '../assets/services/cases/hygiene-2-before.webp';
import hygiene2After from '../assets/services/cases/hygiene-2-after.webp';

type ServiceImage = { src: ImageMetadata; alt: string };

export interface ServiceLanding {
  slug: string;
  title: string;
  description: string;
  lead: string;
  submitLabel?: string;
  priceNote: string;
  prices: [string, ...string[]];
  hero: ServiceImage;
  stepsImage: ServiceImage;
  steps: { title: string; text: string }[];
  doctors: string[];
  doctorIntro: string;
  faq: { question: string; answer: string }[];
  illustratedComparison?: boolean;
  comparisonDescription?: string;
  photos?: [ImageMetadata, ImageMetadata];
  /** До, після, підпис, етапи (показуються згорнутими під кнопкою «Етапи лікування»). */
  photoPairs?: [ImageMetadata, ImageMetadata, string?, CaseStage[]?][];
}

export type CaseStage = { src: ImageMetadata; caption?: string };

const consultation = 'Консультація лікаря-стоматолога';
const diagnostics = 'Цифрова дентальна діагностика';
const ceramic = 'Керамічна коронка/вкладка, вінір на 1 зуб';

const cariesStepsCopy = [
  { title: 'Огляд і знімок', text: 'Лікар оглядає зуб і за потреби робить цифровий знімок, щоб побачити, наскільки глибоке ураження.' },
  { title: 'План і вартість', text: 'Пояснюємо, що потрібно зробити, і погоджуємо вартість до початку лікування.' },
  { title: 'Лікування', text: 'За потреби — знеболення та ізоляція зуба кофердамом. Лікар прибирає уражені тканини.' },
  { title: 'Пломба і перевірка прикусу', text: 'Відновлюємо зуб фотополімером з урахуванням кольору й форми, перевіряємо прикус і поліруємо.' },
];

const cariesFaq = [
  { question: 'Чи буде боляче?', answer: 'За потреби лікування проводять під місцевим знеболенням. Лікар обговорить це з вами перед початком.' },
  { question: 'Скільки візитів потрібно?', answer: 'Часто зуб відновлюють за одне відвідування. Якщо ураження глибоке і потрібне лікування каналів, візитів буде більше — лікар пояснить після огляду.' },
  { question: 'Зуб не болить — чи треба його лікувати?', answer: 'На початку карієс часто не болить. Чи потрібне лікування, визначає лікар після огляду.' },
  { question: 'Скільки служить пломба?', answer: 'Залежить від розміру пломби, матеріалу та догляду. Регулярні огляди допомагають вчасно помітити, якщо пломбу потрібно відкоригувати.' },
  { question: 'Чи можна оплатити частинами?', answer: 'Умови оплати уточнюйте в адміністратора.' },
];

export const caries: ServiceLanding = {
  slug: 'likuvannya-kariyesu',
  submitLabel: 'Записатися на консультацію', // одна кнопка на лендингах, крім чистки (Іван 13.12)
  title: 'Лікування карієсу в Києві',
  description: 'Лікування карієсу в Ukrselt біля метро Либідська: огляд, план і вартість до початку лікування, пломби з композиту світлового твердіння. Запис на діагностику.',
  lead: "З’ясуємо стан зуба й підберемо лікування.",
  priceNote: 'Ціна залежить від того, скільки тканин зуба потрібно відновити.',
  prices: ['Накладання пломби з композитів світлового твердіння', consultation, diagnostics, 'Знеболення', 'Накладання кофердаму'],
  hero: { src: cariesHero, alt: 'Стоматолог поруч із пацієнткою, яка усміхається' },
  stepsImage: { src: cariesSteps, alt: 'Стоматолог і асистентка під час процедури' },
  steps: cariesStepsCopy,
  doctors: ['motorna', 'sofia'],
  doctorIntro: 'Лікування карієсу та естетичні реставрації — серед напрямів роботи наших лікарок.',
  photoPairs: [
    // Док 4 клініки (01.12): без підготовчого етапу (імпланти, вуздечка) — на сторінці карієсу лише до/після.
    [caries6Before, caries6After, 'Глибокий прикус, стертість зубів. Реабілітація прикусу фотополімерною реставрацією'],
    [caries1Before, caries1After, 'Реставрація 28 зубів'],
    [caries2Before, caries2After, 'Ендодонтичне лікування з відновленням анатомічної форми зуба за один візит'],
    [caries4Before, caries4After, 'Реставрація фотополімером'],
    [caries5Before, caries5After, 'Пряма фотополімерна реставрація із закриттям діастеми'],
    [caries3Before, caries3After],
  ],
  faq: cariesFaq,
};

export const implantation: ServiceLanding = {
  slug: 'implantaciya',
  title: 'Імплантація зубів у Києві',
  description: 'Імплантація зубів в Ukrselt біля метро Либідська. Діагностика, план відновлення зуба та вартість окремих етапів.',
  lead: 'Обговоримо, як відновити втрачений зуб, і складемо план від діагностики до встановлення коронки.',
  submitLabel: 'Записатися на консультацію',
  priceNote: 'Початкова ціна — за встановлення одного імпланта. Коронка оплачується окремо.',
  prices: [
    'Імплантація перший етап(встановлення), ціна залежить від типу імплантату',
    'Імплантація другий етап (розкриття), ціна залежить від типу імплантату',
    'Передімплантологічні маніпуляції',
    'Абатмент',
    'Керамічна коронка на імпланті: MegaGen, Osstem, Straumann, Nobel (без урахування індивідуального абатменту)',
  ],
  hero: { src: implantHero, alt: 'Стоматолог і асистентка під час лікування пацієнтки в кріслі' },
  stepsImage: { src: diagnosticsImage, alt: 'Лікар показує стоматологічний знімок на екрані ноутбука' },
  steps: [
    { title: 'Діагностика і план', text: 'Лікар оцінює стан зубів, ясен, кістки та прикус. Комплексна перевірка допомагає зменшити ризик повторного лікування.' },
    { title: 'Підготовка за потреби', text: 'Якщо потрібні додаткові процедури, обговорюємо їх і вартість заздалегідь.' },
    { title: 'Імплантація та контроль', text: 'Після встановлення імпланта лікар контролює загоєння й визначає час наступного етапу.' },
    { title: 'Коронка і перевірка прикусу', text: 'Встановлюємо коронку — видиму частину відновленого зуба — і перевіряємо її вигляд та змикання зубів.' },
  ],
  doctors: ['servinsky', 'khodakov'],
  doctorIntro: 'На консультації лікар допоможе обрати спосіб відновлення зуба й пояснить, які етапи потрібні саме вам.',
  // Кейси клініки (27.11, 01.12). Згенерований приклад прибрано, коли з'явились реальні кейси.
  photoPairs: [
    [implantTotalBefore, implantTotalAfter, 'Рухомі зуби, видалення з імплантацією. Тотальна реабілітація на верхній та нижній щелепі', [
      { src: implantTotalStage1, caption: 'Імплантація на нижній щелепі' },
      { src: implantTotalStage2, caption: 'Імплантація верхньої щелепи на мультиюнітах' },
    ]],
    [implantBarBefore, implantBarAfter, 'Рухомі передні зуби, у бокових ділянках відсутні. Верхня щелепа — частково знімний протез, нижня — умовно знімний протез на металевій балці з фіксацією на чотирьох імплантах', [
      { src: implantBarStage1, caption: 'Ортопедична робота на чотирьох імплантах одномоментно з видаленням та постановкою тимчасових конструкцій' },
      { src: implantBarStage2 },
      { src: implantBarStage3, caption: 'Умовно знімний протез на балці з фіксацією на чотирьох імплантах' },
      { src: implantBarStage4 },
      { src: implantBarStage5 },
    ]],
    [implantStraumannBefore, implantStraumannAfter, 'Стертість зубів, суглобові розлади, відсутність зубів нижньої щелепи. Імпланти Straumann у бокових ділянках з латералізацією нижньощелепного нерва; верхня щелепа — металокерамічні конструкції, нижні фронтальні зуби відновлені фотополімерами, нижні бокові — цирконій на імплантах.', [
      { src: implantStraumannStage1, caption: 'До лікування' },
      { src: implantStraumannStage2, caption: 'Тимчасова оклюзійна реабілітація. Встановлення імплантів системи Straumann у бокових ділянках з латералізацією нижньощелепного нерва' },
      { src: implantStraumannStage3 },
    ]],
  ],
  faq: [
    { question: 'Початкова ціна включає коронку?', answer: 'Початкова сума стосується встановлення імпланта. Коронку, абатмент і потрібні додаткові процедури розраховуємо окремо.' },
    { question: 'Що робити, якщо кістки недостатньо?', answer: 'Лікар оцінить ділянку на обстеженні та пояснить, яка підготовка або інший варіант відновлення підійде.' },
    { question: 'Чи буде боляче?', answer: 'Перед процедурою лікар обговорить знеболення та пояснить, чого очікувати після візиту.' },
    { question: 'Коли встановлять коронку?', answer: 'Кількість і тривалість візитів залежать від індивідуального плану, стану й об’єму м’яких тканин та кістки. Орієнтовний графік лікар пояснить після діагностики.' },
    { question: 'Як доглядати за імплантом?', answer: 'Лікар підкаже, як очищати ділянку навколо імпланта і коли приходити на контроль.' },
  ],
};

export const crowns: ServiceLanding = {
  slug: 'koronky-ta-protezuvannya',
  title: 'Коронки та протезування зубів у Києві',
  description: 'Коронки й протезування в Ukrselt біля метро Либідська. Підбір конструкції, підготовка та вартість за прайсом.',
  lead: 'Підберемо спосіб відновити пошкоджений зуб або замінити стару конструкцію з урахуванням прикусу.',
  submitLabel: 'Записатися на консультацію',
  priceNote: 'Вартість залежить від матеріалу, виду конструкції та підготовки зуба.',
  prices: [ceramic, 'Цирконієва коронка', 'Металокерамічна коронка', 'Тимчасові коронки', 'Повний знімний протез, 1 щелепа'],
  hero: { src: prostheticsHero, alt: 'Лікар і асистентка біля пацієнта в стоматологічному кріслі' },
  stepsImage: { src: cariesSteps, alt: 'Стоматолог лікує пацієнтку в захисних окулярах' },
  steps: [
    { title: 'Огляд і планування', text: 'Перевіримо стан опорних зубів, ясен і прикус, щоб підібрати конструкцію для вашої ситуації.' },
    { title: 'Вибір конструкції', text: 'Пояснюємо, які матеріали й конструкції підійдуть та як формується вартість.' },
    { title: 'Підготовка і виготовлення', text: 'Готуємо зуби за планом, передаємо дані для виготовлення та обговорюємо тимчасову конструкцію за потреби.' },
    { title: 'Примірка й фіксація', text: 'Перевіряємо прилягання, вигляд і прикус, після чого пояснюємо догляд.' },
  ],
  doctors: ['servinsky'],
  doctorIntro: 'На консультації лікар оцінить опорні зуби та прикус і пояснить, які конструкції можна розглянути.',
  // Кейс клініки (batch 2, 27.11): «До лікування: стертість зубів, неврологічні болі, суглобовий розлад. Після: реабілітація конструкціями e-max».
  photoPairs: [
    [crownsEmax1Before, crownsEmax1After, 'Стертість зубів, неврологічні болі, суглобовий розлад. Реабілітація конструкціями e-max, неврологічні суглобові розлади ліквідовано.'],
    [crownsEmax2Before, crownsEmax2After, 'Стертість зубів, неврологічні болі, суглобовий розлад. Реабілітація конструкціями e-max, неврологічні суглобові розлади ліквідовано.'],
    [implantStraumannBefore, implantStraumannAfter, 'Стертість зубів, суглобові розлади, відсутність зубів нижньої щелепи. Імпланти Straumann у бокових ділянках з латералізацією нижньощелепного нерва; верхня щелепа — металокерамічні конструкції, нижні фронтальні зуби відновлені фотополімерами, нижні бокові — цирконій на імплантах.', [
      { src: implantStraumannStage1, caption: 'До лікування' },
      { src: implantStraumannStage2, caption: 'Тимчасова оклюзійна реабілітація. Встановлення імплантів системи Straumann у бокових ділянках з латералізацією нижньощелепного нерва' },
      { src: implantStraumannStage3 },
    ]],
    [crownsTmjBefore, crownsTmjAfter, 'Скарги на болісне відкривання рота. Реабілітація суглобів, оклюзійна реконструкція верхньої та нижньої щелепи'],
  ],
  faq: [
    { question: 'Як обрати матеріал коронки?', answer: 'Лікар врахує розташування зуба, навантаження під час жування та бажаний вигляд.' },
    { question: 'Чи можна замінити стару коронку?', answer: 'Таку можливість оцінюємо на огляді. План залежить від стану зуба під коронкою та ясен.' },
    { question: 'Що входить у початкову вартість?', answer: 'Ціна в першому рядку прайсу стосується керамічної конструкції на один зуб. Підготовку й інші роботи узгоджуємо окремо.' },
    { question: 'Скільки візитів потрібно?', answer: 'Кількість залежить від підготовки, виду конструкції та примірок. Графік обговоримо після огляду.' },
    { question: 'Чи потрібна тимчасова коронка?', answer: 'Лікар пояснить, чи потрібна вона на час виготовлення постійної конструкції.' },
  ],
};

export const veneers: ServiceLanding = {
  slug: 'viniry',
  title: 'Вініри у Києві',
  description: 'Керамічні вініри в Ukrselt біля метро Либідська. Огляд, планування форми й відтінку та ціна за один зуб.',
  lead: 'Якщо хочете змінити форму чи колір передніх зубів, обговоримо бажаний результат і перевіримо, чи підійдуть вам вініри.',
  submitLabel: 'Записатися на консультацію',
  priceNote: 'Загальна вартість залежить від кількості зубів і потрібної підготовки.',
  prices: [ceramic, consultation, diagnostics],
  hero: { src: prostheticsHero, alt: 'Лікар і асистентка біля пацієнта в стоматологічному кріслі' },
  stepsImage: { src: cariesSteps, alt: 'Стоматолог лікує пацієнтку в захисних окулярах' },
  steps: [
    { title: 'Огляд і розмова про результат', text: 'Обговорюємо, що хочете змінити, та оцінюємо стан зубів, ясен, прикус і роботу щелепних суглобів.' },
    { title: 'Планування форми та відтінку', text: 'Плануємо лікування з урахуванням роботи щелепних суглобів і того, як змикаються зуби. Узгоджуємо форму та відтінок вінірів.' },
    { title: 'Виготовлення та примірка', text: 'На примірці оцінюємо вигляд конструкцій і перевіряємо їх прилягання.' },
    { title: 'Фіксація і догляд', text: 'Після фіксації перевіряємо прикус і пояснюємо догляд.' },
  ],
  doctors: ['servinsky'],
  doctorIntro: 'На огляді лікар пояснить, чи можна досягти бажаних змін вінірами і які є варіанти для ваших зубів.',
  photoPairs: [[veneersEmaxBefore, veneersEmaxAfter, 'Тотальна реабілітація зубощелепної системи та оклюзійних співвідношень вкладками та вінірами e-max']],
  faq: [
    { question: 'Чи підходять вініри для моїх зубів?', answer: 'Це залежить від стану емалі, ясен і прикусу. Лікар оцінить їх та обговорить доступні варіанти.' },
    { question: 'Чи потрібна підготовка емалі?', answer: 'Обсяг підготовки залежить від положення й форми зубів та обраного плану. Його обговорюють до початку роботи.' },
    { question: 'На скільки зубів ставлять вініри?', answer: 'Кількість визначаємо після огляду з урахуванням вашої усмішки й бажаних змін.' },
    { question: 'Як обирають відтінок?', answer: 'На консультації обговорюємо бажаний вигляд і підбираємо відтінок з урахуванням сусідніх зубів.' },
    { question: 'Ціна вказана за один зуб?', answer: 'Так, ціна в прайсі стосується однієї керамічної конструкції. Повний план узгоджуємо після огляду.' },
  ],
};

export const hygiene: ServiceLanding = {
  slug: 'profesiyna-gigiyena',
  title: 'Професійна чистка зубів у Києві',
  description: 'Професійна гігієна зубів в Ukrselt біля метро Либідська. Видалення нальоту й зубного каменю, вартість та рекомендації з догляду.',
  lead: 'Приберемо наліт і зубний камінь та перевіримо стан ясен.',
  submitLabel: 'Записатися на чистку',
  priceNote: 'Вартість залежить від обсягу гігієни та ділянок, які потребують особливої уваги.',
  prices: ['Гігієна верхня+нижня щелепа', 'Гігієна одна щелепа', 'Професійна гігієна зубних імплантатів, 1 зуб', 'Навчання гігієні'],
  hero: { src: hygieneHero, alt: 'Модель щелепи та зубна щітка в руках лікаря' },
  stepsImage: { src: hygieneExam, alt: 'Стоматологічна команда біля пацієнта в кріслі' },
  steps: [
    { title: 'Огляд зубів і ясен', text: 'Оцінюємо кількість відкладень і чутливість, погоджуємо обсяг процедури.' },
    { title: 'Видалення нальоту й каменю', text: 'Підбираємо спосіб очищення відповідно до стану зубів і ясен.' },
    { title: 'Рекомендації з догляду', text: 'Показуємо, яким ділянкам варто приділяти більше уваги, і радимо засоби для домашньої гігієни.' },
  ],
  doctors: ['sofia'],
  doctorIntro: 'Лікарка оцінить стан ясен, проведе гігієну й підкаже, як підтримувати результат вдома.',
  photoPairs: [
    [hygiene1Before, hygiene1After, 'Професійна гігієна'],
    [hygiene2Before, hygiene2After, 'Професійна гігієна — видалення нальоту Прістлі'],
  ],
  faq: [
    { question: 'Чистка і відбілювання — це одне й те саме?', answer: 'Під час чистки прибираємо відкладення та поверхневі пігменти. Відбілювання окремо змінює відтінок зубів.' },
    { question: 'Що робити, якщо зуби чутливі?', answer: 'Скажіть про це до процедури. Лікар врахує чутливість під час вибору способу очищення.' },
    { question: 'Як часто потрібна чистка?', answer: 'Інтервал залежить від стану ясен, кількості відкладень і домашнього догляду. Лікар порадить, коли прийти наступного разу.' },
    { question: 'Чи можна робити чистку з імплантами?', answer: 'Повідомте лікаря про імпланти або інші конструкції, щоб підібрати відповідний спосіб очищення.' },
    { question: 'Що робити, якщо ясна кровоточать?', answer: 'Розкажіть про це на огляді. Лікар оцінить стан ясен і пояснить, чи потрібна додаткова діагностика або лікування.' },
  ],
};

export const braces: ServiceLanding = {
  slug: 'brekety',
  title: 'Ортодонтія (брекети) в Києві',
  description: 'Ортодонтичне лікування брекетами в стоматологічному центрі Ukrselt у Києві. Консультація, встановлення, корекція та зняття брекетів.',
  lead: 'Оцінимо положення зубів і прикус та обговоримо план лікування брекетами.',
  submitLabel: 'Записатися на консультацію',
  priceNote: 'Стартова ціна — за фіксацію брекет-системи на одну щелепу. Діагностика, корекції та зняття зазначені в прайсі окремо.',
  prices: ['Фіксація брекет-системи, 1 щелепа', 'Фіксація самолігуючої брекет-системи, 1 щелепа', consultation, 'Корекція, активація брекет-системи, 1 щелепа', 'Зняття брекет-системи'],
  hero: { src: bracesImage, alt: 'Огляд зубів із брекетами' },
  stepsImage: { src: hygieneHero, alt: 'Лікар показує на моделі щелепи з брекетами, як доглядати за зубами' },
  steps: [
    { title: 'Огляд і план', text: 'Оцінюємо положення зубів і прикус, обговорюємо план та орієнтовну тривалість лікування.' },
    { title: 'Фіксація брекетів', text: 'Встановлюємо обрану систему й пояснюємо, як доглядати за зубами та брекетами.' },
    { title: 'Контроль і корекція', text: 'На контрольних візитах перевіряємо перебіг лікування та коригуємо систему за планом.' },
    { title: 'Зняття і збереження результату', text: 'Після завершення лікування знімаємо брекети й обговорюємо ретенцію.' },
  ],
  doctors: [],
  doctorIntro: '',
  photoPairs: [
    [braces1Before, braces1After, 'Порушення правильного співвідношення зубних рядів і нерівність ліній змикання. Лікування брекет-системою: положення зубів у боковій ділянці вирівняне, прикус стабілізований', [
      { src: braces1Stage1, caption: 'Триває поступове переміщення зміщених зубів і корекція прикусу в боковому сегменті' },
      { src: braces1Stage2, caption: 'Вигляд збоку, верхня та нижня щелепа: до лікування, на брекетах, після' },
    ]],
    [braces2Before, braces2After, 'Помітні проміжки між передніми зубами та нерівномірне положення окремих зубів у зоні усмішки. Лікування брекет-системою: змикання зубів упорядковане, контакти між зубами щільні, форма зубних дуг відновлена', [
      { src: braces2Stage1, caption: 'Дуга поступово стягує проміжки між зубами, вирівнює зубні дуги та нормалізує їхнє положення' },
      { src: braces2Stage2, caption: 'Вигляд збоку, верхня та нижня щелепа: до лікування, на брекетах, після' },
    ]],
    [braces3Before, braces3After, 'Помітне зміщення та виступання окремих зубів, невідповідність прикусу. Лікування брекет-системою: положення зубів вирівняне, прикус скоригований', [
      { src: braces3Stage1, caption: 'Триває контрольоване переміщення зубів та нормалізація прикусу' },
      { src: braces3Stage2, caption: 'Вигляд збоку, верхня та нижня щелепа: до лікування, на брекетах, після' },
    ]],
  ],
  faq: [
    { question: 'З чого почати?', answer: 'З консультації. На огляді лікар оцінить стан зубів і прикус та пояснить наступні кроки.' },
    { question: 'Скільки триває лікування?', answer: 'Орієнтовний термін залежить від вашої ситуації. Його обговорюють після діагностики.' },
    { question: 'Що входить у стартову ціну?', answer: 'Фіксація брекет-системи на одну щелепу. Інші етапи розраховуємо окремо за планом.' },
    { question: 'Як часто потрібні контрольні візити?', answer: 'Графік залежить від обраної системи та плану лікування. Лікар узгодить його з вами.' },
    { question: 'Що буде після зняття брекетів?', answer: 'Лікар пояснить, як утримати результат, і підбере варіант ретенції.' },
  ],
};
