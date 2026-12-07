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
      title: "Experiences & Trip Styles",
      description:
        "Compare Marsa Babliz sea experiences from full-day boat trips and reef diving outings to private charters in Marsa Alam.",
    },
    fr: {
      title: "Experiences & Formats de Sorties",
      description:
        "Comparez les experiences Marsa Babliz : sorties en bateau a la journee, plongee sur recif et excursions privees a Marsa Alam.",
    },
    ru: {
      title: "Форматы морских прогулок",
      description:
        "Сравните форматы отдыха с Marsa Babliz: дневные морские прогулки, дайвинг на рифах и индивидуальные маршруты в Марса-Аламе.",
    },
    ro: {
      title: "Experiente & Stiluri de Excursii",
      description:
        "Compara stilurile de excursii Marsa Babliz: croaziere de o zi, scufundari pe recif si iesiri private in Marsa Alam.",
    },
    it: {
      title: "Esperienze & Tipi di Uscite",
      description:
        "Confronta le esperienze Marsa Babliz: gite giornaliere in barca, immersioni sulla barriera e charter privati a Marsa Alam.",
    },
  },
  accommodation: {
    en: {
      title: "Red Sea Stays & Coastal Resorts",
      description:
        "Book handpicked Red Sea resorts and coastal accommodations in Marsa Alam and Egypt with Marsa Babliz.",
    },
    fr: {
      title: "Hebergements & Resorts en Mer Rouge",
      description:
        "Reservez des resorts et hebergements cotiers selectionnes a Marsa Alam et en mer Rouge avec Marsa Babliz.",
    },
    ru: {
      title: "Отели и курорты Красного моря",
      description:
        "Бронируйте проверенные курорты и прибрежные отели в Марса-Аламе и на Красном море с Marsa Babliz.",
    },
    ro: {
      title: "Cazari & Resorturi la Marea Rosie",
      description:
        "Rezerva resorturi selectate si cazari pe coasta Marii Rosii in Marsa Alam cu Marsa Babliz.",
    },
    it: {
      title: "Hotel & Resort sul Mar Rosso",
      description:
        "Prenota resort selezionati e soggiorni sul Mar Rosso a Marsa Alam e in Egitto con Marsa Babliz.",
    },
  },
  "diving-courses": {
    en: {
      title: "PADI & Red Sea Diving Courses",
      description:
        "Train with certified instructors in Marsa Alam. Explore beginner, Open Water, Advanced, and specialty diving courses with Marsa Babliz.",
    },
    fr: {
      title: "Cours de Plongee PADI en Mer Rouge",
      description:
        "Formez-vous avec des instructeurs certifies a Marsa Alam : cours debutants, Open Water, Advanced et specialites.",
    },
    ru: {
      title: "Курсы дайвинга PADI в Марса-Аламе",
      description:
        "Обучение дайвингу с сертифицированными инструкторами в Марса-Аламе: программы для новичков, Open Water и Advanced.",
    },
    ro: {
      title: "Cursuri de Scufundari PADI la Marea Rosie",
      description:
        "Antreneaza-te cu instructori certificati in Marsa Alam: cursuri pentru incepatori, Open Water si Advanced.",
    },
    it: {
      title: "Corsi Sub PADI nel Mar Rosso",
      description:
        "Impara con istruttori certificati a Marsa Alam: corsi per principianti, Open Water, Advanced e specialita.",
    },
  },
  flights: {
    en: {
      title: "Flight Inquiries to Marsa Alam & Egypt",
      description:
        "Request tailored domestic and international flight arrangements to Marsa Alam, Hurghada, and Cairo with Marsa Babliz.",
    },
    fr: {
      title: "Demandes de Vols vers Marsa Alam & l'Egypte",
      description:
        "Demandez vos billets d'avion sur mesure vers Marsa Alam, Hurghada et Le Caire avec Marsa Babliz.",
    },
    ru: {
      title: "Авиабилеты в Марса-Алам и по Египту",
      description:
        "Оформите запрос на перелеты в Марса-Алам, Хургаду и Каир с командой Marsa Babliz.",
    },
    ro: {
      title: "Cereri de Zboruri spre Marsa Alam & Egipt",
      description:
        "Solicita oferte personalizate de zboruri catre Marsa Alam, Hurghada si Cairo cu Marsa Babliz.",
    },
    it: {
      title: "Richieste Voli per Marsa Alam & Egitto",
      description:
        "Richiedi prenotazioni volo su misura per Marsa Alam, Hurghada e Il Cairo con Marsa Babliz.",
    },
  },
  transfers: {
    en: {
      title: "Private Airport & Coastal Transfers",
      description:
        "Book reliable private pickups from Marsa Alam and Hurghada airports to your resort or marina with Marsa Babliz.",
    },
    fr: {
      title: "Transferts Prives Aeroport & Cote",
      description:
        "Reservez des transferts prives fiables depuis les aeroports de Marsa Alam et Hurghada avec Marsa Babliz.",
    },
    ru: {
      title: "Частные трансферы в Марса-Аламе",
      description:
        "Закажите надежный индивидуальный трансфер из аэропортов Марса-Алама и Хургады с Marsa Babliz.",
    },
    ro: {
      title: "Transferuri Private Aeroport & Coasta",
      description:
        "Rezerva transferuri private sigure de la aeroporturile Marsa Alam si Hurghada cu Marsa Babliz.",
    },
    it: {
      title: "Trasferimenti Privati Aeroporto & Costa",
      description:
        "Prenota trasferimenti privati affidabili dagli aeroporti di Marsa Alam e Hurghada con Marsa Babliz.",
    },
  },
  blog: {
    en: {
      title: "Red Sea Journal & Dive Guides",
      description:
        "Read Marsa Alam reef guides, marine life stories, diving preparation tips, and Red Sea insights from the Marsa Babliz team.",
    },
    fr: {
      title: "Journal de la Mer Rouge & Guides Plongee",
      description:
        "Lisez nos guides sur les recifs de Marsa Alam, la faune marine et les conseils de plongee de l'equipe Marsa Babliz.",
    },
    ru: {
      title: "Журнал о Красном море и дайвинге",
      description:
        "Читайте гиды по рифам Марса-Алама, советы дайверам и истории о морской жизни от команды Marsa Babliz.",
    },
    ro: {
      title: "Jurnalul Marii Rosii & Ghiduri de Scufundari",
      description:
        "Descopera ghiduri despre recifurile din Marsa Alam, viata marina si sfaturi de scufundari de la Marsa Babliz.",
    },
    it: {
      title: "Diario del Mar Rosso & Guide Sub",
      description:
        "Leggi le guide sulle barriere di Marsa Alam, la vita marina e i consigli subacquei del team Marsa Babliz.",
    },
  },
  faq: {
    en: {
      title: "Frequently Asked Questions",
      description:
        "Find answers about Marsa Babliz boat trips, Marsa Alam diving requirements, equipment rental, reservations, and safety.",
    },
    fr: {
      title: "Foire Aux Questions",
      description:
        "Trouvez les reponses sur les excursions Marsa Babliz, la plongee a Marsa Alam, l'equipement et les reservations.",
    },
    ru: {
      title: "Часто задаваемые вопросы",
      description:
        "Ответы на частые вопросы о морских поездках Marsa Babliz, требованиях к дайвингу, снаряжении и бронировании.",
    },
    ro: {
      title: "Intrebari Frecvente",
      description:
        "Gaseste raspunsuri despre excursiile Marsa Babliz, cerintele de scufundari in Marsa Alam, echipament si rezervari.",
    },
    it: {
      title: "Domande Frequenti",
      description:
        "Trova risposte su gite in barca Marsa Babliz, requisiti per immersioni a Marsa Alam, attrezzatura e prenotazioni.",
    },
  },
  contact: {
    en: {
      title: "Get in Touch",
      description:
        "Contact Marsa Babliz to plan Red Sea trips, Marsa Alam diving experiences, vessel charters, and coastal adventures.",
    },
    fr: {
      title: "Contact",
      description:
        "Contactez Marsa Babliz pour organiser vos excursions en mer Rouge, vos plongees et vos aventures a Marsa Alam.",
    },
    ru: {
      title: "Контакты",
      description:
        "Свяжитесь с Marsa Babliz, чтобы спланировать поездки по Красному морю и дайвинг в Марса-Аламе.",
    },
    ro: {
      title: "Contact",
      description:
        "Contacteaza Marsa Babliz pentru excursii la Marea Rosie, scufundari si aventuri in Marsa Alam.",
    },
    it: {
      title: "Contatti",
      description:
        "Contatta Marsa Babliz per organizzare escursioni sul Mar Rosso, immersioni e avventure a Marsa Alam.",
    },
  },
};
