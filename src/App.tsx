import { appSt, button, heroCard } from './style.css';

const employerUrl = 'https://example.com/placeholder-rabotodatel';
const seekerUrl = 'https://example.com/placeholder-soiskatel';

const navItems = [
  { href: '#dlya-biznesa', label: 'Для бизнеса' },
  { href: '#dlya-soiskateley', label: 'Для соискателей' },
  { href: '#kak-rabotaet', label: 'Как это работает' },
  { href: '#faq', label: 'Вопросы' },
];

const businessFeatures = [
  {
    title: 'Умный алгоритм поможет быстро создать текст вакансии',
    text: 'Просто, быстро, интуитивно',
  },
  {
    title: 'Клиенты банка хотят работать у вас',
    text: '20 млн. наших клиентов увидят ваши вакансии первыми',
  },
  {
    title: 'Ловите отклики и напоминания, чтобы не упустить лучших кандидатов',
    text: 'Статусы, контакты, дальнейшие шаги - система напомнит и поможет довести кандидата до найма',
  },
];

const seekerFeatures = [
  {
    title: 'Посмотри, сколько стоит твой опыт прямо сейчас',
    text: 'Подскажем лучших работодателей и вакансии на основании опыта и больших данных банка',
  },
  {
    title: 'Уникальные вакансии от лучших работодателей-клиентов банка',
    text: 'Теперь только реальные вакансии и быстрое трудоустройство',
  },
  {
    title: 'Следи в реальном времени, что происходит с твоим откликом',
    text: 'Напомним работодателю, если ты ждешь больше 30 минут',
  },
];

const trustItems = [
  {
    title: 'Знакомый банк-партнер',
    text: 'Резюме и вакансии в привычных приложениях',
  },
  {
    title: 'Безопасность данных превыше всего',
    text: 'Данные всегда надежно защищены в контуре банка',
  },
];

const employerSteps = [
  'Регистрация или вход как представитель юрлица-клиента банка.',
  'Публикация вакансии: описание, условия, контакты.',
  'Просмотр откликов и работа с кандидатами.',
];

const seekerSteps = [
  'Вход как клиент банка - физическое лицо.',
  'Создание или обновление резюме.',
  'Поиск вакансий и отклики на интересные позиции.',
];

const faqItems = [
  {
    question: 'Кто может пользоваться сервисом?',
    answer:
      'Целевые сегменты - клиенты банка: юрлица для размещения вакансий и физлица для резюме. Точные критерии доступа задаются в продукте и в оферте.',
  },
  {
    question: 'Это платно?',
    answer:
      'Условия тарификации и льготы для клиентов банка - заглушка: укажите фактическую модель монетизации.',
  },
  {
    question: 'Чем сервис отличается от крупных job-площадок?',
    answer:
      'Фокус на клиентах банка и едином контексте продукта. Конкретные отличия и преимущества сформулируйте после согласования с маркетингом и legal.',
  },
  {
    question: 'Как устроены персональные данные?',
    answer:
      'Заглушка: опишите политику обработки ПДн, сроки хранения и права пользователя по согласованному тексту.',
  },
  {
    question: 'Куда обратиться за поддержкой?',
    answer:
      'Укажите канал: чат банка, телефон линии поддержки продукта или email.',
  },
];

type FeatureCardProps = {
  title: string;
  text: string;
};

const FeatureCard = ({ title, text }: FeatureCardProps) => (
  <li className={appSt.featureCard}>
    <h3>{title}</h3>
    <p>{text}</p>
  </li>
);

type StepsBlockProps = {
  title: string;
  steps: string[];
};

const StepsBlock = ({ title, steps }: StepsBlockProps) => (
  <div className={appSt.flowBlock}>
    <h3 className={appSt.flowBlockTitle}>{title}</h3>
    <ol className={appSt.flowSteps}>
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  </div>
);

