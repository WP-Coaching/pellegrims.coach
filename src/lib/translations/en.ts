import { ATHLETE_COUNTS } from "@/lib/constants";

export const en = {
  swimAnalysis: {
    meta: {
      title: "Video Swim Analysis | Ward Pellegrims Coaching",
      description:
        "Get 1-on-1 freestyle stroke feedback from Triathlon & Swim Coach Ward Pellegrims. Upload 2-3 short clips and receive a personalized visual stroke report (annotated PDF) within 3 business days.",
    },
    label: "Personal coaching, wherever you swim",
    title: "Swim Faster with Less Effort — Personal Video Swim Analysis",
    description:
      "Get expert 1-on-1 stroke feedback from Coach Ward Pellegrims without booking pool time. Film 2–3 short smartphone clips and receive a personalized visual stroke report within 3 business days.",
    cta: "Book Your Swim Analysis — $89",
    unavailable: "Booking is currently unavailable. Please contact",
    promo:
      "Following one of our TrainingPeaks Swim Plans? Use promo code TPPLAN at checkout for $20 off.",
    imageAlt: "Underwater side view of a swimmer doing freestyle",
    benefitsTitle: "What You Get",
    benefits: [
      {
        title: "Visual Stroke Report (Annotated PDF)",
        description:
          "Frame-by-frame annotated screenshots analyzing your body position, hand entry, high-elbow catch, kick timing, and breathing mechanics.",
      },
      {
        title: "Your Top 3 Priorities",
        description:
          "Clear, actionable fixes—no information overload, just the 3 changes that will help improve your 100m pace.",
      },
      {
        title: "Custom Drill Prescription",
        description:
          "Exact drills matched to your stroke and integrated with our 12-week & 18-week 70.3 TrainingPeaks swim plans.",
      },
    ],
    stepsTitle: "How It Works",
    steps: {
      book: {
        title: "Book & Pay",
        description: "Complete checkout via Stripe in 30 seconds.",
      },
      film: {
        title: "Film 2–3 Short Clips",
        description:
          "Use any smartphone from the pool deck (15–25 seconds per angle: front view and side view) and send them to",
      },
      report: {
        title: "Receive Your Report",
        description:
          "Within 3 business days after we receive your clips, you receive your personalized annotated PDF stroke report and poolside drill checklist.",
      },
    },
    guidelinesTitle: "Filming Guidelines",
    guidelinesDescription:
      "Film 2–3 clips of 15–25 seconds each. 60fps is preferred.",
    guidelines: [
      {
        title: "Front View",
        description:
          "Swim 15–20m directly toward the camera to show hand entry, crossover, and head and breathing alignment.",
      },
      {
        title: "Side View",
        description:
          "Film from the pool deck walking alongside you, or use an underwater action camera, at a steady pace to show body position, catch, and kick.",
      },
      {
        title: "Pace",
        description:
          "Swim at your normal 70.3 / aerobic pace, not an all-out sprint.",
      },
    ],
    delivery: {
      title: "Delivery",
      description:
        "Send your clips via Google Drive, iCloud link, or WeTransfer with your full name to",
    },
    closingTitle: "Ready to improve your stroke?",
    closingDescription:
      "Get personal feedback and a clear plan for your next swim.",
  },

  // Meta data
  meta: {
    title: "Ward Pellegrims Coaching",
    description:
      "Elite level coaching in swimming and triathlon. Swimming & Triathlon Coach providing online training programs, technique analysis, and coaching services.",
    keywords:
      "swimming coach, triathlon coach, swimming training, triathlon training, Belgium, Ward Pellegrims",
  },

  // Navigation
  nav: {
    about: "About",
    coaching: "Individual",
    projects: "Projects",
    contact: "Contact",
    groupTraining: "Groups",
    swimAnalysis: "Swim Analysis",
    executiveCoaching: "Executive Coaching",
  },

  groups: {
    title: "Group Training",
    description:
      "Improve your technique and fitness in a motivating group environment.",
    viewDetails: "View Details",
    winterFriday: {
      title: "Friday Winter Training",
      subtitle: "2025 - 2026",
      description:
        "Group training for beginners and advanced swimmers on Friday afternoons.",
    },
    winterTuesday: {
      title: "Tuesday Winter Training",
      subtitle: "2026",
      description:
        "New! Advanced group training on Tuesday afternoons starting January 2026.",
    },
  },
  groupTrainingDetail: {
    groupsTitle: "Focus",
    practicalTitle: "Practical Information",
    levelLabel: "Level:",
    coachLabel: "Coach:",
    locationLabel: "Location:",
    dayLabel: "Day:",
    priceLabel: "Price:",
    gearLabel: "Required gear:",
    invoiceLabel: "Invoicing:",
    invoiceValue: "Invoice available on request",
    datesTitle: "Training Dates",
    datesFooterTemplate: "All sessions take place on {day} at the",
    enrollTitle: "Enroll",
    enrollSubtitleTemplate: "Location: {location} • {day} • {price}",
    enrollmentSignupTitle: "Confirm & pay instantly",
    enrollmentSignupIntro:
      "Secure your spot right away with the registration button.",
    enrollmentOptionCta: "Register",
    enrollmentClosedLabel: "Registration Closed",
    enrollmentContactFallbackLabel: "Contact For Registration",
    questionsText:
      "Questions about your registration, invoicing or something else?",
    contactLinkText: "Contact us via the contact form",
    seasons: {
      spring: "Spring",
      summer: "Summer",
      autumn: "Autumn",
      winter: "Winter",
    },
    levels: {
      beginner: "Beginner",
      advanced: "Advanced",
    },
  },

  // Profile
  profile: "Swimming & Triathlon Coach",

  // About section
  about: {
    title: "Ward Pellegrims",
    subtitle: "Improve your swimming, cycling and running performance",
    intro1:
      "Do you want to create your own journey of success and do you want to profit from 12 years of coaching experience in Olympic swimming?",
    intro2:
      "Do you need a structured training plan and/or individual coaching based on the scientific knowledge I gathered during a Master in Sport Sciences and a Master in Rehabilitation Sciences?",
    intro3:
      "Do you want to explore your own limits and fulfill your ambitious physical goals?",
    intro4:
      "The silver medal at the Olympic Games in Rio 2016 was the highlight of my coaching career, but I want to help you reach your own highlights!",
    bannerAlt: "Swimming banner",
    exploreCoaching: "Explore My Coaching",
    getInTouch: "Get In Touch",
    myStory: "My Story",
    yearsExperience: "Years Experience",
    clientsCoached: "Clients Coached",
    swimPromo: {
      text: "Extra group swim training on Tuesday",
      button: "Learn more",
      ariaLabel: "Learn more about Tuesday group swim training",
    },
  },

  // Coaching section
  coaching: {
    title: "Individual Coaching",
    intro:
      "I can help you with the following aspects in order to make you a better athlete",
    services: {
      swim: "Swimming",
      bike: "Cycling",
      run: "Running",
      triathlon: "Triathlon",
      executive: "Coaching for executives",
    },
    serviceDescriptions: {
      swim: "Technique training and individual training plans",
      bike: "Individual training plans",
      run: "Individual training plans",
      triathlon: "Individual training plans",
      executive: "Lifestyle & mental coaching",
    },
    learnMore: "Learn More",
    highlights: {
      swim: "Swimming",
      bike: "Cycling",
      run: "Running",
      triathlon: "Triathlon",
      executive: "Executive",
    },
  },

  cta: {
    title: "Ready to Maximize Your Performance?",
    subtitle: `Join more than ${ATHLETE_COUNTS.CLIENTS} athletes who have achieved their goals with personalized coaching programs.`,
    button: "Start Your Journey",
  },

  // Projects section
  projects: {
    // Section headers
    featuredWork: "Featured Work",
    // Action buttons
    viewProject: "View Project",
    learnMore: "Learn More",
    view: "View",
    // Categories
    categories: {
      swimming: "Swimming",
      cycling: "Cycling",
      triathlon: "Triathlon",
    },
  },

  // Homepage partner section
  partners: {
    title: "Our Partners",
    description: "Trusted brands that support the journey of every athlete.",
    visitLabel: "Visit partner",
  },

  // Footer section
  footer: {
    copyright: "© Ward Pellegrims. All rights reserved.",
    companyName: "Ward Pellegrims",
    address: "Luiaardweg 21, 1850 Grimbergen",
    vatNumber: "VAT: BE0777482318",
    legalForm: "Limited Partnership",
    navigationTitle: "Navigation",
    followUs: "Follow Us",
    legal: "General Terms & Conditions",
    privacy: "Privacy Policy",
  },

  // General terms page
  generalTerms: {
    meta: {
      title: "General Terms & Conditions | Ward Pellegrims",
      description:
        "Legal terms for Ward Pellegrims detailing the conditions for sports coaching services offered in Belgium.",
    },
    title: "General Terms & Conditions",
    lastUpdated: "Last updated: 7 October 2025",
    intro:
      'These general terms and conditions (the "Terms") govern every offer, booking and agreement for sports coaching, swimming and triathlon services provided by Ward Pellegrims. By purchasing or enrolling in our services online, by email or in person, you confirm that you have read and accepted these Terms.',
    sections: [
      {
        id: "scope",
        title: "1. Scope and Parties",
        paragraphs: [
          "The Terms apply to all services offered by Ward Pellegrims, a limited partnership incorporated under Belgian law. Deviations are valid only if expressly agreed in writing.",
          'In these Terms, "we", "us" or "our" refers to Ward Pellegrims, and "you" refers to the natural person or legal entity purchasing or participating in our services.',
        ],
      },
      {
        id: "identification",
        title: "2. Company Identification",
        paragraphs: [
          "Ward Pellegrims, Luiaardweg 21, 1850 Grimbergen, Belgium.",
          "VAT number: BE 0777.482.318 (registered with the Crossroads Bank for Enterprises - CBE number 0777.482.318).",
          "Email: info@pellegrims.coach.",
        ],
      },
      {
        id: "services",
        title: "3. Services",
        paragraphs: [
          "We provide individual and group coaching, sports courses, workshops and related consultancy for swimming, triathlon and endurance sports. The scope, duration and deliverables of each service are described on our website, in promotional materials or in tailored proposals.",
          "We reserve the right to adjust the composition of a course or coaching trajectory when required for pedagogical, safety or organisational reasons. Any material change will be communicated before commencement.",
          "All services, subscriptions and coaching packages are strictly personal and non-transferable. They may not be sold, exchanged or transferred to third parties without our prior written consent.",
        ],
      },
      {
        id: "booking",
        title: "4. Bookings and Contract Formation",
        paragraphs: [
          "A booking is final once you complete the online enrolment, confirm by email or sign a bespoke agreement and we send a written confirmation. For distance contracts concluded via the website or email, the agreement is concluded when you receive our confirmation email.",
          "You are responsible for providing accurate participant data, including health information that could affect safe participation. We may refuse or cancel a booking if essential information is missing or incorrect.",
        ],
      },
      {
        id: "prices-payments",
        title: "5. Prices, Payments and Invoicing",
        paragraphs: [
          "All prices are expressed in euros and include Belgian VAT unless stated otherwise. Additional costs (for example pool access, travel or accommodation) are highlighted in the offer.",
          "Unless specified differently, invoices are payable within eight days of the invoice date. Late payments automatically incur legal interest and an administrative fee of €15 per reminder. We may suspend participation until full payment is received.",
        ],
      },
      {
        id: "withdrawal",
        title: "6. Right of Withdrawal and Cancellations",
        paragraphs: [
          "Consumers purchasing at a distance have a statutory right to withdraw from the contract within 14 calendar days of confirmation without giving reasons. To exercise this right, inform us by email before the 14-day period expires.",
          "The right of withdrawal ends once the service has been fully performed, or when the course starts with your prior express consent and acknowledgement that you lose your withdrawal right after the service begins.",
          "For cancellations outside the statutory withdrawal period, the following applies unless agreed otherwise: cancellations more than 14 days before the start date are free of charge; cancellations between 14 and 7 days before the start date incur a fee of 50% of the total price; cancellations within seven days or after the start date are non-refundable.",
          "If we cancel or postpone an activity due to circumstances within our control, you may choose between an alternative date or a full refund of the amount paid. If we must cancel due to force majeure (such as extreme weather conditions, pandemic, fire or other unforeseen events beyond our reasonable control), we will offer an alternative date where possible. If no alternative can be provided, you will receive a refund or credit for a future service. We are not liable for additional costs you may incur (such as travel, accommodation or other preparatory expenses) unless the cancellation was caused by our intentional or grossly negligent conduct.",
        ],
      },
      {
        id: "participant-obligations",
        title: "7. Participant Obligations, Health and Safety",
        paragraphs: [
          "By enrolling in our services, you declare that you are in good health and physically and mentally capable of safely participating in sports activities. If you have any doubts about your suitability to participate, you must first consult a physician.",
          "You are required to inform us fully and truthfully before the start of the activity about all relevant medical conditions, injuries, allergies, medication use or other health issues that may affect your safe participation. Withholding essential information may result in exclusion from participation without refund.",
          "During the activity you must immediately report any pain, discomfort, dizziness or other symptoms you experience. You remain responsible at all times for correctly assessing your own physical condition and limitations.",
          "You must follow all safety instructions issued by our coaches or venue staff. We may exclude participants who behave dangerously or disruptively without refund. Participation in all activities is at your own risk.",
        ],
      },
      {
        id: "liability",
        title: "8. Nature of Service, Liability and Insurance",
        paragraphs: [
          "Our coaching and training services constitute a best-effort obligation, not a results obligation. This means that we endeavour to deliver high-quality guidance, advice and training according to the best professional standards, but we do not guarantee the achievement of specific sporting results, performance improvements or other outcomes. Athletic progress depends on many factors beyond our control, including your commitment, discipline, aptitude and physical condition.",
          "We are liable only for direct damages resulting from our intentional or grossly negligent conduct. Our liability is limited to the amount of the service contracted. We are not liable for indirect damages such as consequential loss, lost profits, loss of opportunity or non-material damages.",
          "Participation in sports activities inherently carries risks of injuries or other physical complaints. You remain responsible at all times for assessing your physical condition and must maintain adequate personal sports and/or health insurance coverage. We hold professional liability insurance in accordance with Belgian law.",
        ],
      },
      {
        id: "intellectual-property",
        title: "9. Intellectual Property",
        paragraphs: [
          "Training plans, course materials, videos and other content that we provide remain our intellectual property. You receive a non-transferable licence for personal use. Sharing, reproducing or commercialising our materials without written consent is prohibited.",
        ],
      },
      {
        id: "privacy",
        title: "10. Personal Data",
        paragraphs: [
          "We process personal data in line with the EU General Data Protection Regulation (GDPR) and our Privacy Notice. Data provided for bookings or coaching is used only for client management, service delivery and statutory obligations.",
          "You may request access, correction or deletion of your data via info@pellegrims.coach. Complaints can be lodged with the Belgian Data Protection Authority (www.gegevensbeschermingsautoriteit.be).",
        ],
      },
      {
        id: "image-rights",
        title: "11. Image Rights and Use of Photos and Videos",
        paragraphs: [
          "During training sessions, camps and other activities we may take photographs and video recordings for documentation, marketing and promotional purposes. By participating in our services, you consent to the creation of such images in which you are visible.",
          "We may use these images on our website, social media (such as Instagram, Facebook and LinkedIn), in newsletters, brochures and other promotional materials. The images remain our property and may be used as long as they are relevant to our communications.",
          "You have the right at any time to withdraw this consent or object to the use of specific images in which you are identifiable. To do so, please contact us at info@pellegrims.coach. We will remove the relevant images within a reasonable time frame, to the extent technically possible. However, we cannot fully remove materials that have already been published or distributed through all channels.",
          "We respect your privacy and will never use images in a way that could discredit you or disproportionately infringe your privacy.",
        ],
      },
      {
        id: "confidentiality",
        title: "12. Confidentiality",
        paragraphs: [
          "Both parties undertake to keep confidential all confidential information received during the cooperation. Confidential information includes personal training data, health information, performance metrics, test results, personal goals and other non-public information.",
          "We will not share your training data and personal information with third parties, except when strictly necessary for the provision of our services (for example with a specialist trainer or physiotherapist), when you have given explicit consent, or when we are legally required to do so.",
          "You also undertake not to share or commercially exploit our business information, training methodologies and other confidential matters that you become aware of during the cooperation without consent.",
          "This confidentiality obligation remains in effect after termination of the agreement.",
        ],
      },
      {
        id: "complaints",
        title: "13. Complaints and Dispute Resolution",
        paragraphs: [
          "Please report complaints within seven calendar days after the relevant service or discovery of an issue. We will confirm receipt within five working days and aim to provide a substantive response within 15 working days.",
          "If we cannot reach an amicable solution, you may contact the Belgian Consumer Ombudsman Service (www.consumerombudsman.be) or use the European Online Dispute Resolution platform (ec.europa.eu/odr).",
        ],
      },
      {
        id: "law",
        title: "14. Governing Law and Jurisdiction",
        paragraphs: [
          "These Terms are governed by Belgian law. The courts of the judicial district of Brussels, Dutch-speaking section, have jurisdiction. Consumers may also bring proceedings before the court of their domicile as provided by mandatory law.",
          "If any provision of these Terms is held invalid or unenforceable, the remaining provisions remain in full force. We may update these Terms from time to time; the version published on our website applies to new bookings.",
        ],
      },
    ],
    contact: {
      title: "Questions or complaints?",
      description:
        "Contact Ward Pellegrims for additional information or to exercise your consumer rights. We aim to respond within two working days.",
      emailLabel: "Email",
      emailValue: "info@pellegrims.coach",
      addressLabel: "Registered office",
      addressValue: "Luiaardweg 21, 1850 Grimbergen, Belgium",
      vatLabel: "VAT number",
      vatValue: "BE 0777.482.318",
      complaintNote:
        "If you are not satisfied with our response, you can contact the Belgian Consumer Ombudsman Service (www.consumerombudsman.be) or submit a complaint via the European ODR platform (https://ec.europa.eu/odr).",
    },
  },

  // Privacy policy page
  privacyPolicy: {
    meta: {
      title: "Privacy Policy | Ward Pellegrims",
      description:
        "Learn how Ward Pellegrims processes personal data collected through the website, contact form, and Stripe payments in accordance with GDPR.",
    },
    title: "Privacy Policy",
    lastUpdated: "Last updated: 28 December 2026",
    intro:
      "We respect your privacy and process personal data in line with the General Data Protection Regulation (GDPR) and Belgian data protection laws. This privacy policy explains which personal data we collect, why we collect it, how we use it and the rights you have.",
    controller: {
      title: "Data Controller",
      paragraphs: [
        "Ward Pellegrims CV, Luiaardweg 21, 1850 Grimbergen, Belgium (part of Ward Pellegrims, limited partnership, VAT BE0777.482.318), is responsible for the processing of personal data on this website.",
        "You can contact us about privacy matters via the contact form on this website or by emailing privacy@pellegrims.coach.",
      ],
    },
    dataWeCollect: {
      title: "Personal Data We Collect",
      intro:
        "We only collect data that is necessary for delivering our services and communicating with you.",
      items: [
        {
          title: "Contact form submissions",
          description:
            "When you send us a message we collect your name, email address, subject and the content of your message. If Google reCAPTCHA is enabled to prevent abuse, Google may collect device and usage data as set out in its own privacy notice.",
        },
        {
          title: "Course registrations and payments",
          description:
            "If you book a training session or pay online, Stripe Payments Europe, Limited processes your payment details securely on our behalf. We receive confirmation data such as your name, email address, purchased product, payment status and invoice details. We never store your full payment card information.",
        },
        {
          title: "Technical data",
          description:
            "Our hosting provider (Vercel) automatically stores limited log data when you visit our website, including IP address, browser type and basic device information. This data is used to ensure the security and reliability of the website.",
        },
        {
          title: "Garmin Connect data",
          description:
            "When you voluntarily and explicitly connect your Garmin Connect account through OAuth 2.0, we process only the following data for personal sports coaching: activity data (duration, distance, pace, heart rate, power, cadence, elevation profile and laps), recovery data (total sleep, sleep stages, HRV and resting heart rate), and structured training sessions prepared by your coach and sent to your Garmin device.",
        },
        {
          title: "Cookies and website analytics",
          description:
            "Our website uses strictly necessary technical cookies to ensure basic functionality. We do not currently use analytics or marketing cookies. Should this change in the future, this privacy policy will be updated and your consent will be requested where required.",
        },
      ],
    },
    howWeUseData: {
      title: "How We Use Your Data",
      paragraphs: [
        "Responding to enquiries and providing coaching information.",
        "Managing registrations, confirmations and payments for courses and coaching services.",
        "Maintaining the security and availability of our website and preventing fraud or abuse.",
        "Complying with legal obligations, such as accounting and tax requirements.",
        "With your prior consent: sending newsletters and marketing communications about our services, training sessions and events.",
        "With your explicit consent: analysing your Garmin activity and recovery data to adjust your training load responsibly and sending planned training sessions to your Garmin device.",
      ],
    },
    legalBases: {
      title: "Legal Bases for Processing",
      items: [
        "Performance of a contract or taking steps at your request before entering into a contract (for enquiries, bookings and payments).",
        "Legal obligations under Belgian law (for example retention of invoices and accounting records).",
        "Legitimate interest in running a secure and reliable website and protecting our services against misuse.",
        "Consent when required, such as when you voluntarily provide information via the contact form.",
        "Your explicit consent to connect and process Garmin Connect data. You can withdraw this consent at any time by disconnecting the account.",
      ],
    },
    thirdParties: {
      title: "Sharing Your Data",
      intro:
        "We only share personal data with trusted third parties when necessary for the purposes described above.",
      items: [
        "EmailJS PTE. LTD. (Singapore) delivers contact form messages to our email inbox. EmailJS acts as our processor and stores the content of the submissions so that we can respond to you.",
        "Stripe Payments Europe, Limited (Ireland) processes payments securely and may transfer data to Stripe, Inc. in the United States under approved safeguards.",
        "Vercel Inc. (United States) hosts our website and stores server logs in the EU and US for security and performance purposes.",
        "Garmin Connect provides the Garmin data you make available after connecting your account. We use that data only for the coaching purposes described above.",
        "Garmin data is never sold, rented, shared with advertisers, or used to train, evaluate or improve external AI models. If optional AI assistance is offered in the future, it will only be used with your explicit prior consent, which you can withdraw at any time.",
        "Professional advisers or authorities when this is required to comply with legal obligations, enforce agreements or defend legal claims.",
      ],
    },
    retention: {
      title: "Data Retention",
      paragraphs: [
        "Contact form messages are kept for up to 24 months after the last interaction, unless a longer retention period is required for ongoing support or disputes.",
        "Transactional data (including invoices and payment confirmations) is retained for 7 full financial years to meet Belgian accounting and tax obligations.",
        "Technical logs maintained by our hosting provider are typically retained for 30 days, unless a longer period is needed to investigate security incidents.",
      ],
    },
    security: {
      title: "Data Security",
      paragraphs: [
        "We implement technical and organisational measures to protect your personal data, including HTTPS encryption, role-based access controls and contractual safeguards with our service providers.",
        "Despite our efforts, no online system can be completely secure. We encourage you to notify us immediately if you suspect any misuse of your data.",
      ],
    },
    rights: {
      title: "Your Rights",
      intro:
        "You have the following rights under GDPR. You can exercise them at any time by contacting us using the details above.",
      list: [
        "Access to the personal data we hold about you.",
        "Rectification of inaccurate or incomplete data.",
        "Erasure of your data when there is no longer a legal basis for processing.",
        "Restriction of processing in specific circumstances.",
        "Data portability for information you have provided to us (right to data portability).",
        "Object to processing based on legitimate interests.",
        "Withdraw consent where processing relies on your consent.",
        "You can disconnect your Garmin account at any time through your Garmin Connect account settings or your WPC profile. To access, correct, export or fully delete your data, email privacy@pellegrims.coach.",
        "Lodge a complaint with the Data Protection Authority if you believe we are not processing your personal data correctly.",
      ],
    },
    internationalTransfers: {
      title: "International Transfers",
      paragraphs: [
        "Some of our service providers operate outside the European Economic Area. When personal data is transferred internationally we rely on appropriate safeguards, such as the EU-US Data Privacy Framework or European Commission Standard Contractual Clauses, to protect your data.",
      ],
    },
    complaints: {
      title: "Questions or Complaints",
      paragraphs: [
        "If you have concerns about how we process your personal data, please contact us first so we can address the issue.",
        "You also have the right to lodge a complaint with the Belgian Data Protection Authority (Autorité de protection des données / Gegevensbeschermingsautoriteit), Drukpersstraat 35, 1000 Brussels, www.gegevensbeschermingsautoriteit.be.",
      ],
    },
    updates: {
      title: "Changes to This Policy",
      paragraphs: [
        "We may update this privacy policy from time to time to reflect changes in our processing activities or legal requirements. The updated version will be published on this page with a new revision date.",
      ],
    },
  },

  // Contact section
  contact: {
    title: "Contact Me",
    executiveSubject: "Executive Performance Coaching introductory call",
    intro: "Feel free to contact me and see what I can do for you",
    letsConnect: "Let's Connect",
    email: "Email",
    emailMessage: "Send me a message",
    professionalCoach: "Professional Coach",
    expertTitle: "Swimming & Triathlon Expert",
    responseTime: "Response Time",
    personalized: "Personalized",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send Message",
      sending: "Sending…",
    },
    success: "Thank you for your message!",
    successMsg: "I'll get back to you as soon as possible.",
    sendAnother: "Send another message",
    error:
      "An error occurred while trying to send your message, please try again.",
  },

  executiveCoaching: {
    introCta: "Request a free introductory call",
    meta: {
      title:
        "Executive Performance Coaching for Entrepreneurs | pellegrims.coach",
      description:
        "Apply elite sport principles to sustainable business performance. Build energy, focus and resilience with science-based coaching.",
    },
    hero: {
      label: "Executive Performance & Energy Management",
      title:
        "Elite sport principles for entrepreneurs who want to perform sustainably.",
      description:
        "Build energy, mental sharpness and resilience without adding hours to your week. Get science-based one-to-one coaching shaped around your schedule.",
    },
    recognition: {
      title:
        "Your business is running at full speed. How long can you keep up?",
      description:
        "As a founder or business owner, you work under pressure every day. You make dozens of decisions, solve problems and carry ultimate responsibility. Like an elite athlete, you have to perform consistently. You rarely have a team monitoring your workload and recovery.",
      prompt: "Does this sound familiar?",
      items: [
        {
          title: "Finding it hard to switch off",
          description:
            "Work stays on your mind after the day ends, which can affect your sleep.",
        },
        {
          title: "Afternoon energy dips",
          description:
            "You start the day sharp and lose focus and decisiveness as the afternoon progresses.",
        },
        {
          title: "A schedule with no breathing room",
          description:
            "Exercise, nutrition and recovery keep slipping down the list.",
        },
        {
          title: "Relying on willpower",
          description:
            "You keep pushing through and can feel the risk of overload or burnout growing.",
        },
      ],
    },
    bridge: {
      title: "What business leaders can learn from Olympic sport",
      paragraphs: [
        "Elite athletes have long known that better performance depends on how you manage **workload and recovery**.",
        "I spent years coaching high-performance athletes towards Olympic competition. I now apply the same principles to the work of entrepreneurs and executives through a structured approach grounded in sports and rehabilitation sciences.",
        "The aim is to **make sharper decisions, handle stress better and lead your business at a high level for years to come.**",
      ],
    },
    pillars: {
      title: "What we work on together",
      items: [
        {
          title: "Energy Management & Burnout Prevention",
          description:
            "We map your mental and physical workload against your capacity to recover. You learn to identify early signs of overload and build recovery into a busy working week.",
        },
        {
          title: "Physical Foundations for Steadier Energy",
          description:
            "We fit movement and nutrition around your schedule. Practical routines support steadier blood sugar, better sleep and more energy between meetings.",
        },
        {
          title: "Mental Resilience & Focus",
          description:
            "We take the routines elite athletes use for pressure, setbacks and critical moments and adapt them to your work as a business leader.",
        },
        {
          title: "Data-Informed Coaching & Accountability",
          description:
            "We track what works for your sleep, recovery and energy, then adjust during regular one-to-one check-ins that keep you accountable and reflect the demands of your role.",
        },
      ],
    },
    process: {
      title: "How the coaching programme works",
      items: [
        {
          title: "Introductory Call & Performance Audit",
          description:
            "We look at your working rhythm, energy, sleep, stress and physical baseline.",
        },
        {
          title: "Your Personal Performance Plan",
          description:
            "We identify practical changes that fit your schedule, travel and responsibilities.",
        },
        {
          title: "Ongoing Coaching & Adjustments",
          description:
            "We meet one-to-one every week or two, online or near Grimbergen. Between sessions you get feedback and support to adjust when your workload peaks.",
        },
      ],
    },
    profile: {
      title: "About Ward Pellegrims",
      paragraphs: [
        "With degrees in **sports science** and **rehabilitation sciences** and years of experience in Belgian Olympic sport, I combine scientific knowledge with practical coaching.",
        "I used to help athletes peak at the highest level while managing injury and overtraining risk. Today I help entrepreneurs protect their most important business asset: **themselves**.",
      ],
    },
    closing: {
      title: "Ready to invest in your most important business asset?",
      description:
        "Request a free, 20-minute introductory call. We’ll look at what is draining your energy and whether the programme is a good fit.",
    },
  },
} as const;
