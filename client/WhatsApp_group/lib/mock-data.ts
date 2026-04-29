/** Demo group + UI message shape for the chat screen (not the API `Message` in `lib/types.ts`). */

export interface Member {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  joinedDate: string
  lastActive: string
}

export type MessageModerationStatus = "checking" | "approved" | "flagged" | "blocked"

export interface Message {
  id: string
  senderId: string
  senderName: string
  text: string
  translations?: Record<string, string>
  timestamp: string
  sequenceNumber?: number  // מספר סידורי בקבוצה: 1, 2, 3...
  isOwn: boolean
  moderationStatus?: MessageModerationStatus
  moderationNote?: string
}

export interface Facilitator {
  name: string
  email: string
  avatar: string
  isOnline: boolean
}

export interface GroupInfo {
  name: string
  description: string
  facilitator: Facilitator
  members: Member[]
}

export const mockGroup: GroupInfo = {
  name: "Mindful Connections",
  description: "A safe space for sharing experiences and supporting each other through anxiety and stress.",
  facilitator: {
    name: "Dr. Sarah Cohen",
    email: "sarah.cohen@mentalica.com",
    avatar: "/placeholder.svg?height=40&width=40",
    isOnline: true,
  },
  members: [
    {
      id: "1",
      name: "Alex M.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-11-15",
      lastActive: "2026-02-23T14:30:00",
    },
    {
      id: "2",
      name: "Jordan K.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-12-01",
      lastActive: "2026-02-23T14:25:00",
    },
    {
      id: "3",
      name: "Riley T.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-01-10",
      lastActive: "2026-02-22T20:15:00",
    },
    {
      id: "4",
      name: "Morgan L.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-10-20",
      lastActive: "2026-02-23T13:45:00",
    },
    {
      id: "5",
      name: "Sam W.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-01-25",
      lastActive: "2026-02-21T18:00:00",
    },
    {
      id: "6",
      name: "Casey N.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-11-30",
      lastActive: "2026-02-23T14:10:00",
    },
    {
      id: "7",
      name: "Dana R.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-02-05",
      lastActive: "2026-02-20T09:30:00",
    },
    {
      id: "8",
      name: "Taylor P.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-12-15",
      lastActive: "2026-02-23T14:28:00",
    },
  ],
}

