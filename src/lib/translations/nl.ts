import { ATHLETE_COUNTS } from "@/lib/constants";

export const nl = {
  swimAnalysis: {
    meta: {
      title: "Videozwemanalyse | Ward Pellegrims Coaching",
      description:
        "Ontvang persoonlijke feedback op je borstcrawl van zwem- en triatloncoach Ward Pellegrims. Stuur 2 à 3 korte video's en ontvang binnen 3 werkdagen een visueel analyserapport als pdf.",
    },
    label: "Persoonlijke coaching, waar je ook zwemt",
    title: "Zwem sneller met minder moeite — persoonlijke videozwemanalyse",
    description:
      "Krijg persoonlijke feedback op je zwemtechniek van coach Ward Pellegrims, zonder een afspraak in het zwembad. Film 2 à 3 korte video's met je smartphone en ontvang binnen 3 werkdagen een persoonlijk visueel analyserapport.",
    cta: "Boek je zwemanalyse — $89",
    unavailable: "Boeken is momenteel niet mogelijk. Neem contact op via",
    promo:
      "Volg je een van onze TrainingPeaks-zwemschema's? Gebruik de promotiecode TPPLAN bij het afrekenen voor $20 korting.",
    imageAlt: "Zijaanzicht onder water van een zwemmer die borstcrawl zwemt",
    benefitsTitle: "Wat je krijgt",
    benefits: [
      {
        title: "Visueel analyserapport (pdf met annotaties)",
        description:
          "Beelden met annotaties, frame per frame, over je lichaamshouding, handinsteek, hoge elleboog tijdens de catch, beenslag en ademhaling.",
      },
      {
        title: "Je 3 belangrijkste aandachtspunten",
        description:
          "Heldere, praktische verbeterpunten: de drie aanpassingen die je helpen je tempo per 100 meter te verbeteren.",
      },
      {
        title: "Oefeningen op maat",
        description:
          "Concrete oefeningen afgestemd op jouw zwemslag en geïntegreerd in onze TrainingPeaks-zwemschema's voor 70.3 van 12 en 18 weken.",
      },
    ],
    stepsTitle: "Zo werkt het",
    steps: {
      book: {
        title: "Boek en betaal",
        description: "Reken in 30 seconden af via Stripe.",
      },
      film: {
        title: "Film 2 à 3 korte video's",
        description:
          "Film met een smartphone vanaf de zwembadkant (15–25 seconden per hoek: voor- en zijaanzicht) en stuur de video's naar",
      },
      report: {
        title: "Ontvang je rapport",
        description:
          "Binnen 3 werkdagen nadat we je video's ontvangen, krijg je je persoonlijke pdf-analyserapport met annotaties en een checklist met oefeningen voor aan het zwembad.",
      },
    },
    guidelinesTitle: "Filmrichtlijnen",
    guidelinesDescription:
      "Film 2 à 3 video's van elk 15–25 seconden, bij voorkeur aan 60 beelden per seconde.",
    guidelines: [
      {
        title: "Vooraanzicht",
        description:
          "Zwem 15–20 meter recht naar de camera toe, zodat je handinsteek, eventuele kruisbeweging en de houding van je hoofd en ademhaling zichtbaar zijn.",
      },
      {
        title: "Zijaanzicht",
        description:
          "Film vanaf de zwembadkant terwijl je meeloopt, of gebruik een onderwatercamera, zodat je lichaamshouding, catch en beenslag zichtbaar zijn.",
      },
      {
        title: "Tempo",
        description:
          "Zwem op je normale 70.3- of aerobe tempo, niet op sprintsnelheid.",
      },
    ],
    delivery: {
      title: "Versturen",
      description:
        "Stuur je video's via Google Drive, iCloud of WeTransfer samen met je volledige naam naar",
    },
    closingTitle: "Klaar om je zwemslag te verbeteren?",
    closingDescription:
      "Ontvang persoonlijke feedback en een helder plan voor je volgende zwemsessie.",
  },

  // Meta data
  meta: {
    title: "Ward Pellegrims Coaching",
    description:
      "Elite coaching in zwemmen en triatlon. Zwem- en triatloncoach met online trainingsprogramma's, techniekanalyse en coaching services.",
    keywords:
      "zwemcoach, triatloncoach, zwemtraining, triatlontraining, België, Ward Pellegrims",
  },

  // Navigation
  nav: {
    about: "Info",
    coaching: "Individueel",
    projects: "Projecten",
    contact: "Contact",
    groupTraining: "Groepen",
    swimAnalysis: "Zwemanalyse",
    executiveCoaching: "Voor Ondernemers",
  },

  groups: {
    title: "Groepstraining",
    description:
      "Verbeter je techniek en conditie in een motiverende groepsomgeving.",
    viewDetails: "Bekijk Details",
    winterFriday: {
      title: "Wintertraining Vrijdag",
      subtitle: "2025 - 2026",
      description:
        "Groepstraining voor beginners en gevorderden op vrijdagmiddag.",
    },
    winterTuesday: {
      title: "Wintertraining Dinsdag",
      subtitle: "2026",
      description:
        "Nieuw! Groepstraining voor gevorderden op dinsdagmiddag vanaf januari 2026.",
    },
  },
  groupTrainingDetail: {
    groupsTitle: "Focus",
    practicalTitle: "Praktische Informatie",
    levelLabel: "Niveau:",
    coachLabel: "Coach:",
    locationLabel: "Locatie:",
    dayLabel: "Dag:",
    priceLabel: "Prijs:",
    gearLabel: "Benodigd materiaal:",
    invoiceLabel: "Facturatie:",
    invoiceValue: "Factuur mogelijk op aanvraag",
    datesTitle: "Trainingsdata",
    datesFooterTemplate: "Alle sessies vinden plaats op {day} in het",
    enrollTitle: "Inschrijven",
    enrollSubtitleTemplate: "Locatie: {location} • {day} • {price}",
    enrollmentSignupTitle: "Bevestig en betaal meteen",
    enrollmentSignupIntro:
      "Bevestig je plaats onmiddellijk via de inschrijfknop.",
    enrollmentOptionCta: "Inschrijven",
    enrollmentClosedLabel: "Inschrijving Afgesloten",
    enrollmentContactFallbackLabel: "Contacteer Voor Inschrijving",
    questionsText: "Vragen over je inschrijving, facturatie of iets anders?",
    contactLinkText: "Neem contact op via het contactformulier",
    seasons: {
      spring: "Lente",
      summer: "Zomer",
      autumn: "Herfst",
      winter: "Winter",
    },
    levels: {
      beginner: "Beginner",
      advanced: "Gevorderd",
    },
  },

  // Profile
  profile: "Zwem- en triatloncoach",

  // About section
  about: {
    title: "Ward Pellegrims",
    subtitle: "Coaching in zwemmen, triatlon en duursporten.",
    intro1:
      "Wil jij gebruik maken van mijn 12 jaar ervaring in het begeleiden van Olympische topsporters en meedrijven op het Olympische succesverhaal dat ik samen met Ronald Gaastra heb mogen beleven?",
    intro2:
      "Heb je nood aan een gestructureerd schema of individuele begeleiding, wetenschappelijk onderbouwd dankzij mijn achtergrond als Master in de Bewegingswetenschappen en Master in de Revalidatiewetenschappen?",
    intro3:
      "Wil je op een verantwoorde manier je limieten opzoeken en hierdoor jouw ambitieuze sportprestatie waarmaken?",
    intro4:
      "De zilveren medaille van Pieter Timmers op de Olympische spelen van 2016 in Rio is voorlopig het hoogtepunt in mijn loopbaan als coach, maar ik wil er graag bij zijn wanneer jij je eigen sportieve doel waarmaakt!",
    bannerAlt: "Zwembanner",
    exploreCoaching: "Ontdek mijn coaching",
    getInTouch: "Neem contact op",
    myStory: "Mijn verhaal",
    yearsExperience: "Jaren ervaring",
    clientsCoached: "Gecoachte atleten",
    swimPromo: {
      text: "Extra groepstraining zwemmen op dinsdag",
      button: "Meer info",
      ariaLabel: "Meer informatie over de groepstraining zwemmen op dinsdag",
    },
  },

  // Coaching section
  coaching: {
    title: "Individuele coaching",
    intro: "Op de volgende manieren kan ik jou helpen om beter te presteren",
    services: {
      swim: "Zwemmen",
      bike: "Wielrennen",
      run: "Lopen",
      triathlon: "Triatlon",
      executive: "Coaching voor executives",
    },
    serviceDescriptions: {
      swim: "Techniektraining en individuele trainingsschema's",
      bike: "Individuele trainingsschema's",
      run: "Individuele trainingsschema's",
      triathlon: "Individuele trainingsschema's",
      executive: "Lifestyle & mentale coaching",
    },
    learnMore: "Meer info",
    highlights: {
      swim: "Zwemmen",
      bike: "Wielrennen",
      run: "Lopen",
      triathlon: "Triatlon",
      executive: "Executive",
    },
  },

  cta: {
    title: "Klaar om je prestaties te maximaliseren?",
    subtitle: `Sluit je aan bij meer dan ${ATHLETE_COUNTS.CLIENTS} atleten die hun doelen hebben bereikt met gepersonaliseerde coachingprogramma's.`,
    button: "Start je reis",
  },

  // Projects section
  projects: {
    // Section headers
    featuredWork: "Uitgelicht werk",
    // Action buttons
    viewProject: "Bekijk project",
    learnMore: "Meer info",
    view: "Bekijk",
    // Categories
    categories: {
      swimming: "Zwemmen",
      cycling: "Wielrennen",
      triathlon: "Triatlon",
    },
  },

  // Homepage partner section
  partners: {
    title: "Onze Partners",
    description: "Vertrouwde merken die de weg van elke atleet ondersteunen.",
    visitLabel: "Bezoek partner",
  },

  // Footer section
  footer: {
    copyright: "© Ward Pellegrims. Alle rechten voorbehouden.",
    companyName: "Ward Pellegrims",
    address: "Luiaardweg 21, 1850 Grimbergen",
    vatNumber: "BTW: BE0777482318",
    legalForm: "Commanditaire vennootschap",
    navigationTitle: "Navigatie",
    followUs: "Volg Ons",
    legal: "Algemene Voorwaarden",
    privacy: "Privacyverklaring",
  },

  // Pagina algemene voorwaarden
  generalTerms: {
    meta: {
      title: "Algemene Voorwaarden | Ward Pellegrims",
      description:
        "Juridische voorwaarden van Ward Pellegrims voor sportcoaching en zwem- en triatlontrajecten in België.",
    },
    title: "Algemene Voorwaarden",
    lastUpdated: "Laatst bijgewerkt: 7 oktober 2025",
    intro:
      'Deze algemene voorwaarden (de "Voorwaarden") regelen elk aanbod, elke inschrijving en elke overeenkomst voor sportcoaching, zwemlessen, triatlontraining en aanverwante diensten die door Ward Pellegrims worden aangeboden. Door een dienst te boeken, online of via e-mail in te schrijven of een overeenkomst te ondertekenen, bevestig je dat je deze Voorwaarden hebt gelezen en aanvaard.',
    sections: [
      {
        id: "scope",
        title: "1. Toepassingsgebied en partijen",
        paragraphs: [
          "De Voorwaarden zijn van toepassing op alle diensten die Ward Pellegrims CV aanbiedt, een commanditaire vennootschap naar Belgisch recht. Afwijkingen zijn enkel geldig indien ze uitdrukkelijk en schriftelijk werden overeengekomen.",
          'In deze Voorwaarden verwijzen "wij", "we" of "ons" naar Ward Pellegrims CV en verwijst "je" of "jij" naar de natuurlijke persoon of rechtspersoon die onze diensten aankoopt of eraan deelneemt.',
        ],
      },
      {
        id: "identification",
        title: "2. Identificatie van de onderneming",
        paragraphs: [
          "Ward Pellegrims CV, Luiaardweg 21, 1850 Grimbergen, België.",
          "BTW-nummer: BE 0777.482.318 (ingeschreven in de Kruispuntbank van Ondernemingen - KBO nummer 0777.482.318).",
          "E-mail: info@pellegrims.coach",
        ],
      },
      {
        id: "services",
        title: "3. Diensten",
        paragraphs: [
          "Wij bieden individuele en groepstrajecten, sportkampen, clinics en advies aan voor zwemmen, triatlon en duursporten. De inhoud, duur en resultaten van elke dienst worden beschreven op onze website, in promotionele materialen of in een offerte op maat.",
          "We behouden ons het recht voor om het programma van een traject aan te passen wanneer dat om didactische, veiligheids- of organisatorische redenen nodig is. Elke materiële wijziging wordt vóór de start meegedeeld.",
          "Alle diensten, abonnementen en trajecten zijn strikt persoonlijk en niet-overdraagbaar. Ze kunnen niet worden verkocht, geruild of overgedragen aan derden zonder onze voorafgaande schriftelijke toestemming.",
        ],
      },
      {
        id: "booking",
        title: "4. Inschrijvingen en totstandkoming van de overeenkomst",
        paragraphs: [
          "Een inschrijving is definitief zodra je het online formulier voltooit, je deelname via e-mail bevestigt of een overeenkomst op maat ondertekent en wij een schriftelijke bevestiging verzenden. Bij overeenkomsten op afstand via de website of e-mail komt de overeenkomst tot stand zodra je onze bevestigingsmail ontvangt.",
          "Je staat ervoor in dat alle verstrekte deelnemersgegevens correct zijn, inclusief medische informatie die relevant is voor een veilige deelname. Wij kunnen een inschrijving weigeren of annuleren wanneer essentiële informatie ontbreekt of onjuist is.",
        ],
      },
      {
        id: "prices-payments",
        title: "5. Prijzen, betalingen en facturatie",
        paragraphs: [
          "Alle prijzen worden in euro uitgedrukt en zijn inclusief Belgische btw, tenzij anders vermeld. Eventuele bijkomende kosten (zoals zwembadtoegang, verplaatsing of verblijf) worden duidelijk aangegeven in het aanbod.",
          "Tenzij anders bepaald, zijn facturen betaalbaar binnen 30 dagen na factuurdatum. Bij laattijdige betaling zijn van rechtswege nalatigheidsintresten verschuldigd en rekenen we €15 administratiekosten per herinnering aan. We kunnen deelname schorsen tot de volledige betaling is ontvangen.",
        ],
      },
      {
        id: "withdrawal",
        title: "6. Herroepingsrecht en annulaties",
        paragraphs: [
          "Consumenten die op afstand boeken, beschikken over een wettelijk herroepingsrecht om binnen 14 kalenderdagen na bevestiging de overeenkomst zonder opgave van redenen te ontbinden. Je oefent dit recht uit door ons binnen die termijn via e-mail te informeren.",
          "Het herroepingsrecht vervalt zodra de dienst volledig is uitgevoerd, of wanneer de cursus start met jouw voorafgaande uitdrukkelijke toestemming en erkenning dat je jouw herroepingsrecht verliest zodra de uitvoering begint.",
          "Tenzij anders overeengekomen geldt buiten de wettelijke herroepingstermijn: annulaties meer dan 14 dagen voor de start zijn kosteloos; annulaties tussen 14 en 7 dagen voor de start brengen 50% van de totale prijs in rekening; bij annulaties binnen de zeven dagen of na de start is geen terugbetaling mogelijk.",
          "Indien wij een activiteit annuleren of moeten uitstellen wegens omstandigheden binnen onze controle, bieden wij je de keuze tussen een alternatieve datum of een volledige terugbetaling van het betaalde bedrag. Indien wij moeten annuleren wegens overmacht (zoals extreme weersomstandigheden, pandemie, brand of andere onvoorziene gebeurtenissen buiten onze redelijke controle), bieden wij waar mogelijk een alternatieve datum aan. Wanneer geen alternatief kan worden geboden, ontvang je een terugbetaling of tegoed voor een latere dienst. Wij zijn niet aansprakelijk voor bijkomende kosten die je hebt gemaakt (bijvoorbeeld verplaatsing, verblijf of andere voorbereidingskosten) tenzij de annulatie veroorzaakt is door onze opzettelijke of zware fout.",
        ],
      },
      {
        id: "participant-obligations",
        title: "7. Verplichtingen van de deelnemer, gezondheid en veiligheid",
        paragraphs: [
          "Door in te schrijven voor onze diensten verklaar je dat je in goede gezondheid verkeert en fysiek en mentaal in staat bent om veilig deel te nemen aan de sportactiviteiten. Indien je twijfelt over je geschiktheid om deel te nemen, raadpleeg dan eerst een arts.",
          "Je bent verplicht om ons vóór de start volledig en naar waarheid te informeren over alle relevante medische aandoeningen, blessures, allergieën, medicijngebruik of andere gezondheidskwesties die invloed kunnen hebben op je veilige deelname. Het verzwijgen van essentiële informatie kan leiden tot uitsluiting van deelname zonder terugbetaling.",
          "Tijdens de activiteit ben je verplicht om onmiddellijk te melden wanneer je pijn, ongemak, duizeligheid of andere symptomen ervaart. Je blijft te allen tijde verantwoordelijk voor het correct inschatten van je eigen conditie en grenzen.",
          "Je volgt alle veiligheidsinstructies van onze coaches of het personeel van de locatie op. We kunnen deelnemers die gevaarlijk of storend gedrag stellen uitsluiten zonder terugbetaling. Deelname aan alle activiteiten gebeurt op eigen risico.",
        ],
      },
      {
        id: "liability",
        title:
          "8. Aard van de dienstverlening, aansprakelijkheid en verzekeringen",
        paragraphs: [
          "Onze coaching- en trainingsdiensten vormen een inspanningsverbintenis, geen resultaatsverbintenis. Dit betekent dat wij ons inspannen om kwalitatieve begeleiding, advies en trainingen te leveren volgens de beste professionele standaarden, maar dat wij geen garantie geven op het behalen van specifieke sportieve resultaten, prestatieverbeteringen of andere uitkomsten. Sportieve vooruitgang hangt af van vele factoren buiten onze controle, waaronder jouw inzet, discipline, aanleg en fysieke conditie.",
          "Wij zijn enkel aansprakelijk voor rechtstreekse schade die het gevolg is van onze opzettelijke of zware fout. Onze aansprakelijkheid is beperkt tot het bedrag van de overeengekomen dienst. Wij zijn niet aansprakelijk voor onrechtstreekse schade zoals gevolgschade, gederfde winst, verlies van kansen of immateriële schade.",
          "Deelname aan sportactiviteiten houdt altijd een zeker risico in op blessures of andere lichamelijke klachten. Je blijft te allen tijde verantwoordelijk voor het inschatten van je eigen conditie en het afsluiten van een passende persoonlijke sportieve en/of gezondheidsverzekering. Wij beschikken over een beroepsaansprakelijkheidsverzekering conform de Belgische wetgeving.",
        ],
      },
      {
        id: "intellectual-property",
        title: "9. Intellectuele eigendom",
        paragraphs: [
          "Trainingsschema’s, cursusmateriaal, video’s en andere inhoud die wij bezorgen blijven onze intellectuele eigendom. Je ontvangt een niet-overdraagbare licentie voor persoonlijk gebruik. Het delen, reproduceren of commercieel gebruiken van dit materiaal zonder schriftelijke toestemming is verboden.",
        ],
      },
      {
        id: "privacy",
        title: "10. Persoonsgegevens",
        paragraphs: [
          "Wij verwerken persoonsgegevens in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG) en onze privacyverklaring. Gegevens die we bij inschrijving of coaching ontvangen, gebruiken wij uitsluitend voor klantenbeheer, dienstverlening en wettelijke verplichtingen.",
          "Je kan je gegevens inkijken, laten verbeteren of verwijderen via info@pellegrims.coach. Klachten kan je indienen bij de Gegevensbeschermingsautoriteit (www.gegevensbeschermingsautoriteit.be).",
        ],
      },
      {
        id: "image-rights",
        title: "11. Beeldrechten en gebruik van foto's en video's",
        paragraphs: [
          "Tijdens trainingen, kampen en andere activiteiten kunnen wij foto's en video-opnames maken voor documentatie-, marketing- en promotiedoeleinden. Door deel te nemen aan onze diensten geef je toestemming voor het maken van dergelijke beelden waarop jij zichtbaar bent.",
          "Wij kunnen deze beelden gebruiken op onze website, sociale media (zoals Instagram, Facebook en LinkedIn), in nieuwsbrieven, brochures en andere promotiematerialen. De beelden blijven onze eigendom en kunnen worden gebruikt zolang ze relevant zijn voor onze communicatie.",
          "Je hebt te allen tijde het recht om deze toestemming in te trekken of bezwaar te maken tegen het gebruik van specifieke beelden waarop jij herkenbaar bent. Neem hiervoor contact op via info@pellegrims.coach. Wij zullen binnen redelijke termijn de betreffende beelden verwijderen, voor zover dit technisch mogelijk is. Eerder gepubliceerde of gedistribueerde materialen kunnen wij echter niet volledig uit alle kanalen verwijderen.",
          "Wij respecteren jouw privacy en zullen beelden nooit gebruiken op een manier die jou in diskrediet kan brengen of je privacy op onevenredige wijze kan schenden.",
        ],
      },
      {
        id: "confidentiality",
        title: "12. Vertrouwelijkheid",
        paragraphs: [
          "Beide partijen verbinden zich ertoe om alle vertrouwelijke informatie die zij tijdens de samenwerking ontvangen geheim te houden. Vertrouwelijke informatie omvat onder meer persoonlijke trainingsdata, gezondheidsgegevens, prestaties, testresultaten, persoonlijke doelstellingen en andere niet-publieke informatie.",
          "Wij zullen jouw trainingsgegevens en persoonlijke informatie niet delen met derden, behalve wanneer dit strikt noodzakelijk is voor de uitvoering van onze diensten (bijvoorbeeld met een gespecialiseerde trainer of fysiotherapeut), wanneer je hiervoor expliciete toestemming hebt gegeven, of wanneer wij hiertoe wettelijk verplicht zijn.",
          "Ook jij verbindt je ertoe om onze bedrijfsmatige informatie, trainingsmethodieken en andere vertrouwelijke zaken die je tijdens de samenwerking leert kennen, niet zonder toestemming te delen of commercieel te gebruiken.",
          "Deze vertrouwelijkheidsplicht blijft gelden na beëindiging van de overeenkomst.",
        ],
      },
      {
        id: "complaints",
        title: "13. Klachten en geschillenregeling",
        paragraphs: [
          "Meld klachten binnen zeven kalenderdagen na de betrokken dienst of nadat je het probleem hebt vastgesteld. We bevestigen ontvangst binnen vijf werkdagen en streven ernaar je klacht binnen 15 werkdagen inhoudelijk te beantwoorden.",
          "Komen we niet tot een oplossing, dan kan je terecht bij de Consumentenombudsdienst (www.consumentenombudsdienst.be) of via het Europees ODR-platform (ec.europa.eu/odr).",
        ],
      },
      {
        id: "law",
        title: "14. Toepasselijk recht en bevoegde rechtbank",
        paragraphs: [
          "Deze Voorwaarden worden beheerst door het Belgische recht. Enkel de rechtbanken van het gerechtelijk arrondissement Brussel, Nederlandstalige afdeling, zijn bevoegd. Consumenten kunnen tevens naar de rechtbank van hun woonplaats stappen zoals voorzien door dwingend recht.",
          "Indien een bepaling ongeldig of onafdwingbaar wordt verklaard, blijven de overige bepalingen volledig van kracht. We kunnen deze Voorwaarden van tijd tot tijd wijzigen; de versie op onze website geldt voor nieuwe inschrijvingen.",
        ],
      },
    ],
    contact: {
      title: "Vragen of klachten?",
      description:
        "Neem contact op met Ward Pellegrims voor bijkomende informatie of om je consumentenrechten uit te oefenen. We beantwoorden je bericht binnen twee werkdagen.",
      emailLabel: "E-mail",
      emailValue: "info@pellegrims.coach",
      addressLabel: "Maatschappelijke zetel",
      addressValue: "Luiaardweg 21, 1850 Grimbergen, België",
      vatLabel: "BTW-nummer",
      vatValue: "BE 0777.482.318",
      complaintNote:
        "Ben je niet tevreden met onze reactie, dan kan je terecht bij de Consumentenombudsdienst (www.consumentenombudsdienst.be) of een klacht indienen via het Europees ODR-platform (https://ec.europa.eu/odr).",
    },
  },

  // Privacybeleidpagina
  privacyPolicy: {
    meta: {
      title: "Privacyverklaring | Ward Pellegrims",
      description:
        "Ontdek hoe Ward Pellegrims persoonsgegevens verwerkt die via de website, het contactformulier en Stripe-betalingen worden verzameld, volledig in lijn met de GDPR.",
    },
    title: "Privacyverklaring",
    lastUpdated: "Laatst bijgewerkt: 28 december 2026",
    intro:
      "Wij respecteren uw privacy en verwerken persoonsgegevens in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG/GDPR) en de Belgische privacywetgeving. In deze privacyverklaring leggen we uit welke gegevens we verzamelen, waarom we dit doen, hoe we ze gebruiken en welke rechten u heeft.",
    controller: {
      title: "Verantwoordelijke voor de verwerking",
      paragraphs: [
        "Ward Pellegrims CV, Luiaardweg 21, 1850 Grimbergen, België (onderdeel van Ward Pellegrims, commanditaire vennootschap, BTW BE0777.482.318), is verantwoordelijk voor de verwerking van persoonsgegevens op deze website.",
        "Voor privacyvragen kan u ons bereiken via het contactformulier op deze website of per e-mail op privacy@pellegrims.coach.",
      ],
    },
    dataWeCollect: {
      title: "Welke persoonsgegevens we verzamelen",
      intro:
        "We verzamelen enkel de gegevens die nodig zijn om onze diensten te leveren en met u te communiceren.",
      items: [
        {
          title: "Inzendingen via het contactformulier",
          description:
            "Wanneer u ons een bericht stuurt verzamelen we uw naam, e-mailadres, onderwerp en de inhoud van uw bericht. Wanneer Google reCAPTCHA is ingeschakeld om misbruik te voorkomen, kan Google apparaat- en gebruiksgegevens verzamelen zoals beschreven in hun eigen privacyverklaring.",
        },
        {
          title: "Inschrijvingen en betalingen",
          description:
            "Wanneer u zich inschrijft voor een training of online betaalt, verwerkt Stripe Payments Europe, Limited uw betaalgegevens veilig in onze naam. Wij ontvangen bevestigingsgegevens zoals uw naam, e-mailadres, aangekochte product, betalingsstatus en facturatiegegevens. Wij bewaren nooit uw volledige betaalkaartgegevens.",
        },
        {
          title: "Technische gegevens",
          description:
            "Onze hostingprovider (Vercel) slaat automatisch beperkte loggegevens op wanneer u onze website bezoekt, waaronder IP-adres, browsertype en basisinformatie over uw toestel. Deze gegevens worden gebruikt om de veiligheid en betrouwbaarheid van de website te waarborgen.",
        },
        {
          title: "Garmin Connect-gegevens",
          description:
            "Wanneer u vrijwillig en uitdrukkelijk uw Garmin Connect-account koppelt via OAuth 2.0, verwerken we voor persoonlijke sportbegeleiding uitsluitend deze gegevens: activiteitsgegevens (duur, afstand, tempo, hartslag, vermogen, cadans, hoogteprofiel en rondes), herstelgegevens (totale slaapduur, slaapfasen, HRV en rusthartslag) en geplande trainingen die uw coach opstelt en naar uw Garmin-toestel verzendt.",
        },
        {
          title: "Cookies en website-analyse",
          description:
            "Onze website maakt gebruik van strikt noodzakelijke technische cookies om de basisfunctionaliteit te waarborgen. We gebruiken momenteel geen analytische of marketing cookies. Mocht dit in de toekomst wijzigen, dan wordt deze privacyverklaring hierop aangepast en wordt uw toestemming gevraagd waar nodig.",
        },
      ],
    },
    howWeUseData: {
      title: "Hoe we uw gegevens gebruiken",
      paragraphs: [
        "Uw vragen beantwoorden en informatie over coaching bezorgen.",
        "Inschrijvingen, bevestigingen en betalingen voor trainingen en coaching beheren.",
        "De veiligheid en beschikbaarheid van onze website waarborgen en misbruik voorkomen.",
        "Voldoen aan wettelijke verplichtingen, zoals boekhoudkundige en fiscale vereisten.",
        "Met uw voorafgaande toestemming: nieuwsbrieven en marketingcommunicatie verzenden over onze diensten, trainingen en evenementen.",
        "Met uw uitdrukkelijke toestemming: uw Garmin-activiteits- en herstelgegevens analyseren om uw trainingsbelasting verantwoord af te stemmen en geplande trainingen naar uw Garmin-toestel te verzenden.",
      ],
    },
    legalBases: {
      title: "Rechtsgronden voor verwerking",
      items: [
        "Noodzakelijk voor de uitvoering van een overeenkomst of om op uw verzoek stappen te ondernemen voordat een overeenkomst tot stand komt (voor vragen, boekingen en betalingen).",
        "Wettelijke verplichtingen onder de Belgische wetgeving (bijvoorbeeld het bewaren van facturen en boekhoudkundige stukken).",
        "Gerechtvaardigd belang om een veilige en betrouwbare website te exploiteren en onze diensten tegen misbruik te beschermen.",
        "Toestemming waar nodig, bijvoorbeeld wanneer u vrijwillig informatie doorgeeft via het contactformulier.",
        "Uw uitdrukkelijke toestemming voor het koppelen en verwerken van Garmin Connect-gegevens. U kan deze toestemming op elk moment intrekken door de koppeling te verbreken.",
      ],
    },
    thirdParties: {
      title: "Delen van persoonsgegevens",
      intro:
        "We delen persoonsgegevens enkel met vertrouwde derden wanneer dat nodig is voor de hierboven beschreven doeleinden.",
      items: [
        "EmailJS PTE. LTD. (Singapore) bezorgt de berichten van het contactformulier aan onze mailbox. EmailJS treedt op als verwerker en bewaart de inhoud van de inzendingen zodat we u kunnen antwoorden.",
        "Stripe Payments Europe, Limited (Ierland) verwerkt betalingen veilig en kan gegevens doorgeven aan Stripe, Inc. in de Verenigde Staten onder goedgekeurde waarborgen.",
        "Vercel Inc. (Verenigde Staten) host onze website en bewaart serverlogs in de EU en de VS voor veiligheids- en performancedoeleinden.",
        "Garmin Connect levert de Garmin-gegevens die u na het koppelen van uw account beschikbaar stelt. We gebruiken die gegevens alleen voor de hierboven beschreven sportbegeleiding.",
        "Garmin-gegevens worden nooit verkocht, verhuurd, gedeeld met adverteerders of gebruikt om externe AI-modellen te trainen, evalueren of verbeteren. Als we later optionele AI-ondersteuning aanbieden, gebeurt dat alleen na uw voorafgaande uitdrukkelijke toestemming; u kan die toestemming op elk moment intrekken.",
        "Professionele adviseurs of overheidsinstanties wanneer dit nodig is om aan wettelijke verplichtingen te voldoen, overeenkomsten af te dwingen of juridische claims te verdedigen.",
      ],
    },
    retention: {
      title: "Bewaartermijnen",
      paragraphs: [
        "Berichten die via het contactformulier binnenkomen bewaren we tot 24 maanden na het laatste contact, tenzij een langere bewaartermijn nodig is voor lopende ondersteuning of geschillen.",
        "Transactiegegevens (inclusief facturen en betalingsbevestigingen) bewaren we gedurende 7 volledige boekjaren om aan Belgische boekhoud- en fiscale verplichtingen te voldoen.",
        "Technische logbestanden van onze hostingprovider worden doorgaans tot 30 dagen bewaard, tenzij een langere termijn nodig is om veiligheidsincidenten te onderzoeken.",
      ],
    },
    security: {
      title: "Beveiliging",
      paragraphs: [
        "We nemen technische en organisatorische maatregelen om uw persoonsgegevens te beschermen, waaronder HTTPS-encryptie, toegangsbeheer op basis van rollen en contractuele afspraken met onze dienstverleners.",
        "Ondanks onze inspanningen kan geen enkel online systeem volledig veilig zijn. Verwittig ons onmiddellijk als u een vermoeden hebt van misbruik van uw gegevens.",
      ],
    },
    rights: {
      title: "Uw rechten",
      intro:
        "Onder de GDPR heeft u de volgende rechten. U kan ze op elk moment uitoefenen door contact met ons op te nemen via bovenstaande gegevens.",
      list: [
        "Inzage in de persoonsgegevens die we over u bewaren.",
        "Correctie van onjuiste of onvolledige gegevens.",
        "Verwijdering van uw gegevens wanneer er geen rechtsgrond voor verwerking meer bestaat.",
        "Beperking van de verwerking in specifieke omstandigheden.",
        "Overdracht van de gegevens die u aan ons hebt verstrekt (recht op gegevensoverdraagbaarheid).",
        "Bezwaar tegen verwerking op basis van ons gerechtvaardigd belang.",
        "Intrekking van toestemming wanneer de verwerking op uw toestemming is gebaseerd.",
        "U kan uw Garmin-accountkoppeling op elk moment verbreken via uw Garmin Connect-accountinstellingen of uw WPC-profiel. Voor inzage, correctie, export of volledige verwijdering van uw gegevens kan u mailen naar privacy@pellegrims.coach.",
        "Een klacht indienen bij de Gegevensbeschermingsautoriteit als u van mening bent dat we uw persoonsgegevens niet correct verwerken.",
      ],
    },
    internationalTransfers: {
      title: "Internationale doorgiften",
      paragraphs: [
        "Sommige van onze dienstverleners zijn gevestigd buiten de Europese Economische Ruimte. Wanneer persoonsgegevens internationaal worden doorgegeven vertrouwen we op passende waarborgen, zoals het EU-VS Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie, om uw gegevens te beschermen.",
      ],
    },
    complaints: {
      title: "Vragen of klachten",
      paragraphs: [
        "Heeft u vragen of zorgen over de verwerking van uw persoonsgegevens? Contacteer ons dan eerst zodat we het probleem kunnen oplossen.",
        "U heeft ook het recht om een klacht in te dienen bij de Gegevensbeschermingsautoriteit (Autorité de protection des données / Gegevensbeschermingsautoriteit), Drukpersstraat 35, 1000 Brussel, www.gegevensbeschermingsautoriteit.be.",
      ],
    },
    updates: {
      title: "Wijzigingen",
      paragraphs: [
        "We kunnen deze privacyverklaring af en toe aanpassen om wijzigingen in onze verwerkingsactiviteiten of wettelijke vereisten te weerspiegelen. Het bijgewerkte document wordt op deze pagina gepubliceerd met een nieuwe revisiedatum.",
      ],
    },
  },

  // Contact section
  contact: {
    executiveSubject: "Kennismaking Executive Performance Coaching",
    title: "Contacteer mij",
    intro: "Contacteer me vrijblijvend en kijk wat ik voor jou kan betekenen",
    letsConnect: "Laten we verbinden",
    email: "E-mail",
    emailMessage: "Stuur me een bericht",
    professionalCoach: "Professionele coach",
    expertTitle: "Zwem- en triatlonexpert",
    responseTime: "Reactietijd",
    personalized: "Gepersonaliseerd",
    form: {
      name: "Naam",
      email: "E-mail",
      subject: "Onderwerp",
      message: "Bericht",
      send: "Verstuur bericht",
      sending: "Versturen…",
    },
    success: "Bedankt voor uw bericht!",
    successMsg: "Ik neem zo spoedig mogelijk contact met u op.",
    sendAnother: "Verstuur nog een bericht",
    error:
      "Het is niet gelukt om uw bericht te versturen, gelieve opnieuw te proberen.",
  },

  executiveCoaching: {
    introCta: "Vraag een vrijblijvend kennismakingsgesprek aan",
    meta: {
      title:
        "Executive Performance Coaching voor Ondernemers | pellegrims.coach",
      description:
        "Topsportprincipes voor duurzaam ondernemerschap. Verhoog je energie, focus en stressbestendigheid met wetenschappelijk onderbouwde coaching.",
    },
    hero: {
      label: "Executive Performance & Energiemanagement",
      title:
        "Topsportprincipes voor ondernemers die duurzaam willen presteren.",
      description:
        "Verhoog je energie, mentale scherpte en stressbestendigheid—zonder dat het je extra uren kost. Wetenschappelijk onderbouwde 1-op-1 begeleiding op maat van een drukke agenda.",
    },
    recognition: {
      title:
        "Je bedrijf draait op volle toeren. Maar hoe lang houdt jouw batterij dit vol?",
      description:
        "Als ondernemer of zaakvoerder sta je elke dag onder druk. Je neemt tientallen beslissingen, lost problemen op en draagt de eindverantwoordelijkheid. Net als een topsporter moet je constant presteren—alleen heb je zelden een team dat jouw herstel en belastbaarheid bewaakt.",
      prompt: "Herken je dit?",
      items: [
        {
          title: "Moeite om los te komen",
          description:
            "Na een werkdag blijf je vaak in de werkmodus, waardoor je slaap oppervlakkig blijft.",
        },
        {
          title: "Energie-dips",
          description:
            "Je start scherp, maar verliest in de namiddag focus en daadkracht.",
        },
        {
          title: "Chronisch tijdgebrek",
          description:
            "Sport, voeding en herstel schuiven steeds naar onderaan de agenda.",
        },
        {
          title: "Roofbouw op lange termijn",
          description:
            "Je voelt dat je op wilskracht blijft doorgaan, met risico op overbelasting of uitval.",
        },
      ],
    },
    bridge: {
      title: "Wat een zaakvoerder kan leren van Olympische topsport",
      paragraphs: [
        "In de topsport weet men al jaren dat je niet harder moet werken om beter te presteren, maar slimmer moet omgaan met **belasting en herstel**.",
        "Jarenlang begeleidde ik topatleten richting Olympische prestaties. Vandaag vertaal ik diezelfde wetenschappelijke principes naar ambitieuze ondernemers en executives. Geen vage motivatiepraatjes, maar een gestructureerde aanpak gebaseerd op sport- en revalidatiewetenschappen.",
        "Het doel is niet om van jou een marathonloper te maken. Het doel is dat jij **scherper beslist, stress beter opvangt en jarenlang op topniveau blijft ondernemen—zonder op te branden.**",
      ],
    },
    pillars: {
      title: "Waar we samen aan werken",
      items: [
        {
          title: "Energiemanagement & Burn-outpreventie",
          description:
            "We brengen de balans tussen jouw mentale/fysieke belasting en je herstelcapaciteit in kaart. Je leert signalen van overbelasting tijdig herkennen en bouwt herstelmomenten in die wél passen in een volle werkweek.",
        },
        {
          title: "Fysieke Basis als Brandstof",
          description:
            "Beweging en voeding afgestemd op jouw agenda—niet andersom. Efficiënte routines die zorgen voor een stabielere bloedsuikerspiegel, betere slaap en meer energie tussen meetings door.",
        },
        {
          title: "Mentale Veerkracht & Focus",
          description:
            "Hoe gaan topsporters om met druk, tegenslag en piekmomenten? We vertalen concrete routines en focusstrategieën naar jouw dagelijkse praktijk als bedrijfsleider.",
        },
        {
          title: "Datagedreven Opvolging & Accountability",
          description:
            "Geen giswerk. We meten wat werkt (zoals slaap, herstel en energiepeil) en sturen bij tijdens vaste 1-op-1 check-ins. Jij krijgt een stok achter de deur die meedenkt op jouw niveau.",
        },
      ],
    },
    process: {
      title: "Zo ziet een begeleidingstraject eruit",
      items: [
        {
          title: "Performance Audit & Kennismaking",
          description:
            "We analyseren je huidige werkritme, energieniveau, slaap, stressbelasting en fysieke basis.",
        },
        {
          title: "Jouw Persoonlijk Performance Plan",
          description:
            "Geen standaard schema, maar haalbare aanpassingen die naadloos aansluiten op jouw agenda, reizen en verantwoordelijkheden.",
        },
        {
          title: "Continue Begeleiding & Bijsturing",
          description:
            "Wekelijkse of tweewekelijkse 1-op-1 coaching (online of fysiek in regio Grimbergen) met tussentijdse feedback en directe bijsturing wanneer je werkdruk piekt.",
        },
      ],
    },
    profile: {
      title: "Over Ward Pellegrims",
      paragraphs: [
        "Met academische diploma's in de **Sportwetenschappen** en **Revalidatiewetenschappen** en jarenlange ervaring binnen de Belgische Olympische topsport, combineer ik wetenschappelijke kennis met praktijkgerichte coaching.",
        "Waar ik vroeger atleten hielp om op het hoogste niveau te pieken zonder blessures of overtraining, help ik vandaag ondernemers om hun belangrijkste bedrijfskapitaal te beschermen: **zichzelf**.",
      ],
    },
    closing: {
      title: "Klaar om te investeren in je belangrijkste bedrijfskapitaal?",
      description:
        "Vraag een vrijblijvend kennismakingsgesprek van 20 minuten aan. We bekijken samen waar vandaag de grootste energielekken zitten en of dit traject bij jou past.",
    },
  },
} as const;