export const App = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <a className={appSt.skipLink} href="#main">
        Перейти к содержимому
      </a>

      <header className={appSt.siteHeader}>
        <div className={[appSt.container, appSt.headerInner].join(' ')}>
          <a className={appSt.logo} href="#">
            Альфа-работа
          </a>
          <nav className={appSt.nav} aria-label="Основная навигация">
            <ul className={appSt.navList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={appSt.headerCta}>
            <a className={button({ tone: 'ghost', size: 'small' })} href={employerUrl}>
              Вакансия
            </a>
            <a className={button({ tone: 'primary', size: 'small' })} href={seekerUrl}>
              Резюме
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className={appSt.hero} aria-labelledby="hero-title">
          <div className={[appSt.container, appSt.heroGrid].join(' ')}>
            <div>
              <p className={appSt.eyebrow}>Площадка для клиентов банка</p>
              <h1 id="hero-title" className={appSt.heroTitle}>
                Вакансии и резюме в одном сервисе
              </h1>
              <p className={appSt.lead}>
                Соединим 20 миллионов надежных соискателей и 2 млн работодателей масштабного бизнеса на платформе
                лучшего работодателя страны*
              </p>
              <div className={appSt.heroActions}>
                <a className={button({ tone: 'primary' })} href={employerUrl}>
                  Разместить вакансию
                </a>
                <a className={button({ tone: 'secondary' })} href={seekerUrl}>
                  Разместить резюме
                </a>
              </div>
              <p className={appSt.heroNote}>*по версии Forbes, HH.ru за 2025</p>
            </div>

            <div className={appSt.heroPanel} aria-hidden="true">
              <div className={heroCard({ role: 'employer' })}>
                <span className={appSt.heroCardLabel}>Юрлица</span>
                <p className={appSt.heroCardText}>Реальные вакансии от работодателей масштабного бизнеса</p>
              </div>
              <div className={heroCard({ role: 'seeker' })}>
                <span className={appSt.heroCardLabel}>Физлица</span>
                <p className={appSt.heroCardText}>Только проверенные надежные кандидаты</p>
              </div>
            </div>
          </div>
        </section>

        <section id="dlya-biznesa" className={[appSt.section, appSt.surfaceSection].join(' ')} aria-labelledby="biznes-title">
          <div className={appSt.container}>
            <h2 id="biznes-title">Для бизнеса</h2>
            <p className={appSt.sectionIntro}>
              Получите доступ к уникальной базе потенциальных сотрудников из числа проверенных клиентов банка
            </p>
            <ul className={appSt.featureGrid}>
              {businessFeatures.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </ul>
            <p className={appSt.sectionCta}>
              <a className={button({ tone: 'primary' })} href={employerUrl}>
                Разместить вакансию
              </a>
            </p>
          </div>
        </section>

        <section id="dlya-soiskateley" className={appSt.section} aria-labelledby="soiskatel-title">
          <div className={appSt.container}>
            <h2 id="soiskatel-title">Для соискателей</h2>
            <p className={appSt.sectionIntro}>
              Убедитесь прямо сейчас: 2 миллиона работодателей масштабного бизнеса готовы предложить вам работу вашей
              мечты
            </p>
            <ul className={appSt.featureGrid}>
              {seekerFeatures.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </ul>
            <p className={appSt.sectionCta}>
              <a className={button({ tone: 'secondary' })} href={seekerUrl}>
                Разместить резюме
              </a>
            </p>
          </div>
        </section>

        <section className={[appSt.section, appSt.trustSection].join(' ')} aria-labelledby="trust-title">
          <div className={appSt.container}>
            <h2 id="trust-title">Почему это удобно вместе с банком</h2>
            <ul className={appSt.trustGrid}>
              {trustItems.map((item) => (
                <li className={appSt.trustItem} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
              <li className={appSt.trustItem}>
                <h3>+1 000 актуальных резюме за последнюю неделю</h3>
                <p className={appSt.trustStat}>
                  <span className={appSt.trustStatValue}>+10 000 реальных вакансий за последний месяц</span>
                  <span className={appSt.trustStatHint}>
                    вакансий и резюме - замените на реальные показатели после запуска
                  </span>
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section id="kak-rabotaet" className={[appSt.section, appSt.surfaceSection].join(' ')} aria-labelledby="flow-title">
          <div className={appSt.container}>
            <h2 id="flow-title">Как это работает</h2>
            <div className={appSt.flowSplit}>
              <StepsBlock title="Работодатель" steps={employerSteps} />
              <StepsBlock title="Соискатель" steps={seekerSteps} />
            </div>
          </div>
        </section>

        <section id="faq" className={appSt.section} aria-labelledby="faq-title">
          <div className={appSt.narrowContainer}>
            <h2 id="faq-title">Частые вопросы</h2>
            <dl className={appSt.faq}>
              {faqItems.map((item) => (
                <div className={appSt.faqItem} key={item.question}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={[appSt.section, appSt.finalCtaSection].join(' ')} aria-labelledby="final-cta-title">
          <div className={[appSt.narrowContainer, appSt.finalCta].join(' ')}>
            <h2 id="final-cta-title">Подключайтесь к «Альфа-работа»</h2>
            <p className={appSt.finalCtaText}>
              Выберите роль и перейдите в сервис - ссылки ниже замените на боевые URL.
            </p>
            <div className={appSt.finalCtaActions}>
              <a className={button({ tone: 'primary' })} href={employerUrl}>
                Разместить вакансию
              </a>
              <a className={button({ tone: 'secondary' })} href={seekerUrl}>
                Разместить резюме
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={appSt.siteFooter}>
        <div className={[appSt.container, appSt.footerInner].join(' ')}>
          <p className={appSt.footerBrand}>© {year} Альфа-работа</p>
          <p className={appSt.footerLegal}>
            Информация на странице носит ознакомительный характер и не является публичной офертой. Условия продукта,
            требования к клиентам и ответственность сторон определяются документами банка и сервиса. Замените этот
            абзац на согласованный юридический текст.
          </p>
        </div>
      </footer>
    </>
  );
};