export const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "2",
    senderName: "Jordan K.",
    text: "Good morning everyone. I had a really tough night but I wanted to check in with the group.",
    translations: {
      en: "Good morning everyone. I had a really tough night but I wanted to check in with the group.",
      he: "\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1 \u05DC\u05DB\u05D5\u05DC\u05DD. \u05D4\u05D9\u05D4 \u05DC\u05D9 \u05DC\u05D9\u05DC\u05D4 \u05DE\u05DE\u05E9 \u05E7\u05E9\u05D4 \u05D0\u05D1\u05DC \u05E8\u05E6\u05D9\u05EA\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05D9\u05DA \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4.",
      de: "Guten Morgen zusammen. Ich hatte eine wirklich schwere Nacht, aber ich wollte mich bei der Gruppe melden.",
      es: "Buenos d\u00EDas a todos. Tuve una noche muy dif\u00EDcil pero quer\u00EDa comunicarme con el grupo.",
      it: "Buongiorno a tutti. Ho passato una notte davvero difficile ma volevo fare un saluto al gruppo.",
      fr: "Bonjour \u00E0 tous. J'ai pass\u00E9 une nuit vraiment difficile mais je voulais prendre des nouvelles du groupe.",
      ar: "\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631 \u0644\u0644\u062C\u0645\u064A\u0639. \u0643\u0627\u0646\u062A \u0644\u064A\u0644\u0629 \u0635\u0639\u0628\u0629 \u062C\u062F\u0627\u064B \u0644\u0643\u0646\u0646\u064A \u0623\u0631\u062F\u062A \u0627\u0644\u0627\u0637\u0645\u0626\u0646\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629.",
      ru: "\u0414\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E \u0432\u0441\u0435\u043C. \u0423 \u043C\u0435\u043D\u044F \u0431\u044B\u043B\u0430 \u043E\u0447\u0435\u043D\u044C \u0442\u044F\u0436\u0451\u043B\u0430\u044F \u043D\u043E\u0447\u044C, \u043D\u043E \u044F \u0445\u043E\u0442\u0435\u043B \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u0433\u0440\u0443\u043F\u043F\u043E\u0439.",
    },
    timestamp: "2026-02-23T09:15:00",
    isOwn: false,
  },
  {
    id: "2",
    senderId: "4",
    senderName: "Morgan L.",
    text: "Hi Jordan, thanks for sharing that. I hope you know we are here for you.",
    translations: {
      en: "Hi Jordan, thanks for sharing that. I hope you know we are here for you.",
      he: "\u05D4\u05D9\u05D9 \u05D2\u05F3\u05D5\u05E8\u05D3\u05DF, \u05EA\u05D5\u05D3\u05D4 \u05E9\u05E9\u05D9\u05EA\u05E4\u05EA. \u05D0\u05E0\u05D9 \u05DE\u05E7\u05D5\u05D5\u05D4 \u05E9\u05D0\u05EA\u05D4 \u05D9\u05D5\u05D3\u05E2 \u05E9\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DB\u05D0\u05DF \u05D1\u05E9\u05D1\u05D9\u05DC\u05DA.",
      de: "Hallo Jordan, danke f\u00FCrs Teilen. Ich hoffe, du wei\u00DFt, dass wir f\u00FCr dich da sind.",
      es: "Hola Jordan, gracias por compartir eso. Espero que sepas que estamos aqu\u00ED para ti.",
      it: "Ciao Jordan, grazie per aver condiviso. Spero che tu sappia che siamo qui per te.",
      fr: "Salut Jordan, merci d'avoir partag\u00E9 cela. J'esp\u00E8re que tu sais que nous sommes l\u00E0 pour toi.",
      ar: "\u0645\u0631\u062D\u0628\u0627 \u062C\u0648\u0631\u062F\u0627\u0646\u060C \u0634\u0643\u0631\u0627\u064B \u0644\u0645\u0634\u0627\u0631\u0643\u062A\u0643. \u0623\u062A\u0645\u0646\u0649 \u0623\u0646 \u062A\u0639\u0644\u0645 \u0623\u0646\u0646\u0627 \u0647\u0646\u0627 \u0645\u0646 \u0623\u062C\u0644\u0643.",
      ru: "\u041F\u0440\u0438\u0432\u0435\u0442 \u0414\u0436\u043E\u0440\u0434\u0430\u043D, \u0441\u043F\u0430\u0441\u0438\u0431\u043E, \u0447\u0442\u043E \u043F\u043E\u0434\u0435\u043B\u0438\u043B\u0441\u044F. \u041D\u0430\u0434\u0435\u044E\u0441\u044C, \u0442\u044B \u0437\u043D\u0430\u0435\u0448\u044C, \u0447\u0442\u043E \u043C\u044B \u0437\u0434\u0435\u0441\u044C \u0440\u0430\u0434\u0438 \u0442\u0435\u0431\u044F.",
    },
    timestamp: "2026-02-23T09:18:00",
    isOwn: false,
  },
  {
    id: "3",
    senderId: "current",
    senderName: "You",
    text: "Jordan, I completely understand. Last week I had a similar experience. What helped me was focusing on my breathing exercises.",
    translations: {
      en: "Jordan, I completely understand. Last week I had a similar experience. What helped me was focusing on my breathing exercises.",
      he: "\u05D2\u05F3\u05D5\u05E8\u05D3\u05DF, \u05D0\u05E0\u05D9 \u05DC\u05D2\u05DE\u05E8\u05D9 \u05DE\u05D1\u05D9\u05DF. \u05D1\u05E9\u05D1\u05D5\u05E2 \u05E9\u05E2\u05D1\u05E8 \u05D4\u05D9\u05D4 \u05DC\u05D9 \u05D7\u05D5\u05D5\u05D9\u05D4 \u05D3\u05D5\u05DE\u05D4. \u05DE\u05D4 \u05E9\u05E2\u05D6\u05E8 \u05DC\u05D9 \u05D4\u05D9\u05D4 \u05DC\u05D4\u05EA\u05DE\u05E7\u05D3 \u05D1\u05EA\u05E8\u05D2\u05D9\u05DC\u05D9 \u05D4\u05E0\u05E9\u05D9\u05DE\u05D4.",
      de: "Jordan, ich verstehe das v\u00F6llig. Letzte Woche hatte ich eine \u00E4hnliche Erfahrung. Was mir geholfen hat, waren Atem\u00FCbungen.",
      es: "Jordan, te entiendo completamente. La semana pasada tuve una experiencia similar. Lo que me ayud\u00F3 fue concentrarme en mis ejercicios de respiraci\u00F3n.",
      it: "Jordan, capisco perfettamente. La settimana scorsa ho avuto un'esperienza simile. Quello che mi ha aiutato \u00E8 stato concentrarmi sugli esercizi di respirazione.",
      fr: "Jordan, je comprends parfaitement. La semaine derni\u00E8re, j'ai v\u00E9cu une exp\u00E9rience similaire. Ce qui m'a aid\u00E9, c'\u00E9tait de me concentrer sur mes exercices de respiration.",
      ar: "\u062C\u0648\u0631\u062F\u0627\u0646\u060C \u0623\u0646\u0627 \u0623\u0641\u0647\u0645 \u062A\u0645\u0627\u0645\u0627\u064B. \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u0645\u0627\u0636\u064A \u0645\u0631\u0631\u062A \u0628\u062A\u062C\u0631\u0628\u0629 \u0645\u0645\u0627\u062B\u0644\u0629. \u0645\u0627 \u0633\u0627\u0639\u062F\u0646\u064A \u0647\u0648 \u0627\u0644\u062A\u0631\u0643\u064A\u0632 \u0639\u0644\u0649 \u062A\u0645\u0627\u0631\u064A\u0646 \u0627\u0644\u062A\u0646\u0641\u0633.",
      ru: "\u0414\u0436\u043E\u0440\u0434\u0430\u043D, \u044F \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u043E\u043D\u0438\u043C\u0430\u044E. \u041D\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435 \u0443 \u043C\u0435\u043D\u044F \u0431\u044B\u043B \u043F\u043E\u0445\u043E\u0436\u0438\u0439 \u043E\u043F\u044B\u0442. \u041C\u043D\u0435 \u043F\u043E\u043C\u043E\u0433\u043B\u0438 \u0434\u044B\u0445\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0443\u043F\u0440\u0430\u0436\u043D\u0435\u043D\u0438\u044F.",
    },
    timestamp: "2026-02-23T09:22:00",
    isOwn: true,
  },
  {
    id: "4",
    senderId: "6",
    senderName: "Casey N.",
    text: "That is a great suggestion. Has anyone tried the grounding technique Dr. Cohen showed us?",
    translations: {
      en: "That is a great suggestion. Has anyone tried the grounding technique Dr. Cohen showed us?",
      he: "\u05D6\u05D5 \u05D4\u05E6\u05E2\u05D4 \u05DE\u05E6\u05D5\u05D9\u05E0\u05EA. \u05DE\u05D9\u05E9\u05D4\u05D5 \u05E0\u05D9\u05E1\u05D4 \u05D0\u05EA \u05D8\u05DB\u05E0\u05D9\u05E7\u05EA \u05D4\u05D4\u05D0\u05E8\u05E7\u05D4 \u05E9\u05D3\"\u05E8 \u05DB\u05D4\u05DF \u05D4\u05E8\u05D0\u05EA\u05D4 \u05DC\u05E0\u05D5?",
      de: "Das ist ein toller Vorschlag. Hat jemand die Erdungstechnik ausprobiert, die uns Dr. Cohen gezeigt hat?",
      es: "Es una gran sugerencia. \u00BFAlguien ha probado la t\u00E9cnica de anclaje que nos mostr\u00F3 la Dra. Cohen?",
      it: "\u00C8 un ottimo suggerimento. Qualcuno ha provato la tecnica di grounding che ci ha mostrato la Dott.ssa Cohen?",
      fr: "C'est une excellente suggestion. Est-ce que quelqu'un a essay\u00E9 la technique d'ancrage que le Dr Cohen nous a montr\u00E9e ?",
      ar: "\u0647\u0630\u0627 \u0627\u0642\u062A\u0631\u0627\u062D \u0631\u0627\u0626\u0639. \u0647\u0644 \u062C\u0631\u0628 \u0623\u062D\u062F \u062A\u0642\u0646\u064A\u0629 \u0627\u0644\u062A\u0623\u0631\u064A\u0636 \u0627\u0644\u062A\u064A \u0623\u0631\u0627\u0646\u0627 \u0625\u064A\u0627\u0647\u0627 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0643\u0648\u0647\u064A\u0646\u061F",
      ru: "\u042D\u0442\u043E \u043E\u0442\u043B\u0438\u0447\u043D\u043E\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435. \u041A\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C \u043F\u0440\u043E\u0431\u043E\u0432\u0430\u043B \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0437\u0430\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043F\u043E\u043A\u0430\u0437\u0430\u043B \u043D\u0430\u043C \u0434\u043E\u043A\u0442\u043E\u0440 \u041A\u043E\u0435\u043D?",
    },
    timestamp: "2026-02-23T09:25:00",
    isOwn: false,
  },
  {
    id: "5",
    senderId: "1",
    senderName: "Alex M.",
    text: "Yes! The 5-4-3-2-1 technique has been a game changer for me. I use it every morning now.",
    translations: {
      en: "Yes! The 5-4-3-2-1 technique has been a game changer for me. I use it every morning now.",
      he: "\u05DB\u05DF! \u05D8\u05DB\u05E0\u05D9\u05E7\u05EA 5-4-3-2-1 \u05E9\u05D9\u05E0\u05EA\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D1\u05E9\u05D1\u05D9\u05DC\u05D9. \u05D0\u05E0\u05D9 \u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D4 \u05DB\u05DC \u05D1\u05D5\u05E7\u05E8 \u05E2\u05DB\u05E9\u05D9\u05D5.",
      de: "Ja! Die 5-4-3-2-1-Technik war ein Wendepunkt f\u00FCr mich. Ich benutze sie jetzt jeden Morgen.",
      es: "\u00A1S\u00ED! La t\u00E9cnica 5-4-3-2-1 ha sido un cambio total para m\u00ED. La uso todas las ma\u00F1anas ahora.",
      it: "S\u00EC! La tecnica 5-4-3-2-1 \u00E8 stata una svolta per me. La uso ogni mattina ormai.",
      fr: "Oui ! La technique 5-4-3-2-1 a \u00E9t\u00E9 un vrai changement pour moi. Je l'utilise chaque matin maintenant.",
      ar: "\u0646\u0639\u0645! \u062A\u0642\u0646\u064A\u0629 5-4-3-2-1 \u063A\u064A\u0631\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u064A. \u0623\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0643\u0644 \u0635\u0628\u0627\u062D \u0627\u0644\u0622\u0646.",
      ru: "\u0414\u0430! \u0422\u0435\u0445\u043D\u0438\u043A\u0430 5-4-3-2-1 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430 \u043C\u043E\u044E \u0436\u0438\u0437\u043D\u044C. \u0422\u0435\u043F\u0435\u0440\u044C \u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E \u0435\u0451 \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.",
    },
    timestamp: "2026-02-23T09:30:00",
    isOwn: false,
  },
  {
    id: "6",
    senderId: "current",
    senderName: "You",
    text: "I will try that too. Thank you for the reminder, Alex.",
    translations: {
      en: "I will try that too. Thank you for the reminder, Alex.",
      he: "\u05D0\u05E0\u05D9 \u05D0\u05E0\u05E1\u05D4 \u05D2\u05DD \u05D0\u05EA \u05D6\u05D4. \u05EA\u05D5\u05D3\u05D4 \u05E2\u05DC \u05D4\u05EA\u05D6\u05DB\u05D5\u05E8\u05EA, \u05D0\u05DC\u05E7\u05E1.",
      de: "Das werde ich auch versuchen. Danke f\u00FCr die Erinnerung, Alex.",
      es: "Yo tambi\u00E9n lo intentar\u00E9. Gracias por el recordatorio, Alex.",
      it: "Prover\u00F2 anche io. Grazie per il promemoria, Alex.",
      fr: "Je vais essayer aussi. Merci pour le rappel, Alex.",
      ar: "\u0633\u0623\u062C\u0631\u0628 \u0630\u0644\u0643 \u0623\u064A\u0636\u0627\u064B. \u0634\u0643\u0631\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u060C \u0623\u0644\u064A\u0643\u0633.",
      ru: "\u042F \u0442\u043E\u0436\u0435 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u044E. \u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u0435, \u0410\u043B\u0435\u043A\u0441.",
    },
    timestamp: "2026-02-23T09:33:00",
    isOwn: true,
  },
  {
    id: "7",
    senderId: "8",
    senderName: "Taylor P.",
    text: "This group is so supportive. I am grateful to have found you all. Remember, it is okay to have bad days.",
    translations: {
      en: "This group is so supportive. I am grateful to have found you all. Remember, it is okay to have bad days.",
      he: "\u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D4\u05D6\u05D5 \u05DB\u05DC \u05DB\u05DA \u05EA\u05D5\u05DE\u05DB\u05EA. \u05D0\u05E0\u05D9 \u05D0\u05E1\u05D9\u05E8 \u05E9\u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05DB\u05D5\u05DC\u05DB\u05DD. \u05D6\u05DB\u05E8\u05D5, \u05D6\u05D4 \u05D1\u05E1\u05D3\u05E8 \u05E9\u05D9\u05D4\u05D9\u05D5 \u05D9\u05DE\u05D9\u05DD \u05E7\u05E9\u05D9\u05DD.",
      de: "Diese Gruppe ist so unterst\u00FCtzend. Ich bin dankbar, euch alle gefunden zu haben. Denkt daran, es ist in Ordnung, schlechte Tage zu haben.",
      es: "Este grupo es muy solidario. Estoy agradecido de haberlos encontrado a todos. Recuerden, est\u00E1 bien tener d\u00EDas malos.",
      it: "Questo gruppo \u00E8 cos\u00EC solidale. Sono grato di avervi trovato tutti. Ricordate, va bene avere giornate brutte.",
      fr: "Ce groupe est tellement bienveillant. Je suis reconnaissant de vous avoir tous trouv\u00E9s. N'oubliez pas, c'est normal d'avoir des mauvais jours.",
      ar: "\u0647\u0630\u0647 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u062F\u0627\u0639\u0645\u0629 \u062C\u062F\u0627\u064B. \u0623\u0646\u0627 \u0645\u0645\u062A\u0646 \u0644\u0623\u0646\u0646\u064A \u0648\u062C\u062F\u062A\u0643\u0645 \u062C\u0645\u064A\u0639\u0627\u064B. \u062A\u0630\u0643\u0631\u0648\u0627\u060C \u0644\u0627 \u0628\u0623\u0633 \u0623\u0646 \u062A\u0645\u0631\u0648\u0627 \u0628\u0623\u064A\u0627\u0645 \u0635\u0639\u0628\u0629.",
      ru: "\u042D\u0442\u0430 \u0433\u0440\u0443\u043F\u043F\u0430 \u0442\u0430\u043A\u0430\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0449\u0430\u044F. \u042F \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u0435\u043D, \u0447\u0442\u043E \u043D\u0430\u0448\u0451\u043B \u0432\u0430\u0441 \u0432\u0441\u0435\u0445. \u041F\u043E\u043C\u043D\u0438\u0442\u0435, \u043F\u043B\u043E\u0445\u0438\u0435 \u0434\u043D\u0438 \u2014 \u044D\u0442\u043E \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E.",
    },
    timestamp: "2026-02-23T09:40:00",
    isOwn: false,
  },
  {
    id: "8",
    senderId: "2",
    senderName: "Jordan K.",
    text: "Thank you all so much. I already feel a bit better just reading your messages. This community means everything to me.",
    translations: {
      en: "Thank you all so much. I already feel a bit better just reading your messages. This community means everything to me.",
      he: "\u05EA\u05D5\u05D3\u05D4 \u05E8\u05D1\u05D4 \u05DC\u05DB\u05D5\u05DC\u05DB\u05DD. \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05DE\u05E8\u05D2\u05D9\u05E9 \u05E7\u05E6\u05EA \u05D9\u05D5\u05EA\u05E8 \u05D8\u05D5\u05D1 \u05E8\u05E7 \u05DE\u05E7\u05E8\u05D9\u05D0\u05EA \u05D4\u05D4\u05D5\u05D3\u05E2\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD. \u05D4\u05E7\u05D4\u05D9\u05DC\u05D4 \u05D4\u05D6\u05D5 \u05D0\u05D5\u05DE\u05E8\u05EA \u05DC\u05D9 \u05D4\u05DB\u05DC.",
      de: "Vielen Dank euch allen. Ich f\u00FChle mich schon etwas besser, nur durch das Lesen eurer Nachrichten. Diese Gemeinschaft bedeutet mir alles.",
      es: "Muchas gracias a todos. Ya me siento un poco mejor solo leyendo sus mensajes. Esta comunidad significa todo para m\u00ED.",
      it: "Grazie mille a tutti. Mi sento gi\u00E0 un po' meglio solo leggendo i vostri messaggi. Questa comunit\u00E0 significa tutto per me.",
      fr: "Merci beaucoup \u00E0 tous. Je me sens d\u00E9j\u00E0 un peu mieux rien qu'en lisant vos messages. Cette communaut\u00E9 repr\u00E9sente tout pour moi.",
      ar: "\u0634\u0643\u0631\u0627\u064B \u062C\u0632\u064A\u0644\u0627\u064B \u0644\u0643\u0645 \u062C\u0645\u064A\u0639\u0627\u064B. \u0623\u0634\u0639\u0631 \u0628\u0627\u0644\u0641\u0639\u0644 \u0628\u062A\u062D\u0633\u0646 \u0628\u0645\u062C\u0631\u062F \u0642\u0631\u0627\u0621\u0629 \u0631\u0633\u0627\u0626\u0644\u0643\u0645. \u0647\u0630\u0627 \u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u064A\u0639\u0646\u064A \u0644\u064A \u0643\u0644 \u0634\u064A\u0621.",
      ru: "\u041E\u0433\u0440\u043E\u043C\u043D\u043E\u0435 \u0441\u043F\u0430\u0441\u0438\u0431\u043E \u0432\u0441\u0435\u043C. \u041C\u043D\u0435 \u0443\u0436\u0435 \u0441\u0442\u0430\u043B\u043E \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u043B\u0435\u0433\u0447\u0435, \u043F\u0440\u043E\u0441\u0442\u043E \u0447\u0438\u0442\u0430\u044F \u0432\u0430\u0448\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F. \u042D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u0447\u0438\u0442 \u0434\u043B\u044F \u043C\u0435\u043D\u044F \u0432\u0441\u0451.",
    },
    timestamp: "2026-02-23T09:45:00",
    isOwn: false,
  },
]
