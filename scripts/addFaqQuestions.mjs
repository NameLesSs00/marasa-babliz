const API_BASE_URL = 'https://marsoubble.runasp.net';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTUzMjc4fQ.CNNa7x4FKHj8ewN0nsET0kRpqtY8LtpbtUVPhiU5Kbc';

const faqQuestions = [
  {
    text: {
      en: 'What diving certifications do you accept?',
      fr: 'Quelles certifications de plongée acceptez-vous?',
      ru: 'Какие сертификаты по дайвингу вы принимаете?',
      ro: 'Ce certificări de scufundări acceptați?',
      it: 'Quali certificazioni subacquee accettate?',
    },
    answer: {
      en: 'We accept all major diving certifications including PADI, SSI, CMAS, NAUI, and other internationally recognized organizations. If you have any certification, please bring your card with you.',
      fr: 'Nous acceptons toutes les principales certifications de plongée, notamment PADI, SSI, CMAS, NAUI et autres organisations reconnues internationalement. Si vous avez une certification, veuillez apporter votre carte.',
      ru: 'Мы принимаем все основные сертификаты по дайвингу, включая PADI, SSI, CMAS, NAUI и другие международно признанные организации. Если у вас есть сертификат, пожалуйста, возьмите его с собой.',
      ro: 'Acceptăm toate certificările majore de scufundări, inclusiv PADI, SSI, CMAS, NAUI și alte organizații recunoscute internațional. Dacă aveți o certificare, vă rugăm să aduceți cardul dumneavoastră.',
      it: 'Accettiamo tutte le principali certificazioni subacquee tra cui PADI, SSI, CMAS, NAUI e altre organizzazioni riconosciute a livello internazionale. Se hai una certificazione, porta la tua tessera.',
    },
  },
  {
    text: {
      en: 'Do I need to bring my own diving equipment?',
      fr: 'Dois-je apporter mon propre équipement de plongée?',
      ru: 'Нужно ли мне брать с собой собственное снаряжение для дайвинга?',
      ro: 'Trebuie să aduc propriul meu echipament de scufundare?',
      it: 'Devo portare la mia attrezzatura subacquea?',
    },
    answer: {
      en: 'No, we provide all necessary diving equipment including wetsuit, BCD, regulator, mask, fins, and weights. However, if you prefer to use your own equipment, you are welcome to bring it. We recommend bringing your own mask for comfort.',
      fr: 'Non, nous fournissons tout l\'équipement de plongée nécessaire, y compris combinaison, gilet stabilisateur, détendeur, masque, palmes et lests. Cependant, si vous préférez utiliser votre propre équipement, vous êtes les bienvenus. Nous recommandons d\'apporter votre propre masque pour plus de confort.',
      ru: 'Нет, мы предоставляем все необходимое снаряжение для дайвинга, включая гидрокостюм, компенсатор плавучести, регулятор, маску, ласты и грузы. Однако, если вы предпочитаете использовать свое собственное снаряжение, вы можете его принести. Мы рекомендуем брать свою маску для комфорта.',
      ro: 'Nu, oferim tot echipamentul necesar pentru scufundare, inclusiv costum de neopren, BCD, regulator, mască, labe și greutăți. Cu toate acestea, dacă preferați să folosiți propriul echipament, sunteți binevenit să îl aduceți. Recomandăm să aduceți propria mască pentru confort.',
      it: 'No, forniamo tutta l\'attrezzatura subacquea necessaria tra cui muta, GAV, erogatore, maschera, pinne e zavorra. Tuttavia, se preferisci usare la tua attrezzatura, sei il benvenuto a portarla. Consigliamo di portare la propria maschera per comodità.',
    },
  },
  {
    text: {
      en: 'What is the minimum age for diving?',
      fr: 'Quel est l\'âge minimum pour plonger?',
      ru: 'Каков минимальный возраст для дайвинга?',
      ro: 'Care este vârsta minimă pentru scufundări?',
      it: 'Qual è l\'età minima per immergersi?',
    },
    answer: {
      en: 'Children aged 10 and above can participate in diving activities with proper certification. For younger children (8-9 years), we offer shallow water introduction dives under direct supervision. All minors must have parental consent.',
      fr: 'Les enfants âgés de 10 ans et plus peuvent participer à des activités de plongée avec une certification appropriée. Pour les enfants plus jeunes (8-9 ans), nous proposons des plongées d\'initiation en eau peu profonde sous surveillance directe. Tous les mineurs doivent avoir le consentement parental.',
      ru: 'Дети в возрасте от 10 лет и старше могут участвовать в дайвинг-мероприятиях с соответствующим сертификатом. Для младших детей (8-9 лет) мы предлагаем вводные погружения на мелководье под прямым наблюдением. Все несовершеннолетние должны иметь согласие родителей.',
      ro: 'Copiii în vârstă de 10 ani și peste pot participa la activități de scufundare cu certificare adecvată. Pentru copiii mai mici (8-9 ani), oferim scufundări de introducere în apă puțin adâncă sub supraveghere directă. Toți minorii trebuie să aibă consimțământul părinților.',
      it: 'I bambini di età pari o superiore a 10 anni possono partecipare alle attività subacquee con la certificazione appropriata. Per i bambini più piccoli (8-9 anni), offriamo immersioni introduttive in acque poco profonde sotto supervisione diretta. Tutti i minori devono avere il consenso dei genitori.',
    },
  },
  {
    text: {
      en: 'How far in advance should I book?',
      fr: 'Combien de temps à l\'avance dois-je réserver?',
      ru: 'За сколько времени нужно бронировать?',
      ro: 'Cu cât timp în avans ar trebui să rezerv?',
      it: 'Con quanto anticipo devo prenotare?',
    },
    answer: {
      en: 'We recommend booking at least 48 hours in advance to ensure availability, especially during peak season (October to April). However, we can often accommodate last-minute bookings if spaces are available. Contact us directly for urgent requests.',
      fr: 'Nous recommandons de réserver au moins 48 heures à l\'avance pour garantir la disponibilité, en particulier pendant la haute saison (octobre à avril). Cependant, nous pouvons souvent répondre aux réservations de dernière minute si des places sont disponibles. Contactez-nous directement pour les demandes urgentes.',
      ru: 'Мы рекомендуем бронировать как минимум за 48 часов, чтобы обеспечить наличие мест, особенно в пиковый сезон (с октября по апрель). Однако мы часто можем принять бронирования в последнюю минуту, если места доступны. Свяжитесь с нами напрямую для срочных запросов.',
      ro: 'Recomandăm să rezervați cu cel puțin 48 de ore în avans pentru a asigura disponibilitatea, mai ales în sezonul de vârf (octombrie până în aprilie). Cu toate acestea, putem acomoda adesea rezervări de ultimă oră dacă sunt locuri disponibile. Contactați-ne direct pentru solicitări urgente.',
      it: 'Consigliamo di prenotare almeno 48 ore in anticipo per garantire la disponibilità, soprattutto durante l\'alta stagione (da ottobre ad aprile). Tuttavia, possiamo spesso accogliere prenotazioni dell\'ultimo minuto se ci sono posti disponibili. Contattateci direttamente per richieste urgenti.',
    },
  },
  {
    text: {
      en: 'What is included in the diving package price?',
      fr: 'Qu\'est-ce qui est inclus dans le prix du forfait plongée?',
      ru: 'Что входит в стоимость дайвинг-пакета?',
      ro: 'Ce este inclus în prețul pachetului de scufundări?',
      it: 'Cosa è incluso nel prezzo del pacchetto diving?',
    },
    answer: {
      en: 'Our diving packages include boat transfers, all diving equipment, professional dive guide, refreshments on board, and dive insurance. Prices do not include marine park fees, underwater photography services, or nitrox fills (available at additional cost).',
      fr: 'Nos forfaits de plongée comprennent les transferts en bateau, tout l\'équipement de plongée, un guide de plongée professionnel, des rafraîchissements à bord et une assurance plongée. Les prix n\'incluent pas les frais du parc marin, les services de photographie sous-marine ou les remplissages nitrox (disponibles à un coût supplémentaire).',
      ru: 'Наши дайвинг-пакеты включают трансфер на лодке, все снаряжение для дайвинга, профессионального гида, прохладительные напитки на борту и страховку дайвинга. Цены не включают сборы морского парка, услуги подводной фотографии или заправку найтроксом (доступны за дополнительную плату).',
      ro: 'Pachetele noastre de scufundări includ transferuri cu barca, tot echipamentul de scufundare, ghid profesionist de scufundări, răcoritoare la bord și asigurare de scufundări. Prețurile nu includ taxele parcului marin, serviciile de fotografie subacvatică sau umpleri cu nitrox (disponibile la cost suplimentar).',
      it: 'I nostri pacchetti diving includono trasferimenti in barca, tutta l\'attrezzatura subacquea, guida subacquea professionale, rinfreschi a bordo e assicurazione diving. I prezzi non includono le tasse del parco marino, i servizi di fotografia subacquea o le ricariche nitrox (disponibili a costo aggiuntivo).',
    },
  },
  {
    text: {
      en: 'What are the best dive sites for beginners in Marsa Alam?',
      fr: 'Quels sont les meilleurs sites de plongée pour débutants à Marsa Alam?',
      ru: 'Какие лучшие места для дайвинга для начинающих в Марса Алам?',
      ro: 'Care sunt cele mai bune site-uri de scufundări pentru începători în Marsa Alam?',
      it: 'Quali sono i migliori siti di immersione per principianti a Marsa Alam?',
    },
    answer: {
      en: 'For beginners, we recommend Abu Dabbab Bay (famous for sea turtles and dugongs), Marsa Mubarak (shallow reef with diverse marine life), and Elphinstone North (protected area with gentle currents). All sites feature easy entry points and depths suitable for Open Water divers.',
      fr: 'Pour les débutants, nous recommandons Abu Dabbab Bay (célèbre pour les tortues de mer et les dugongs), Marsa Mubarak (récif peu profond avec une vie marine diversifiée) et Elphinstone Nord (zone protégée avec des courants doux). Tous les sites disposent de points d\'entrée faciles et de profondeurs adaptées aux plongeurs Open Water.',
      ru: 'Для начинающих мы рекомендуем залив Абу Даббаб (известен морскими черепахами и дюгонями), Марса Мубарак (мелководный риф с разнообразной морской жизнью) и Эльфинстоун Норт (охраняемая зона с мягкими течениями). Все места имеют легкие точки входа и глубины, подходящие для дайверов Open Water.',
      ro: 'Pentru începători, recomandăm Abu Dabbab Bay (faimoas pentru broaștele țestoase marine și dugongi), Marsa Mubarak (recif puțin adânc cu viață marină diversă) și Elphinstone Nord (zonă protejată cu curente blânde). Toate site-urile au puncte de intrare ușoare și adâncimi potrivite pentru scafandri Open Water.',
      it: 'Per i principianti, consigliamo Abu Dabbab Bay (famosa per le tartarughe marine e i dugonghi), Marsa Mubarak (barriera corallina poco profonda con diverse forme di vita marina) e Elphinstone Nord (area protetta con correnti delicate). Tutti i siti presentano punti di ingresso facili e profondità adatte ai sub Open Water.',
    },
  },
];

async function addFaqQuestion(question) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/Questions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${TOKEN}`,
      },
      body: JSON.stringify(question),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${JSON.stringify(data)}`);
    }
    
    console.log(`✓ Added: "${question.text.en}"`);
    return data;
  } catch (error) {
    console.error(`✗ Failed to add: "${question.text.en}"`);
    console.error(`  Error: ${error.message}`);
    throw error;
  }
}

async function main() {
  console.log('Starting to add FAQ questions...\n');
  
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < faqQuestions.length; i++) {
    const question = faqQuestions[i];
    console.log(`[${i + 1}/${faqQuestions.length}] Processing...`);
    
    try {
      await addFaqQuestion(question);
      successCount++;
    } catch (error) {
      failCount++;
      console.error(`Error details: ${error.stack || error}`);
    }
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log(`\n========================================`);
  console.log(`Summary:`);
  console.log(`  Successfully added: ${successCount} questions`);
  console.log(`  Failed: ${failCount} questions`);
  console.log(`========================================`);
  
  process.exit(0);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
