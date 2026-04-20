export type Language =
  | "en"
  | "he"
  | "de"
  | "es"
  | "it"
  | "fr"
  | "ar"
  | "ru"
  | "pt"
  | "zh"
  | "ja"
  | "ko"
  | "nl"
  | "pl"
  | "tr"
  | "el"
  | "ro"
  | "hu"
  | "sv"
  | "fa";

export const languageNames: Record<Language, string> = {
  en: "English",
  he: "עברית",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  fr: "Français",
  ar: "العربية",
  ru: "Русский",
  pt: "Português",
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  el: "Ελληνικά",
  ro: "Română",
  hu: "Magyar",
  sv: "Svenska",
  fa: "فارسی",
};

export const rtlLanguages: Language[] = ["he", "ar", "fa"];

export const translations: Record<Language, Record<string, string>> = {
  en: {
    title: "Users",
    back: "Back",
    waitingUsers: "Waiting Users",
    filters: "Filters",
    userStatus: "Status",
    allUsers: "All Users",
    inGroups: "In Groups",
    inPersonal: "In Personal",
    onWaiting: "On Waiting",
    nonActive: "Non Active",
    page: "Page",
    previous: "Previous",
    next: "Next",
    waitingDays: "Waiting Days",
    moreThan: "More than",
    from: "From",
    to: "To",
    age: "Age",
    language: "Language",
    profileScores: "Profile",
    id: "ID",
    days: "Days",
    fullName: "Full Name",
    gender: "Gender",
    email: "E-Mail",
    phone: "Phone",
    mentalProfile: "Mental Profile",
    action: "Action",
    invite: "Invite",
    add: "Add",
    reject: "Reject",
    ignore: "Ignore",
    selectAction: "Select action",
    all: "All",
    male: "Male",
    female: "Female",
    other: "Other",
    clearFilters: "Clear",
    noResults: "No users found",
    showing: "Showing",
    of: "of",
    users: "users",
    confirmAction: "Confirm Action",
    confirmInvite: "Are you sure you want to invite this user to video meeting with you?",
    confirmAdd: "Are you sure you want to add this user with your selected group?",
    confirmReject: "Are you sure you want to reject this user and invite them to a one-on-one meeting?",
    confirmIgnore: "Are you sure you want to ignore this user?",
    confirmMentalProfile: "Open mental profile for this user?",
    cancel: "Cancel",
    confirm: "Confirm",
    score: "Score",
    addingUserToGroup: "Adding user to group",
  },
  he: {
    title: "משתמשים",
    back: "חזור",
    waitingUsers: "משתמשים ממתינים",
    filters: "מסננים",
    userStatus: "סטטוס",
    allUsers: "כל המשתמשים",
    inGroups: "בקבוצות",
    inPersonal: "אישי",
    onWaiting: "ממתינים",
    nonActive: "לא פעילים",
    page: "עמוד",
    previous: "הקודם",
    next: "הבא",
    waitingDays: "ימי המתנה",
    moreThan: "יותר מ",
    from: "מ",
    to: "עד",
    age: "גיל",
    language: "שפה",
    profileScores: "פרופיל",
    id: "מזהה",
    days: "ימים",
    fullName: "שם מלא",
    gender: "מגדר",
    email: "דוא״ל",
    phone: "טלפון",
    mentalProfile: "פרופיל נפשי",
    action: "פעולה",
    invite: "הזמן",
    add: "הוסף",
    reject: "דחה",
    ignore: "התעלם",
    selectAction: "בחר פעולה",
    all: "הכל",
    male: "זכר",
    female: "נקבה",
    other: "אחר",
    clearFilters: "נקה",
    noResults: "לא נמצאו משתמשים",
    showing: "מציג",
    of: "מתוך",
    users: "משתמשים",
    confirmAction: "אישור פעולה",
    confirmInvite: "האם אתה בטוח שברצונך להזמין משתמש זה לפגישת וידאו איתך?",
    confirmAdd: "האם אתה בטוח שברצונך להוסיף משתמש זה לקבוצה שבחרת?",
    confirmReject: "האם אתה בטוח שברצונך לדחות משתמש זה ולהזמינו לפגישה אישית?",
    confirmIgnore: "האם אתה בטוח שברצונך להתעלם ממשתמש זה?",
    confirmMentalProfile: "לפתוח פרופיל נפשי למשתמש זה?",
    cancel: "ביטול",
    confirm: "אישור",
    score: "ציון",
    addingUserToGroup: "מוסיף משתמש לקבוצה",
  },
};

