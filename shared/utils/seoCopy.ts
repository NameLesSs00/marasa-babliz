import { SEO_COPY_DISCOVERY } from "./seoCopyDiscovery";

export type SeoRouteKey =
  | "home"
  | "about"
  | "trips"
  | "ships"
  | "destinations"
  | "categories"
  | "trip-types"
  | "accommodation"
  | "diving-courses"
  | "flights"
  | "transfers"
  | "blog"
  | "faq"
  | "contact";

export interface LocalizedSeoEntry {
  title: string;
  description: string;
}

type SeoLocale = "en" | "fr" | "ru" | "ro" | "it";

export const ROUTE_SEO_COPY: Record<
  SeoRouteKey,
  Record<SeoLocale, LocalizedSeoEntry>
> = {
  ...SEO_COPY_DISCOVERY,
  "trip-types": {
    en: {
      title: "Trip Types & Experiences",
      description:
        "Compare Egypt trip styles from private guided tours and Nile cruises to full-day excursions and multi-day itineraries.",
    },
    fr: {
      title: "Types de Sejours & Experiences",
      description:
        "Comparez nos styles de voyage en Egypte : visites guidees privees, croisieres sur le Nil, excursions a la journee et circuits complets.",
    },
    ru: {
      title: "Типы туров и форматы отдыха",
      description:
        "Выберите формат путешествия по Египту: индивидуальные туры с гидом, круизы по Нилу, однодневные и многодневные маршруты.",
    },
    ro: {
      title: "Tipuri de Excursii",
      description:
        "Compara stilurile de calatorie in Egipt: tururi private cu ghid, croaziere pe Nil, excursii de o zi si itinerarii complete.",
    },
    it: {
      title: "Tipi di Viaggio ed Esperienze",
      description:
        "Confronta gli stili di viaggio in Egitto: tour privati con guida, crociere sul Nilo, escursioni giornaliere e itinerari completi.",
    },
  },
  accommodation: {
    en: {
      title: "Hotels & Resorts in Egypt",
      description:
        "Book handpicked luxury hotels, beachfront Red Sea resorts, and boutique stays across Egypt with transparent rates.",
    },
    fr: {
      title: "Hotels & Resorts en Egypte",
      description:
        "Reservez des hotels de luxe selectionnes, resorts en bord de mer Rouge et sejours boutique partout en Egypte.",
    },
    ru: {
      title: "Отели и курорты Египта",
      description:
        "Бронируйте проверенные отели и пляжные курорты Красного моря в Египте по выгодным тарифам.",
    },
    ro: {
      title: "Hoteluri si Resorturi in Egipt",
      description:
        "Rezerva hoteluri de lux selectate, resorturi pe malul Marii Rosii si cazari boutique in Egipt.",
    },
    it: {
      title: "Hotel e Resort in Egitto",
      description:
        "Prenota hotel di lusso selezionati, resort sul Mar Rosso e soggiorni boutique in tutto l'Egitto.",
    },
  },
  "diving-courses": {
    en: {
      title: "Red Sea Diving Courses",
      description:
        "Train with certified instructors in the Red Sea. Explore beginner, PADI Open Water, Advanced, and specialty diving courses in Egypt.",
    },
    fr: {
      title: "Cours de Plongee en Mer Rouge",
      description:
        "Formez-vous avec des instructeurs certifies en mer Rouge. Cours debutants, PADI Open Water, Advanced et specialites en Egypte.",
    },
    ru: {
      title: "Курсы дайвинга в Красном море",
      description:
        "Обучение дайвингу с сертифицированными инструкторами на Красном море: программы для новичков, PADI Open Water и Advanced.",
    },
    ro: {
      title: "Cursuri de Scufundari la Marea Rosie",
      description:
        "Antreneaza-te cu instructori certificati in Marea Rosie. Cursuri pentru incepatori, PADI Open Water si Advanced in Egipt.",
    },
    it: {
      title: "Corsi di Subacquea nel Mar Rosso",
      description:
        "Impara con istruttori certificati nel Mar Rosso. Corsi per principianti, PADI Open Water, Advanced e specialita in Egitto.",
    },
  },
  flights: {
    en: {
      title: "Domestic & International Flight Inquiries",
      description:
        "Request tailored flight bookings between Cairo, Luxor, Aswan, Hurghada, and Sharm El Sheikh with Egypt Travel Swiss.",
    },
    fr: {
      title: "Demandes de Vols en Egypte",
      description:
        "Demandez vos billets d'avion sur mesure entre Le Caire, Louxor, Assouan, Hurghada et Charm el-Cheikh.",
    },
    ru: {
      title: "Авиабилеты и перелеты по Египту",
      description:
        "Оформите запрос на внутренние и международные перелеты между Каиром, Луксором, Асуаном, Хургадой и Шарм-эль-Шейхом.",
    },
    ro: {
      title: "Rezervari si Cereri de Zboruri",
      description:
        "Solicita oferte personalizate de zboruri intre Cairo, Luxor, Aswan, Hurghada si Sharm El Sheikh.",
    },
    it: {
      title: "Richieste Voli in Egitto",
      description:
        "Richiedi prenotazioni volo su misura tra Il Cairo, Luxor, Assuan, Hurghada e Sharm El Sheikh.",
    },
  },
  transfers: {
    en: {
      title: "Private Airport & City Transfers in Egypt",
      description:
        "Book reliable private airport pickups and intercity transfers across Egypt with modern air-conditioned vehicles and professional drivers.",
    },
    fr: {
      title: "Transferts Prives Aeroport & Villes en Egypte",
      description:
        "Reservez des transferts prives fiables depuis l'aeroport et entre les villes d'Egypte avec chauffeurs professionnels.",
    },
    ru: {
      title: "Частные трансферы в Египте",
      description:
        "Закажите надежный индивидуальный трансфер из аэропорта и между городами Египта на комфортабельных автомобилях.",
    },
    ro: {
      title: "Transferuri Private Aeroport si Orase",
      description:
        "Rezerva transferuri private sigure de la aeroport si intre orasele din Egipt cu soferi profesionisti.",
    },
    it: {
      title: "Trasferimenti Privati Aeroporto e Citta",
      description:
        "Prenota trasferimenti privati affidabili da aeroporto e tra le citta dell'Egitto con autisti professionisti.",
    },
  },
  blog: {
    en: {
      title: "Egypt Travel Blog & Guides",
      description:
        "Read insider Egypt travel guides, cultural insights, packing tips, and Red Sea diving stories from our local experts.",
    },
    fr: {
      title: "Blog & Guides de Voyage en Egypte",
      description:
        "Lisez nos guides pratiques sur l'Egypte, conseils culturels et recits de plongee en mer Rouge rediges par nos experts.",
    },
    ru: {
      title: "Блог и путеводитель по Египту",
      description:
        "Читайте полезные гиды по Египту, советы путешественникам, культурные обзоры и истории о Красном море.",
    },
    ro: {
      title: "Blog si Ghiduri de Calatorie in Egipt",
      description:
        "Descopera ghiduri utile de calatorie in Egipt, sfaturi practice si recomandari de la expertii nostri locali.",
    },
    it: {
      title: "Blog e Guide di Viaggio in Egitto",
      description:
        "Leggi le nostre guide di viaggio in Egitto, consigli culturali e racconti sul Mar Rosso scritti dai nostri esperti locali.",
    },
  },
  faq: {
    en: {
      title: "Frequently Asked Questions",
      description:
        "Find answers to common questions about Egypt visas, tour bookings, payments, airport transfers, and travel safety.",
    },
    fr: {
      title: "Foire Aux Questions",
      description:
        "Trouvez les reponses aux questions frequentes sur les visas pour l'Egypte, les reservations, paiements et transferts.",
    },
    ru: {
      title: "Часто задаваемые вопросы",
      description:
        "Ответы на популярные вопросы о визах в Египет, бронировании туров, оплате, трансферах и безопасности.",
    },
    ro: {
      title: "Intrebari Frecvente",
      description:
        "Gaseste raspunsuri la cele mai frecvente intrebari despre vize, rezervari, plati, transferuri si siguranta in Egipt.",
    },
    it: {
      title: "Domande Frequenti",
      description:
        "Trova risposte alle domande piu comuni su visti per l'Egitto, prenotazioni, pagamenti, trasferimenti e sicurezza.",
    },
  },
  contact: {
    en: {
      title: "Get in Touch | Marsa Babliz",
      description:
        "Contact Marsa Babliz to plan Red Sea trips, diving experiences, and coastal adventures in Marsa Alam.",
    },
    fr: {
      title: "Contact | Marsa Babliz",
      description:
        "Contactez Marsa Babliz pour organiser vos excursions en mer Rouge, vos plongees et vos aventures a Marsa Alam.",
    },
    ru: {
      title: "Контакты | Marsa Babliz",
      description:
        "Свяжитесь с Marsa Babliz, чтобы спланировать поездки по Красному морю и дайвинг в Марса-Аламе.",
    },
    ro: {
      title: "Contact | Marsa Babliz",
      description:
        "Contacteaza Marsa Babliz pentru excursii la Marea Rosie, scufundari si aventuri in Marsa Alam.",
    },
    it: {
      title: "Contatti | Marsa Babliz",
      description:
        "Contatta Marsa Babliz per organizzare escursioni sul Mar Rosso, immersioni e avventure a Marsa Alam.",
    },
  },
};
