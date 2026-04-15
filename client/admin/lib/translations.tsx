"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type Language = "en" | "he"

interface Translations {
  // Header
  back: string
  lastUpdated: string
  at: string
  loading: string
  mentalicaAdministration: string
  profileAdmin: string
  menu2: string
  menu3: string
  menu4: string
  
  // Main sections
  dataParameters: string
  dataParametersDesc: string
  textItems: string
  textItemsDesc: string
  statistics: string
  statisticsDesc: string
  
  // Organizations
  organizationsAndCommunities: string
  addOrganizationOrCommunity: string
  organizationDescription: string
  enterOrganizationDescription: string
  numberOfUsersEstimated: string
  enterEstimatedUsers: string
  add: string
  organizationsList: string
  id: string
  description: string
  numberOfUsers: string
  lastActivityDate: string
  action: string
  edit: string
  deleteLabel: string
  editOrganization: string
  saveChanges: string
  cancel: string
  deleteConfirmation: string
  confirmButton: string
  cancelButton: string
  
  // Therapy Institutions
  therapyProfessionalInstitutions: string
  addTherapyInstitution: string
  institutionName: string
  enterInstitutionName: string
  numberOfTherapists: string
  enterNumberOfTherapists: string
  institutionsList: string
  editInstitution: string
  
  // Professional Specializations
  professionalSpecializations: string
  addSpecialization: string
  specializationName: string
  enterSpecializationName: string
  numberOfProfessionals: string
  enterNumberOfProfessionals: string
  specializationsList: string
  editSpecialization: string
  
  // Therapy Methodology
  therapyMethodology: string
  addMethodology: string
  methodologyName: string
  enterMethodologyName: string
  numberOfPractitioners: string
  enterNumberOfPractitioners: string
  methodologiesList: string
  editMethodology: string
  
  // User's Gender
  usersGender: string
  addGender: string
  genderName: string
  enterGenderName: string
  numberOfUsersWithGender: string
  enterNumberOfUsersWithGender: string
  gendersList: string
  editGender: string
  
  // Age Groups
  ageGroups: string
  addAgeGroup: string
  ageGroupDescription: string
  enterAgeGroupDescription: string
  fromBirthYear: string
  toBirthYear: string
  enterFromBirthYear: string
  enterToBirthYear: string
  ageGroupsList: string
  editAgeGroup: string
  ageGroupId: string
  
  // Chat Router Node Type
  chatRouterNodeType: string
  addNodeType: string
  nodeTypeDescription: string
  enterNodeTypeDescription: string
  nodeTypesList: string
  editNodeType: string
  nodeTypeId: string
  
  // Distress Types
  distressTypes: string
  addDistressType: string
  distressTypeDescription: string
  enterDistressTypeDescription: string
  distressTypesList: string
  editDistressType: string
  distressTypeId: string
  
  // Emotions
  emotions: string
  addEmotion: string
  emotionDescription: string
  enterEmotionDescription: string
  emotionsList: string
  editEmotion: string
  emotionId: string
  
  // Psychological & Emotional Needs
  psychologicalEmotionalNeeds: string
  addNeed: string
  needDescription: string
  enterNeedDescription: string
  needsList: string
  editNeed: string
  needId: string
  
  // Text Items
  textsForAbout: string
  textsForFAQ: string
  textsForChatbotStarter: string
  textsForChatDisclaimer: string
  textsForGroupDisclaimer: string
  textsForGroupRules: string
  addText: string
  textDescription: string
  enterTextDescription: string
  textContent: string
  enterTextContent: string
  update: string
  charactersRemaining: string
  notificationTemplates: string
  systemMessages: string
  welcomeMessage: string
  sessionReminder: string
  weeklyProgressReport: string
  accountVerification: string
  passwordReset: string
  maintenanceNotice: string
  termsOfServiceUpdate: string
  privacyPolicyNotice: string
  active: string
  draft: string
  inactive: string
  
  // Statistics
  therapistsStatistics: string
  usersStatistics: string
  generalInfo: string
  totalTherapists: string
  activeTherapists: string
  newTherapistsThisMonth: string
  averageSessionsPerTherapist: string
  therapistRetentionRate: string
  totalUsers: string
  activeSessions: string
  organizations: string
  weeklyGrowth: string
  fromLastMonth: string
  userActivityOverview: string
  dailyActiveUsers: string
  weeklyActiveUsers: string
  monthlyActiveUsers: string
  newUsersThisMonth: string
  userRetentionRate: string
  averageSessionDuration: string
  platformHealth: string
  apiStatus: string
  database: string
  responseTime: string
  uptime: string
  operational: string
  healthy: string
  systemVersion: string
  lastBackup: string
  storageUsed: string
  
  // Footer
  footerText: string
}

const translations: Record<Language, Translations> = {
  en: {
    // Header
    back: "Back",
    lastUpdated: "Last Updated:",
    at: "at",
    loading: "Loading...",
    mentalicaAdministration: "Mentalica Administration",
    profileAdmin: "Profile Admin",
    menu2: "Menu 2",
    menu3: "Menu 3",
    menu4: "Menu 4",
    
    // Main sections
    dataParameters: "Data Parameters",
    dataParametersDesc: "Manage organizations, users, and system configurations",
    textItems: "Text Items",
    textItemsDesc: "Manage notifications, messages, and content templates",
    statistics: "Statistics",
    statisticsDesc: "View analytics, reports, and platform performance metrics",
    
    // Organizations
    organizationsAndCommunities: "Organizations and Communities",
    addOrganizationOrCommunity: "Add Organization or Community",
    organizationDescription: "Organization Description",
    enterOrganizationDescription: "Enter organization description",
    numberOfUsersEstimated: "No. of Users (Estimated)",
    enterEstimatedUsers: "Enter estimated users",
    add: "Add",
    organizationsList: "Organizations List",
    id: "ID",
    description: "Description",
    numberOfUsers: "No. of Users",
    lastActivityDate: "Last Activity Date",
    action: "Action",
    edit: "Edit",
    deleteLabel: "Delete",
    editOrganization: "Edit Organization",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    deleteConfirmation: "Are you sure you want to delete this item?",
    confirmButton: "Confirm",
    cancelButton: "Cancel",
    
    // Therapy Institutions
    therapyProfessionalInstitutions: "Professional Therapy Institutions",
    addTherapyInstitution: "Add Therapy Institution",
    institutionName: "Institution Name",
    enterInstitutionName: "Enter institution name",
    numberOfTherapists: "No. of Therapists (Estimated)",
    enterNumberOfTherapists: "Enter estimated therapists",
    institutionsList: "Institutions List",
    editInstitution: "Edit Institution",
    
    // Professional Specializations
    professionalSpecializations: "Professional Specializations",
    addSpecialization: "Add Specialization",
    specializationName: "Specialization Name",
    enterSpecializationName: "Enter specialization name",
    numberOfProfessionals: "No. of Professionals (Estimated)",
    enterNumberOfProfessionals: "Enter estimated professionals",
    specializationsList: "Specializations List",
    editSpecialization: "Edit Specialization",
    
    // Therapy Methodology
    therapyMethodology: "Therapy Methodology",
    addMethodology: "Add Methodology",
    methodologyName: "Methodology Name",
    enterMethodologyName: "Enter methodology name",
    numberOfPractitioners: "No. of Practitioners (Estimated)",
    enterNumberOfPractitioners: "Enter estimated practitioners",
    methodologiesList: "Methodologies List",
    editMethodology: "Edit Methodology",
    
    // User's Gender
    usersGender: "User's Gender",
    addGender: "Add Gender",
    genderName: "Gender Name",
    enterGenderName: "Enter gender name",
    numberOfUsersWithGender: "No. of Users (Estimated)",
    enterNumberOfUsersWithGender: "Enter estimated users",
    gendersList: "Genders List",
    editGender: "Edit Gender",
    
    // Age Groups
    ageGroups: "Age Groups",
    addAgeGroup: "Add Age Group",
    ageGroupDescription: "Age Group Description",
    enterAgeGroupDescription: "Enter age group description",
    fromBirthYear: "From Birth Year",
    toBirthYear: "To Birth Year",
    enterFromBirthYear: "Enter from year",
    enterToBirthYear: "Enter to year",
    ageGroupsList: "Age Groups List",
    editAgeGroup: "Edit Age Group",
    ageGroupId: "Age Group ID",
    
    // Chat Router Node Type
    chatRouterNodeType: "Chat Router Node Type",
    addNodeType: "Add Node Type",
    nodeTypeDescription: "Node Type Description",
    enterNodeTypeDescription: "Enter node type description",
    nodeTypesList: "Node Types List",
    editNodeType: "Edit Node Type",
    nodeTypeId: "Node Type ID",
    
    // Distress Types
    distressTypes: "Distress Types",
    addDistressType: "Add Distress Type",
    distressTypeDescription: "Distress Type Description",
    enterDistressTypeDescription: "Enter distress type description",
    distressTypesList: "Distress Types List",
    editDistressType: "Edit Distress Type",
    distressTypeId: "Distress Type ID",
    
    // Emotions
    emotions: "Emotions",
    addEmotion: "Add Emotion",
    emotionDescription: "Emotion Description",
    enterEmotionDescription: "Enter emotion description",
    emotionsList: "Emotions List",
    editEmotion: "Edit Emotion",
    emotionId: "Emotion ID",
    
    // Psychological & Emotional Needs
    psychologicalEmotionalNeeds: "Psychological & Emotional Needs",
    addNeed: "Add Need",
    needDescription: "Need Description",
    enterNeedDescription: "Enter need description",
    needsList: "Needs List",
    editNeed: "Edit Need",
    needId: "Need ID",
    
    // Text Items
    textsForAbout: "Texts for About",
    textsForFAQ: "Texts for FAQ",
    textsForChatbotStarter: "Text for Chatbot Starter",
    textsForChatDisclaimer: "Text for Chat Disclaimer",
    textsForGroupDisclaimer: "Text for Group Disclaimer",
    textsForGroupRules: "Text for Group Rules",
    addText: "Add Text",
    textDescription: "Text Description",
    enterTextDescription: "Enter text description",
    textContent: "Text Content",
    enterTextContent: "Enter text content (up to 1000 characters)",
    update: "Update",
    charactersRemaining: "characters remaining",
    notificationTemplates: "Notification Templates",
    systemMessages: "System Messages",
    welcomeMessage: "Welcome Message",
    sessionReminder: "Session Reminder",
    weeklyProgressReport: "Weekly Progress Report",
    accountVerification: "Account Verification",
    passwordReset: "Password Reset",
    maintenanceNotice: "Maintenance Notice",
    termsOfServiceUpdate: "Terms of Service Update",
    privacyPolicyNotice: "Privacy Policy Notice",
    active: "Active",
    draft: "Draft",
    inactive: "Inactive",
    
    // Statistics
    therapistsStatistics: "Therapists",
    usersStatistics: "Users",
    generalInfo: "General Info",
    totalTherapists: "Total Therapists",
    activeTherapists: "Active Therapists",
    newTherapistsThisMonth: "New Therapists This Month",
    averageSessionsPerTherapist: "Avg. Sessions per Therapist",
    therapistRetentionRate: "Therapist Retention Rate",
    totalUsers: "Total Users",
    activeSessions: "Active Sessions",
    organizations: "Organizations",
    weeklyGrowth: "Weekly Growth",
    fromLastMonth: "from last month",
    userActivityOverview: "User Activity Overview",
    dailyActiveUsers: "Daily Active Users",
    weeklyActiveUsers: "Weekly Active Users",
    monthlyActiveUsers: "Monthly Active Users",
    newUsersThisMonth: "New Users This Month",
    userRetentionRate: "User Retention Rate",
    averageSessionDuration: "Avg. Session Duration",
    platformHealth: "Platform Health",
    apiStatus: "API Status",
    database: "Database",
    responseTime: "Response Time",
    uptime: "Uptime",
    operational: "Operational",
    healthy: "Healthy",
    systemVersion: "System Version",
    lastBackup: "Last Backup",
    storageUsed: "Storage Used",
    
    // Footer
    footerText: "Mentalica Administration Panel",
  },
  he: {
    // Header
    back: "חזרה",
    lastUpdated: "עדכון אחרון:",
    at: "בשעה",
    loading: "טוען...",
    mentalicaAdministration: "ניהול מנטליקה",
    profileAdmin: "ניהול פרופיל",
    menu2: "תפריט 2",
    menu3: "תפריט 3",
    menu4: "תפריט 4",
    
    // Main sections
    dataParameters: "פרמטרי נתונים",
    dataParametersDesc: "ניהול ארגונים, משתמשים והגדרות מערכת",
    textItems: "פריטי טקסט",
    textItemsDesc: "ניהול הודעות, תבניות ותוכן",
    statistics: "סטטיסטיקות",
    statisticsDesc: "צפייה בנתונים, דוחות ומדדי ביצועים",
    
    // Organizations
    organizationsAndCommunities: "ארגונים וקהילות",
    addOrganizationOrCommunity: "הוספת ארגון או קהילה",
    organizationDescription: "תיאור הארגון",
    enterOrganizationDescription: "הזן תיאור ארגון",
    numberOfUsersEstimated: "מספר משתמשים (משוער)",
    enterEstimatedUsers: "הזן מספר משתמשים משוער",
    add: "הוסף",
    organizationsList: "רשימת ארגונים",
    id: "מזהה",
    description: "תיאור",
    numberOfUsers: "מספר משתמשים",
    lastActivityDate: "תאריך פעילות אחרונה",
    action: "פעולה",
    edit: "עריכה",
    deleteLabel: "מחיקה",
    editOrganization: "עריכת ארגון",
    saveChanges: "שמור שינויים",
    cancel: "ביטול",
    deleteConfirmation: "האם אתה בטוח שברצונך למחוק פריט זה?",
    confirmButton: "אישור",
    cancelButton: "ביטול",
    
    // Therapy Institutions
    therapyProfessionalInstitutions: "מוסדות טיפול מקצועיים",
    addTherapyInstitution: "הוספת מוסד טיפול",
    institutionName: "שם המוסד",
    enterInstitutionName: "הזן שם מוסד",
    numberOfTherapists: "מספר מטפלים (משוער)",
    enterNumberOfTherapists: "הזן מספר מטפלים משוער",
    institutionsList: "רשימת מוסדות",
    editInstitution: "עריכת מוסד",
    
    // Professional Specializations
    professionalSpecializations: "התמחויות מקצועיות",
    addSpecialization: "הוספת התמחות",
    specializationName: "שם ההתמחות",
    enterSpecializationName: "הזן שם התמחות",
    numberOfProfessionals: "מספר אנשי מקצוע (משוער)",
    enterNumberOfProfessionals: "הזן מספר אנשי מקצוע משוער",
    specializationsList: "רשימת התמחויות",
    editSpecialization: "עריכת התמחות",
    
    // Therapy Methodology
    therapyMethodology: "מתודולוגיית טיפול",
    addMethodology: "הוספת מתודולוגיה",
    methodologyName: "שם המתודולוגיה",
    enterMethodologyName: "הזן שם מתודולוגיה",
    numberOfPractitioners: "מספר מטפלים (משוער)",
    enterNumberOfPractitioners: "הזן מספר מטפלים משוער",
    methodologiesList: "רשימת מתודולוגיות",
    editMethodology: "עריכת מתודולוגיה",
    
    // User's Gender
    usersGender: "מגדר המשתמש",
    addGender: "הוספת מגדר",
    genderName: "שם המגדר",
    enterGenderName: "הזן שם מגדר",
    numberOfUsersWithGender: "מספר משתמשים (משוער)",
    enterNumberOfUsersWithGender: "הזן מספר משתמשים משוער",
    gendersList: "רשימת מגדרים",
    editGender: "עריכת מגדר",
    
    // Age Groups
    ageGroups: "קבוצות גיל",
    addAgeGroup: "הוספת קבוצת גיל",
    ageGroupDescription: "תיאור קבוצת גיל",
    enterAgeGroupDescription: "הזן תיאור קבוצת גיל",
    fromBirthYear: "משנת לידה",
    toBirthYear: "עד שנת לידה",
    enterFromBirthYear: "הזן שנת התחלה",
    enterToBirthYear: "הזן שנת סיום",
    ageGroupsList: "רשימת קבוצות גיל",
    editAgeGroup: "עריכת קבוצת גיל",
    ageGroupId: "מזהה קבוצת גיל",
    
    // Chat Router Node Type
    chatRouterNodeType: "סוג צומת ניתוב צ'אט",
    addNodeType: "הוספת סוג צומת",
    nodeTypeDescription: "תיאור סוג צומת",
    enterNodeTypeDescription: "הזן תיאור סוג צומת",
    nodeTypesList: "רשימת סוגי צמתים",
    editNodeType: "עריכת סוג צומת",
    nodeTypeId: "מזהה סוג צומת",
    
    // Distress Types
    distressTypes: "סוגי מצוקה",
    addDistressType: "הוספת סוג מצוקה",
    distressTypeDescription: "תיאור סוג מצוקה",
    enterDistressTypeDescription: "הזן תיאור סוג מצוקה",
    distressTypesList: "רשימת סוגי מצוקה",
    editDistressType: "עריכת סוג מצוקה",
    distressTypeId: "מזהה סוג מצוקה",
    
    // Emotions
    emotions: "רגשות",
    addEmotion: "הוספת רגש",
    emotionDescription: "תיאור רגש",
    enterEmotionDescription: "הזן תיאור רגש",
    emotionsList: "רשימת רגשות",
    editEmotion: "עריכת רגש",
    emotionId: "מזהה רגש",
    
    // Psychological & Emotional Needs
    psychologicalEmotionalNeeds: "צרכים פסיכולוגיים ורגשיים",
    addNeed: "הוספת צורך",
    needDescription: "תיאור צורך",
    enterNeedDescription: "הזן תיאור צורך",
    needsList: "רשימת צרכים",
    editNeed: "עריכת צורך",
    needId: "מזהה צורך",
    
    // Text Items
    textsForAbout: "טקסטים לאודות",
    textsForFAQ: "טקסטים לשאלות נפוצות",
    textsForChatbotStarter: "טקסט לפתיחת צ'אטבוט",
    textsForChatDisclaimer: "טקסט להסרת אחריות בצ'אט",
    textsForGroupDisclaimer: "טקסט להסרת אחריות בקבוצה",
    textsForGroupRules: "טקסט לכללי קבוצה",
    addText: "הוספת טקסט",
    textDescription: "תיאור טקסט",
    enterTextDescription: "הזן תיאור טקסט",
    textContent: "תוכן טקסט",
    enterTextContent: "הזן תוכן טקסט (עד 1000 תווים)",
    update: "עדכן",
    charactersRemaining: "תווים נותרו",
    notificationTemplates: "תבניות התראות",
    systemMessages: "הודעות מערכת",
    welcomeMessage: "הודעת ברוכים ה��אים",
    sessionReminder: "תזכורת פגישה",
    weeklyProgressReport: "דוח התקדמות שבועי",
    accountVerification: "אימות חשבון",
    passwordReset: "איפוס סיסמה",
    maintenanceNotice: "הודעת תחזוקה",
    termsOfServiceUpdate: "עדכון תנאי שימוש",
    privacyPolicyNotice: "הודעת מדיניות פרטיות",
    active: "פעיל",
    draft: "טיוטה",
    inactive: "לא פעיל",
    
    // Statistics
    therapistsStatistics: "מטפלים",
    usersStatistics: "משתמשים",
    generalInfo: "מידע כללי",
    totalTherapists: "סה״כ מטפלים",
    activeTherapists: "מטפלים פעילים",
    newTherapistsThisMonth: "מטפלים חדשים החודש",
    averageSessionsPerTherapist: "ממוצע פגישות למטפל",
    therapistRetentionRate: "שיעור שימור מטפלים",
    totalUsers: "סה״כ משתמשים",
    activeSessions: "פגישות פעילות",
    organizations: "ארגונים",
    weeklyGrowth: "צמיחה שבועית",
    fromLastMonth: "מהחודש שעבר",
    userActivityOverview: "סקירת פעילות משתמשים",
    dailyActiveUsers: "משתמשים פעילים יומיים",
    weeklyActiveUsers: "משתמשים פעילים שבועיים",
    monthlyActiveUsers: "משתמשים פעילים חודשיים",
    newUsersThisMonth: "משתמשים חדשים החודש",
    userRetentionRate: "שיעור שימור משתמשים",
    averageSessionDuration: "משך פגישה ממוצע",
    platformHealth: "תקינות המערכת",
    apiStatus: "סטטוס API",
    database: "מסד נתונים",
    responseTime: "זמן תגובה",
    uptime: "זמן פעילות",
    operational: "תקין",
    healthy: "בריא",
    systemVersion: "גרסת מערכת",
    lastBackup: "גיבוי אחרון",
    storageUsed: "אחסון בשימוש",
    
    // Footer
    footerText: "לוח ניהול מנטליקה",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false)

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== "undefined") {
      window.localStorage.setItem("adminLanguage", lang)
    }
  }

  useEffect(() => {
    const saved = window.localStorage.getItem("adminLanguage")
    if (saved === "he" || saved === "en") {
      setLanguageState(saved)
    }
    setIsLanguageLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLanguageLoaded) return
    const isRTL = language === "he"
    const dir = isRTL ? "rtl" : "ltr"
    const lang = language === "he" ? "he" : "en"
    document.documentElement.setAttribute("dir", dir)
    document.documentElement.setAttribute("lang", lang)
    document.body.setAttribute("dir", dir)
    window.localStorage.setItem("adminLanguage", language)
  }, [language, isLanguageLoaded])

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRTL: language === "he",
  }
  
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
