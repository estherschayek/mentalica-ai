"use client";

// Mentalica Mental Health Platform - Multi-language Support
import { useState } from 'react';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Menu, Globe, ChevronDown } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import Link from 'next/link';
import Image from 'next/image';

const languages = [
  { code: 'en', name: 'English', rtl: false },
  { code: 'he', name: 'עברית', rtl: true },
  { code: 'de', name: 'Deutsch', rtl: false },
  { code: 'es', name: 'Español', rtl: false },
  { code: 'it', name: 'Italiano', rtl: false },
  { code: 'fr', name: 'Français', rtl: false },
  { code: 'ar', name: 'العربية', rtl: true },
  { code: 'ru', name: 'Русский', rtl: false },
  { code: 'pt', name: 'Português', rtl: false },
  { code: 'zh', name: '中文', rtl: false },
  { code: 'ja', name: '日本語', rtl: false },
  { code: 'ko', name: '한국어', rtl: false },
  { code: 'nl', name: 'Nederlands', rtl: false },
  { code: 'pl', name: 'Polski', rtl: false },
  { code: 'tr', name: 'Türkçe', rtl: false },
  { code: 'el', name: 'Ελληνικά', rtl: false },
  { code: 'ro', name: 'Română', rtl: false },
  { code: 'hu', name: 'Magyar', rtl: false },
  { code: 'sv', name: 'Svenska', rtl: false },
] as const;

type LangCode = typeof languages[number]['code'];

const t: Record<string, Record<LangCode, string>> = {
  headline: { en: 'Mentalica.AI', he: 'Mentalica.AI', de: 'Mentalica.AI', es: 'Mentalica.AI', it: 'Mentalica.AI', fr: 'Mentalica.AI', ar: 'Mentalica.AI', ru: 'Mentalica.AI', pt: 'Mentalica.AI', zh: 'Mentalica.AI', ja: 'Mentalica.AI', ko: 'Mentalica.AI', nl: 'Mentalica.AI', pl: 'Mentalica.AI', tr: 'Mentalica.AI', el: 'Mentalica.AI', ro: 'Mentalica.AI', hu: 'Mentalica.AI', sv: 'Mentalica.AI' },
  tagline: { en: 'Grow Stronger Together, Safely', he: 'להתחזק יחד, בבטחה', de: 'Gemeinsam sicher stärker werden', es: 'Crecer más fuertes juntos, de forma segura', it: 'Crescere più forti insieme, in sicurezza', fr: 'Grandir ensemble en toute sécurité', ar: 'ننمو معًا بأمان', ru: 'Становитесь сильнее вместе, безопасно', pt: 'Crescer mais fortes juntos, com segurança', zh: '安全地一起变得更强', ja: '一緒に安全に強くなる', ko: '안전하게 함께 강해지세요', nl: 'Samen veilig sterker worden', pl: 'Razem silniejsi, bezpiecznie', tr: 'Birlikte güvenle güçlenin', el: 'Γίνετε πιο δυνατοί μαζί, με ασφάλεια', ro: 'Deveniți mai puternici împreună, în siguranță', hu: 'Erősödjünk együtt, biztonságban', sv: 'Väx starkare tillsammans, tryggt' },
  subheadline: { en: 'AI-guided - Professionally facilitated - Support Groups', he: 'מונחה AI - מונחה מקצועית - קבוצות תמיכה', de: 'KI-gesteuert - Professionell begleitet - Selbsthilfegruppen', es: 'Guiado por IA - Facilitado profesionalmente - Grupos de apoyo', it: 'Guidato da IA - Facilitato professionalmente - Gruppi di supporto', fr: 'Guidé par IA - Facilité professionnellement - Groupes de soutien', ar: 'بتوجيه الذكاء الاصطناعي - ميسر مهنيًا - مجموعات الدعم', ru: 'Под руководством ИИ - Профессионально организованные - Группы поддержки', pt: 'Guiado por IA - Facilitado profissionalmente - Grupos de apoio', zh: 'AI引导 - 专业促进 - 支持小组', ja: 'AIガイド - 専門家によるファシリテーション - サポートグループ', ko: 'AI 안내 - 전문가 진행 - 지원 그룹', nl: 'AI-begeleid - Professioneel gefaciliteerd - Steungroepen', pl: 'Prowadzone przez AI - Profesjonalnie moderowane - Grupy wsparcia', tr: 'Yapay zeka rehberliğinde - Profesyonelce yönetilen - Destek grupları', el: 'Με καθοδήγηση AI - Επαγγελματικά διευκολυνόμενο - Ομάδες υποστήριξης', ro: 'Ghidat de AI - Facilitat profesional - Grupuri de sprijin', hu: 'AI-vezérelt - Szakemberek által vezetett - Támogató csoportok', sv: 'AI-ledd - Professionellt faciliterad - Stödgrupper' },
  resilience: { en: 'Strengthen Your Personal Resilience', he: 'חזקו את החוסן האישי שלכם', de: 'Stärken Sie Ihre persönliche Resilienz', es: 'Fortalezca su resiliencia personal', it: 'Rafforza la tua resilienza personale', fr: 'Renforcez votre résilience personnelle', ar: 'عزز مرونتك الشخصية', ru: 'Укрепите свою личную устойчивость', pt: 'Fortaleça sua resiliência pessoal', zh: '增强您的个人韧性', ja: 'あなたの個人的なレジリエンスを強化する', ko: '개인적인 회복력을 강화하세요', nl: 'Versterk uw persoonlijke veerkracht', pl: 'Wzmocnij swoją osobistą odporność', tr: 'Kişisel dayanıklılığınızı güçlendirin', el: 'Ενισχύστε την προσωπική σας ανθεκτικότητα', ro: 'Întăriți-vă reziliența personală', hu: 'Erősítse személyes rezilienciáját', sv: 'Stärk din personliga motståndskraft' },
  about: { en: 'About', he: 'אודות', de: 'Über uns', es: 'Acerca de', it: 'Chi siamo', fr: 'À propos', ar: 'حول', ru: 'О нас', pt: 'Sobre', zh: '关于', ja: '概要', ko: '소개', nl: 'Over ons', pl: 'O nas', tr: 'Hakkında', el: 'Σχετικά', ro: 'Despre', hu: 'Rólunk', sv: 'Om oss' },
  faq: { en: 'FAQ', he: 'שאלות נפוצות', de: 'FAQ', es: 'Preguntas frecuentes', it: 'FAQ', fr: 'FAQ', ar: 'الأسئلة الشائعة', ru: 'FAQ', pt: 'FAQ', zh: '常见问题', ja: 'よくある質問', ko: '자주 묻는 질문', nl: 'Veelgestelde vragen', pl: 'FAQ', tr: 'SSS', el: 'Συχνές ερωτήσεις', ro: 'Întrebări frecvente', hu: 'GYIK', sv: 'Vanliga frågor' },
  chatbot: { en: 'Chatbot', he: "צ'אטבוט", de: 'Chatbot', es: 'Chatbot', it: 'Chatbot', fr: 'Chatbot', ar: 'روبوت المحادثة', ru: 'Чат-бот', pt: 'Chatbot', zh: '聊天机器人', ja: 'チャットボット', ko: '챗봇', nl: 'Chatbot', pl: 'Chatbot', tr: 'Sohbet Robotu', el: 'Chatbot', ro: 'Chatbot', hu: 'Chatbot', sv: 'Chattbot' },
  groupChat: { en: 'Group Chat', he: "צ'אט קבוצתי", de: 'Gruppenchat', es: 'Chat grupal', it: 'Chat di gruppo', fr: 'Discussion de groupe', ar: 'دردشة جماعية', ru: 'Групповой чат', pt: 'Chat em grupo', zh: '群聊', ja: 'グループチャット', ko: '그룹 채팅', nl: 'Groepschat', pl: 'Czat grupowy', tr: 'Grup Sohbeti', el: 'Ομαδική συνομιλία', ro: 'Chat de grup', hu: 'Csoportos chat', sv: 'Gruppchatt' },
  videoChat: { en: 'Video Chat', he: "צ'אט וידאו", de: 'Video-Chat', es: 'Video chat', it: 'Video chat', fr: 'Chat vidéo', ar: 'محادثة فيديو', ru: 'Видеочат', pt: 'Vídeo chat', zh: '视频聊天', ja: 'ビデオチャット', ko: '화상 채팅', nl: 'Videochat', pl: 'Czat wideo', tr: 'Görüntülü Sohbet', el: 'Βιντεοκλήση', ro: 'Chat video', hu: 'Videócsevegés', sv: 'Videochatt' },
  therapists: { en: 'Therapists', he: 'מטפלים', de: 'Therapeuten', es: 'Terapeutas', it: 'Terapeuti', fr: 'Thérapeutes', ar: 'معالجون', ru: 'Терапевты', pt: 'Terapeutas', zh: '治疗师', ja: 'セラピスト', ko: '치료사', nl: 'Therapeuten', pl: 'Terapeuci', tr: 'Terapistler', el: 'Θεραπευτές', ro: 'Terapeuți', hu: 'Terapeuták', sv: 'Terapeuter' },
  aiChat: { en: 'AI Chat', he: "צ'אט AI", de: 'KI-Chat', es: 'Chat IA', it: 'Chat IA', fr: 'Chat IA', ar: 'دردشة الذكاء الاصطناعي', ru: 'ИИ Чат', pt: 'Chat IA', zh: 'AI聊天', ja: 'AIチャット', ko: 'AI 채팅', nl: 'AI Chat', pl: 'Czat AI', tr: 'Yapay Zeka Sohbeti', el: 'Συνομιλία AI', ro: 'Chat AI', hu: 'AI Chat', sv: 'AI-chatt' },
  contactUs: { en: 'Contact Us', he: 'צור קשר', de: 'Kontakt', es: 'Contáctenos', it: 'Contattaci', fr: 'Contactez-nous', ar: 'اتصل بنا', ru: 'Связаться с нами', pt: 'Contate-nos', zh: '联系我们', ja: 'お問い合わせ', ko: '문의하기', nl: 'Neem contact op', pl: 'Kontakt', tr: 'Bize Ulaşın', el: 'Επικοινωνία', ro: 'Contactați-ne', hu: 'Kapcsolat', sv: 'Kontakta oss' },
  admin: { en: 'Admin', he: 'ניהול', de: 'Admin', es: 'Admin', it: 'Admin', fr: 'Admin', ar: 'المشرف', ru: 'Админ', pt: 'Admin', zh: '管理', ja: '管理者', ko: '관리자', nl: 'Beheerder', pl: 'Admin', tr: 'Yönetici', el: 'Διαχειριστής', ro: 'Admin', hu: 'Admin', sv: 'Admin' },
  selectLanguage: { en: 'Select Language', he: 'בחר שפה', de: 'Sprache wählen', es: 'Seleccionar idioma', it: 'Seleziona lingua', fr: 'Choisir la langue', ar: 'اختر اللغة', ru: 'Выбрать язык', pt: 'Selecionar idioma', zh: '选择语言', ja: '言語を選択', ko: '언어 선택', nl: 'Taal selecteren', pl: 'Wybierz język', tr: 'Dil Seçin', el: 'Επιλογή γλώσσας', ro: 'Selectați limba', hu: 'Nyelv kiválasztása', sv: 'Välj språk' },
  getStarted: { en: 'Get Started', he: 'התחל', de: 'Loslegen', es: 'Comenzar', it: 'Inizia', fr: 'Commencer', ar: 'ابدأ الآن', ru: 'Начать', pt: 'Começar', zh: '开始', ja: '始める', ko: '시작하기', nl: 'Aan de slag', pl: 'Rozpocznij', tr: 'Başla', el: 'Ξεκινήστε', ro: 'Începeți', hu: 'Kezdés', sv: 'Kom igång' },
  learnMore: { en: 'Learn More', he: 'למד עוד', de: 'Mehr erfahren', es: 'Saber más', it: 'Scopri di più', fr: 'En savoir plus', ar: 'اعرف المزيد', ru: 'Узнать больше', pt: 'Saiba mais', zh: '了解更多', ja: '詳しく見る', ko: '더 알아보기', nl: 'Meer informatie', pl: 'Dowiedz się więcej', tr: 'Daha Fazla', el: 'Μάθετε περισσότερα', ro: 'Aflați mai multe', hu: 'Tudj meg többet', sv: 'Läs mer' },
  websiteRules: { en: 'Website Rules', he: 'חוקי האתר', de: 'Website-Regeln', es: 'Reglas del sitio', it: 'Regole del sito', fr: 'Règles du site', ar: 'قواعد الموقع', ru: 'Правила сайта', pt: 'Regras do site', zh: '网站规则', ja: 'サイトルール', ko: '웹사이트 규칙', nl: 'Websiteregels', pl: 'Regulamin', tr: 'Site Kuralları', el: 'Κανόνες ιστότοπου', ro: 'Regulile site-ului', hu: 'Weboldal szabályok', sv: 'Webbplatsregler' },
  disclaimer: { en: 'Disclaimer: The information provided is for general support purposes only and is not a substitute for professional medical advice.', he: 'הצהרה: המידע המסופק הוא למטרות תמיכה כלליות בלבד ואינו תחליף לייעוץ רפואי מקצועי.', de: 'Haftungsausschluss: Die bereitgestellten Informationen dienen nur allgemeinen Unterstützungszwecken.', es: 'Descargo: La información proporcionada es solo para fines de apoyo general.', it: 'Disclaimer: Le informazioni fornite sono solo a scopo di supporto generale.', fr: 'Avertissement: Les informations fournies sont uniquement à des fins de soutien général.', ar: 'إخلاء المسؤولية: المعلومات المقدمة هي لأغراض الدعم العام فقط.', ru: 'Отказ от ответственности: Предоставленная информация предназначена только для общей поддержки.', pt: 'Aviso: As informações fornecidas são apenas para fins de suporte geral.', zh: '免责声明：提供的信息仅用于一般支持目的。', ja: '免責事項：提供される情報は一般的なサポート目的のみです。', ko: '면책 조항: 제공되는 정보는 일반적인 지원 목적으로만 제공됩니다.', nl: 'Disclaimer: De verstrekte informatie is alleen voor algemene ondersteuning.', pl: 'Zastrzeżenie: Podane informacje służą wyłącznie ogólnym celom wsparcia.', tr: 'Sorumluluk Reddi: Sağlanan bilgiler yalnızca genel destek amaçlıdır.', el: 'Αποποίηση: Οι πληροφορίες παρέχονται μόνο για γενικούς υποστηρικτικούς σκοπούς.', ro: 'Declinare: Informațiile sunt doar pentru scopuri generale de sprijin.', hu: 'Jogi nyilatkozat: A megadott információk csak általános támogatási célokat szolgálnak.', sv: 'Ansvarsfriskrivning: Informationen är endast för allmänt stödändamål.' },
};

const contentRows = [
  { title: { en: 'Professional Support', he: 'תמיכה מקצועית', de: 'Professionelle Unterstützung', es: 'Apoyo profesional', it: 'Supporto professionale', fr: 'Soutien professionnel', ar: 'دعم احترافي', ru: 'Профессиональная поддержка', pt: 'Suporte profissional', zh: '专业支持', ja: 'プロフェッショナルサポート', ko: '전문적인 지원', nl: 'Professionele ondersteuning', pl: 'Profesjonalne wsparcie', tr: 'Profesyonel Destek', el: 'Επαγγελματική υποστήριξη', ro: 'Suport profesional', hu: 'Szakmai támogatás', sv: 'Professionellt stöd' }, text: { en: 'Connect with licensed therapists and mental health professionals who are ready to help you.', he: 'התחברו למטפלים מורשים ואנשי מקצוע בתחום בריאות הנפש.', de: 'Verbinden Sie sich mit lizenzierten Therapeuten.', es: 'Conéctese con terapeutas autorizados.', it: 'Connettiti con terapeuti autorizzati.', fr: 'Connectez-vous avec des thérapeutes agréés.', ar: 'تواصل مع المعالجين المرخصين.', ru: 'Свяжитесь с лицензированными терапевтами.', pt: 'Conecte-se com terapeutas licenciados.', zh: '与持证治疗师联系。', ja: '資格を持つセラピストとつながりましょう。', ko: '면허를 가진 치료사와 연결하세요.', nl: 'Maak contact met erkende therapeuten.', pl: 'Połącz się z licencjonowanymi terapeutami.', tr: 'Lisanslı terapistlerle bağlantı kurun.', el: 'Συνδεθείτε με αδειοδοτημένους θεραπευτές.', ro: 'Conectați-vă cu terapeuți autorizați.', hu: 'Kapcsolódjon engedéllyel rendelkező terapeutákhoz.', sv: 'Anslut med licensierade terapeuter.' } },
  { title: { en: 'AI-Powered Assistance', he: 'עזרה מבוססת AI', de: 'KI-gestützte Unterstützung', es: 'Asistencia impulsada por IA', it: 'Assistenza basata su IA', fr: 'Assistance alimentée par IA', ar: 'مساعدة مدعومة بالذكاء الاصطناعي', ru: 'Помощь на базе ИИ', pt: 'Assistência com IA', zh: 'AI驱动的帮助', ja: 'AIによるサポート', ko: 'AI 기반 지원', nl: 'AI-aangedreven hulp', pl: 'Pomoc wspierana przez AI', tr: 'Yapay Zeka Destekli Yardım', el: 'Βοήθεια με τεχνητή νοημοσύνη', ro: 'Asistență bazată pe IA', hu: 'AI-alapú segítség', sv: 'AI-driven hjälp' }, text: { en: 'Our advanced AI chatbot is available 24/7 to provide immediate support and guidance.', he: 'הצ\'אטבוט המתקדם שלנו זמין 24/7 לתמיכה מיידית.', de: 'Unser KI-Chatbot ist rund um die Uhr verfügbar.', es: 'Nuestro chatbot de IA está disponible 24/7.', it: 'Il nostro chatbot AI è disponibile 24/7.', fr: 'Notre chatbot IA est disponible 24h/24.', ar: 'روبوت المحادثة متاح على مدار الساعة.', ru: 'Наш ИИ-чатбот доступен круглосуточно.', pt: 'Nosso chatbot de IA está disponível 24/7.', zh: '我们的AI聊天机器人全天候提供支持。', ja: 'AIチャットボットが24時間サポートします。', ko: 'AI 챗봇이 24시간 지원을 제공합니다.', nl: 'Onze AI-chatbot is 24/7 beschikbaar.', pl: 'Nasz chatbot AI jest dostępny 24/7.', tr: 'AI sohbet robotumuz 7/24 kullanılabilir.', el: 'Το AI chatbot μας είναι διαθέσιμο 24/7.', ro: 'Chatbot-ul nostru AI este disponibil 24/7.', hu: 'AI chatbotunk a nap 24 órájában elérhető.', sv: 'Vår AI-chattbot är tillgänglig dygnet runt.' } },
  { title: { en: 'Community Support', he: 'תמיכה קהילתית', de: 'Gemeinschaftliche Unterstützung', es: 'Apoyo comunitario', it: 'Supporto della comunità', fr: 'Soutien communautaire', ar: 'دعم المجتمع', ru: 'Поддержка сообщества', pt: 'Apoio da comunidade', zh: '社区支持', ja: 'コミュニティサポート', ko: '커뮤니티 지원', nl: 'Gemeenschapsondersteuning', pl: 'Wsparcie społeczności', tr: 'Topluluk Desteği', el: 'Υποστήριξη κοινότητας', ro: 'Sprijin comunitar', hu: 'Közösségi támogatás', sv: 'Gemenskapsstöd' }, text: { en: 'Join our group sessions and connect with others who understand what you are going through.', he: 'הצטרפו למפגשים קבוצתיים והתחברו עם אחרים.', de: 'Nehmen Sie an Gruppensitzungen teil.', es: 'Únase a sesiones grupales.', it: 'Partecipa alle sessioni di gruppo.', fr: 'Rejoignez nos sessions de groupe.', ar: 'انضم إلى جلساتنا الجماعية.', ru: 'Присоединяйтесь к групповым сессиям.', pt: 'Participe de sessões em grupo.', zh: '加入我们的团体课程。', ja: 'グループセッションに参加しましょう。', ko: '그룹 세션에 참여하세요.', nl: 'Neem deel aan groepssessies.', pl: 'Dołącz do sesji grupowych.', tr: 'Grup oturumlarımıza katılın.', el: 'Συμμετέχετε στις ομαδικές συνεδρίες.', ro: 'Alăturați-vă sesiunilor de grup.', hu: 'Csatlakozzon csoportos foglalkozásainkhoz.', sv: 'Delta i våra gruppsessioner.' } },
  { title: { en: 'Video Consultations', he: 'ייעוץ בווידאו', de: 'Video-Beratungen', es: 'Consultas por video', it: 'Consulenze video', fr: 'Consultations vidéo', ar: 'استشارات فيديو', ru: 'Видеоконсультации', pt: 'Consultas por vídeo', zh: '视频咨询', ja: 'ビデオ相談', ko: '화상 상담', nl: 'Videoconsultaties', pl: 'Konsultacje wideo', tr: 'Video Danışmanlık', el: 'Βιντεοδιαβουλεύσεις', ro: 'Consultații video', hu: 'Videókonzultációk', sv: 'Videokonsultationer' }, text: { en: 'Schedule private video sessions with therapists from the comfort of your home.', he: 'קבעו פגישות וידאו פרטיות מהנוחות של הבית.', de: 'Planen Sie private Videositzungen.', es: 'Programe sesiones de video privadas.', it: 'Programma sessioni video private.', fr: 'Planifiez des séances vidéo privées.', ar: 'حدد مواعيد جلسات فيديو خاصة.', ru: 'Запланируйте частные видеосеансы.', pt: 'Agende sessões de vídeo privadas.', zh: '安排私人视频会话。', ja: 'プライベートビデオセッションを予約。', ko: '개인 화상 세션을 예약하세요.', nl: 'Plan privé videosessies.', pl: 'Zaplanuj prywatne sesje wideo.', tr: 'Özel video seansları planlayın.', el: 'Προγραμματίστε ιδιωτικές βιντεοσυνεδρίες.', ro: 'Programați sesiuni video private.', hu: 'Foglaljon privát videófoglalkozásokat.', sv: 'Boka privata videosessioner.' } },
  { title: { en: 'Safe and Confidential', he: 'בטוח וסודי', de: 'Sicher und vertraulich', es: 'Seguro y confidencial', it: 'Sicuro e confidenziale', fr: 'Sûr et confidentiel', ar: 'آمن وسري', ru: 'Безопасно и конфиденциально', pt: 'Seguro e confidencial', zh: '安全保密', ja: '安全で機密性の高い', ko: '안전하고 기밀 유지', nl: 'Veilig en vertrouwelijk', pl: 'Bezpieczne i poufne', tr: 'Güvenli ve Gizli', el: 'Ασφαλές και εμπιστευτικό', ro: 'Sigur și confidențial', hu: 'Biztonságos és bizalmas', sv: 'Säkert och konfidentiellt' }, text: { en: 'Your privacy is our priority. All conversations and data are encrypted and protected.', he: 'הפרטיות שלכם היא העדיפות שלנו. כל הנתונים מוצפנים.', de: 'Ihre Privatsphäre hat Priorität.', es: 'Su privacidad es nuestra prioridad.', it: 'La tua privacy è la nostra priorità.', fr: 'Votre vie privée est notre priorité.', ar: 'خصوصيتك هي أولويتنا.', ru: 'Ваша конфиденциальность — наш приоритет.', pt: 'Sua privacidade é nossa prioridade.', zh: '您的隐私是我们的首要任务。', ja: 'あなたのプライバシーは最優先事項です。', ko: '개인 정보 보호가 최우선입니다.', nl: 'Uw privacy is onze prioriteit.', pl: 'Twoja prywatność jest priorytetem.', tr: 'Gizliliğiniz önceliğimizdir.', el: 'Η ιδιωτικότητά σας είναι προτεραιότητα.', ro: 'Confidențialitatea dvs. este prioritatea noastră.', hu: 'Az adatvédelme a prioritásunk.', sv: 'Din integritet är vår prioritet.' } },
];

const faqItems = [
  { q: { en: 'What is Mentalica?', he: 'מה זה מנטליקה?', de: 'Was ist Mentalica?', es: '¿Qué es Mentalica?', it: "Cos'è Mentalica?", fr: "Qu'est-ce que Mentalica?", ar: 'ما هو مينتاليكا؟', ru: 'Что такое Менталика?', pt: 'O que é Mentalica?', zh: '什么是Mentalica？', ja: 'Mentalicaとは？', ko: 'Mentalica란?', nl: 'Wat is Mentalica?', pl: 'Czym jest Mentalica?', tr: 'Mentalica nedir?', el: 'Τι είναι το Mentalica;', ro: 'Ce este Mentalica?', hu: 'Mi a Mentalica?', sv: 'Vad är Mentalica?' }, a: { en: 'Mentalica is a comprehensive mental health support platform.', he: 'מנטליקה היא פלטפורמה לתמיכה בבריאות הנפש.', de: 'Mentalica ist eine Plattform für psychische Gesundheit.', es: 'Mentalica es una plataforma de salud mental.', it: 'Mentalica è una piattaforma di salute mentale.', fr: 'Mentalica est une plateforme de santé mentale.', ar: 'مينتاليكا هي منصة للصحة النفسية.', ru: 'Менталика — платформа психического здоровья.', pt: 'Mentalica é uma plataforma de saúde mental.', zh: 'Mentalica是心理健康支持平台。', ja: 'Mentalicaはメンタルヘルスプラットフォームです。', ko: 'Mentalica는 정신 건강 플랫폼입니다.', nl: 'Mentalica is een platform voor geestelijke gezondheid.', pl: 'Mentalica to platforma zdrowia psychicznego.', tr: 'Mentalica bir ruh sağlığı platformudur.', el: 'Το Mentalica είναι πλατφόρμα ψυχικής υγείας.', ro: 'Mentalica este o platformă de sănătate mintală.', hu: 'A Mentalica mentális egészségügyi platform.', sv: 'Mentalica är en plattform för psykisk hälsa.' } },
  { q: { en: 'Is my information confidential?', he: 'האם המידע שלי סודי?', de: 'Sind meine Daten vertraulich?', es: '¿Es confidencial mi información?', it: 'Le mie informazioni sono riservate?', fr: 'Mes informations sont-elles confidentielles?', ar: 'هل معلوماتي سرية؟', ru: 'Моя информация конфиденциальна?', pt: 'Minhas informações são confidenciais?', zh: '我的信息保密吗？', ja: '私の情報は機密ですか？', ko: '내 정보는 기밀인가요?', nl: 'Is mijn informatie vertrouwelijk?', pl: 'Czy moje informacje są poufne?', tr: 'Bilgilerim gizli mi?', el: 'Είναι οι πληροφορίες μου εμπιστευτικές;', ro: 'Informațiile mele sunt confidențiale?', hu: 'Bizalmasak az adataim?', sv: 'Är min information konfidentiell?' }, a: { en: 'Yes, we use industry-standard encryption to protect all data.', he: 'כן, אנו משתמשים בהצפנה להגנה על כל הנתונים.', de: 'Ja, wir verwenden Verschlüsselung.', es: 'Sí, usamos cifrado estándar.', it: 'Sì, utilizziamo crittografia standard.', fr: 'Oui, nous utilisons un cryptage standard.', ar: 'نعم، نستخدم تشفيرًا قياسيًا.', ru: 'Да, мы используем стандартное шифрование.', pt: 'Sim, usamos criptografia padrão.', zh: '是的，我们使用标准加密。', ja: 'はい、標準暗号化を使用しています。', ko: '예, 표준 암호화를 사용합니다.', nl: 'Ja, we gebruiken standaard encryptie.', pl: 'Tak, stosujemy standardowe szyfrowanie.', tr: 'Evet, standart şifreleme kullanıyoruz.', el: 'Ναι, χρησιμοποιούμε τυπική κρυπτογράφηση.', ro: 'Da, folosim criptare standard.', hu: 'Igen, szabványos titkosítást használunk.', sv: 'Ja, vi använder standardkryptering.' } },
  { q: { en: 'How do I get started?', he: 'איך מתחילים?', de: 'Wie fange ich an?', es: '¿Cómo empiezo?', it: 'Come inizio?', fr: 'Comment commencer?', ar: 'كيف أبدأ؟', ru: 'Как начать?', pt: 'Como começo?', zh: '如何开始？', ja: '始め方は？', ko: '어떻게 시작하나요?', nl: 'Hoe begin ik?', pl: 'Jak zacząć?', tr: 'Nasıl başlarım?', el: 'Πώς ξεκινάω;', ro: 'Cum încep?', hu: 'Hogyan kezdjek?', sv: 'Hur börjar jag?' }, a: { en: 'Create an account and start chatting with our AI immediately.', he: 'צרו חשבון והתחילו לשוחח עם ה-AI שלנו.', de: 'Erstellen Sie ein Konto und chatten Sie sofort.', es: 'Cree una cuenta y empiece a chatear.', it: 'Crea un account e inizia a chattare.', fr: 'Créez un compte et commencez à discuter.', ar: 'أنشئ حسابًا وابدأ الدردشة.', ru: 'Создайте аккаунт и начните общаться.', pt: 'Crie uma conta e comece a conversar.', zh: '创建账户并开始聊天。', ja: 'アカウントを作成してチャットを開始。', ko: '계정을 만들고 채팅을 시작하세요.', nl: 'Maak een account en begin met chatten.', pl: 'Utwórz konto i zacznij rozmawiać.', tr: 'Hesap oluşturun ve sohbet etmeye başlayın.', el: 'Δημιουργήστε λογαριασμό και αρχίστε να συνομιλείτε.', ro: 'Creați un cont și începeți să discutați.', hu: 'Hozzon létre fiókot és kezdjen csevegni.', sv: 'Skapa ett konto och börja chatta.' } },
  { q: { en: 'Are therapists licensed?', he: 'האם המטפלים מורשים?', de: 'Sind Therapeuten lizenziert?', es: '¿Los terapeutas tienen licencia?', it: 'I terapeuti sono autorizzati?', fr: 'Les thérapeutes sont-ils agréés?', ar: 'هل المعالجون مرخصون؟', ru: 'Терапевты лицензированы?', pt: 'Os terapeutas são licenciados?', zh: '治疗师有执照吗？', ja: 'セラピストは資格を持っていますか？', ko: '치료사는 면허가 있나요?', nl: 'Zijn therapeuten gelicentieerd?', pl: 'Czy terapeuci są licencjonowani?', tr: 'Terapistler lisanslı mı?', el: 'Οι θεραπευτές είναι αδειοδοτημένοι;', ro: 'Terapeuții sunt autorizați?', hu: 'A terapeuták engedélyezettek?', sv: 'Är terapeuter licensierade?' }, a: { en: 'Yes, all therapists are licensed professionals with verified credentials.', he: 'כן, כל המטפלים הם אנשי מקצוע מורשים.', de: 'Ja, alle Therapeuten sind lizenzierte Fachleute.', es: 'Sí, todos los terapeutas son profesionales con licencia.', it: 'Sì, tutti i terapeuti sono professionisti autorizzati.', fr: 'Oui, tous les thérapeutes sont des professionnels agréés.', ar: 'نعم، جميع المعالجين محترفون مرخصون.', ru: 'Да, все терапевты — лицензированные специалисты.', pt: 'Sim, todos os terapeutas são profissionais licenciados.', zh: '是的，所有治疗师都是持证专业人员。', ja: 'はい、すべてのセラピストは資格を持つ専門家です。', ko: '예, 모든 치료사는 자격을 갖춘 전문가입니다.', nl: 'Ja, alle therapeuten zijn erkende professionals.', pl: 'Tak, wszyscy terapeuci są licencjonowanymi specjalistami.', tr: 'Evet, tüm terapistler lisanslı profesyonellerdir.', el: 'Ναι, όλοι οι θεραπευτές είναι αδειοδοτημένοι επαγγελματίες.', ro: 'Da, toți terapeuții sunt profesioniști autorizați.', hu: 'Igen, minden terapeuta engedéllyel rendelkező szakember.', sv: 'Ja, alla terapeuter är licensierade yrkesverksamma.' } },
  { q: { en: 'What is the AI chatbot?', he: 'מהו הצ\'אטבוט AI?', de: 'Was ist der KI-Chatbot?', es: '¿Qué es el chatbot de IA?', it: "Cos'è il chatbot IA?", fr: "Qu'est-ce que le chatbot IA?", ar: 'ما هو روبوت الذكاء الاصطناعي؟', ru: 'Что такое ИИ-чатбот?', pt: 'O que é o chatbot de IA?', zh: '什么是AI聊天机器人？', ja: 'AIチャットボットとは？', ko: 'AI 챗봇이란?', nl: 'Wat is de AI-chatbot?', pl: 'Co to jest chatbot AI?', tr: 'AI sohbet robotu nedir?', el: 'Τι είναι το AI chatbot;', ro: 'Ce este chatbot-ul AI?', hu: 'Mi az AI chatbot?', sv: 'Vad är AI-chattbotten?' }, a: { en: 'Our AI chatbot provides supportive conversations 24/7.', he: 'הצ\'אטבוט שלנו מספק שיחות תומכות 24/7.', de: 'Unser KI-Chatbot bietet unterstützende Gespräche 24/7.', es: 'Nuestro chatbot de IA proporciona conversaciones de apoyo 24/7.', it: 'Il nostro chatbot IA fornisce conversazioni di supporto 24/7.', fr: 'Notre chatbot IA fournit des conversations de soutien 24h/24.', ar: 'روبوت المحادثة يوفر محادثات داعمة على مدار الساعة.', ru: 'Наш ИИ-чатбот обеспечивает поддерживающие беседы 24/7.', pt: 'Nosso chatbot de IA fornece conversas de apoio 24/7.', zh: '我们的AI聊天机器人提供24/7支持性对话。', ja: 'AIチャットボットは24時間サポート対話を提供します。', ko: 'AI 챗봇은 24시간 지원 대화를 제공합니다.', nl: 'Onze AI-chatbot biedt ondersteunende gesprekken 24/7.', pl: 'Nasz chatbot AI zapewnia wspierające rozmowy 24/7.', tr: 'AI sohbet robotumuz 7/24 destekleyici konuşmalar sağlar.', el: 'Το AI chatbot μας παρέχει υποστηρικτικές συνομιλίες 24/7.', ro: 'Chatbot-ul nostru AI oferă conversații de sprijin 24/7.', hu: 'AI chatbotunk 24 órában támogató beszélgetéseket biztosít.', sv: 'Vår AI-chattbot ger stödjande samtal dygnet runt.' } },
  { q: { en: 'How much does it cost?', he: 'כמה זה עולה?', de: 'Wie viel kostet es?', es: '¿Cuánto cuesta?', it: 'Quanto costa?', fr: 'Combien ça coûte?', ar: 'كم يكلف؟', ru: 'Сколько это стоит?', pt: 'Quanto custa?', zh: '费用是多少？', ja: '料金はいくらですか？', ko: '비용이 얼마인가요?', nl: 'Hoeveel kost het?', pl: 'Ile to kosztuje?', tr: 'Ne kadara mal olur?', el: 'Πόσο κοστίζει;', ro: 'Cât costă?', hu: 'Mennyibe kerül?', sv: 'Hur mycket kostar det?' }, a: { en: 'We offer various plans including a free tier with AI chat access.', he: 'אנו מציעים תוכניות שונות כולל רמה חינמית.', de: 'Wir bieten verschiedene Pläne an.', es: 'Ofrecemos varios planes.', it: 'Offriamo vari piani.', fr: 'Nous offrons différents plans.', ar: 'نحن نقدم خططًا مختلفة.', ru: 'Мы предлагаем различные планы.', pt: 'Oferecemos vários planos.', zh: '我们提供各种计划。', ja: '様々なプランを提供しています。', ko: '다양한 요금제를 제공합니다.', nl: 'We bieden verschillende plannen aan.', pl: 'Oferujemy różne plany.', tr: 'Çeşitli planlar sunuyoruz.', el: 'Προσφέρουμε διάφορα πακέτα.', ro: 'Oferim diverse planuri.', hu: 'Különböző csomagokat kínálunk.', sv: 'Vi erbjuder olika planer.' } },
  { q: { en: 'Can I cancel anytime?', he: 'האם אפשר לבטל בכל עת?', de: 'Kann ich jederzeit kündigen?', es: '¿Puedo cancelar cuando quiera?', it: 'Posso annullare in qualsiasi momento?', fr: 'Puis-je annuler à tout moment?', ar: 'هل يمكنني الإلغاء في أي وقت؟', ru: 'Могу ли я отменить в любое время?', pt: 'Posso cancelar a qualquer momento?', zh: '我可以随时取消吗？', ja: 'いつでもキャンセルできますか？', ko: '언제든지 취소할 수 있나요?', nl: 'Kan ik op elk moment opzeggen?', pl: 'Czy mogę anulować w dowolnym momencie?', tr: 'İstediğim zaman iptal edebilir miyim?', el: 'Μπορώ να ακυρώσω οποτεδήποτε;', ro: 'Pot anula oricând?', hu: 'Bármikor lemondhatom?', sv: 'Kan jag avbryta när som helst?' }, a: { en: 'Yes, you can cancel your subscription at any time.', he: 'כן, אתה יכול לבטל את המנוי בכל עת.', de: 'Ja, Sie können jederzeit kündigen.', es: 'Sí, puede cancelar en cualquier momento.', it: 'Sì, puoi annullare in qualsiasi momento.', fr: 'Oui, vous pouvez annuler à tout moment.', ar: 'نعم، يمكنك الإلغاء في أي وقت.', ru: 'Да, вы можете отменить в любое время.', pt: 'Sim, você pode cancelar a qualquer momento.', zh: '是的，您可以随时取消。', ja: 'はい、いつでもキャンセルできます。', ko: '예, 언제든지 취소할 수 있습니다.', nl: 'Ja, u kunt op elk moment opzeggen.', pl: 'Tak, możesz anulować w dowolnym momencie.', tr: 'Evet, istediğiniz zaman iptal edebilirsiniz.', el: 'Ναι, μπορείτε να ακυρώσετε οποτεδήποτε.', ro: 'Da, puteți anula oricând.', hu: 'Igen, bármikor lemondhatja.', sv: 'Ja, du kan avbryta när som helst.' } },
  { q: { en: 'What are group sessions?', he: 'מהם מפגשים קבוצתיים?', de: 'Was sind Gruppensitzungen?', es: '¿Qué son las sesiones grupales?', it: 'Cosa sono le sessioni di gruppo?', fr: 'Que sont les sessions de groupe?', ar: 'ما هي الجلسات الجماعية؟', ru: 'Что такое групповые сессии?', pt: 'O que são sessões em grupo?', zh: '什么是团体课程？', ja: 'グループセッションとは？', ko: '그룹 세션이란?', nl: 'Wat zijn groepssessies?', pl: 'Czym są sesje grupowe?', tr: 'Grup seansları nedir?', el: 'Τι είναι οι ομαδικές συνεδρίες;', ro: 'Ce sunt sesiunile de grup?', hu: 'Mik a csoportos foglalkozások?', sv: 'Vad är gruppsessioner?' }, a: { en: 'Group sessions are moderated discussions in a safe environment.', he: 'מפגשים קבוצתיים הם דיונים מונחים בסביבה בטוחה.', de: 'Gruppensitzungen sind moderierte Diskussionen.', es: 'Las sesiones grupales son discusiones moderadas.', it: 'Le sessioni di gruppo sono discussioni moderate.', fr: 'Les sessions de groupe sont des discussions modérées.', ar: 'الجلسات الجماعية هي مناقشات يتم الإشراف عليها.', ru: 'Групповые сессии — это модерируемые обс����ждения.', pt: 'Sessões em grupo são discussões moderadas.', zh: '团体课程是有主持的讨论。', ja: 'グループセッションは司会付きディスカッションです。', ko: '그룹 세션은 중재된 토론입니다.', nl: 'Groepssessies zijn gemodereerde discussies.', pl: 'Sesje grupowe to moderowane dyskusje.', tr: 'Grup seansları yönetilen tartışmalardır.', el: 'Οι ομαδικές συνεδρίες είναι συντονισμένες συζητήσεις.', ro: 'Sesiunile de grup sunt discuții moderate.', hu: 'A csoportos foglalkozások moderált beszélgetések.', sv: 'Gruppsessioner är modererade diskussioner.' } },
  { q: { en: 'How do video consultations work?', he: 'איך עובדות פגישות וידאו?', de: 'Wie funktionieren Video-Beratungen?', es: '¿Cómo funcionan las consultas por video?', it: 'Come funzionano le consulenze video?', fr: 'Comment fonctionnent les consultations vidéo?', ar: 'كيف تعمل استشارات الفيديو؟', ru: 'Как работают видеоконсультации?', pt: 'Como funcionam as consultas por vídeo?', zh: '视频咨询如何运作？', ja: 'ビデオ相談はどのように機能しますか？', ko: '화상 상담은 어떻게 진행되나요?', nl: 'Hoe werken videoconsultaties?', pl: 'Jak działają konsultacje wideo?', tr: 'Video danışmanlık nasıl çalışır?', el: 'Πώς λειτουργούν οι βιντεοδιαβουλεύσεις;', ro: 'Cum funcționează consultațiile video?', hu: 'Hogyan működnek a videókonzultációk?', sv: 'Hur fungerar videokonsultationer?' }, a: { en: 'Schedule a video session with any available therapist through our platform.', he: 'קבעו פגישת וידאו עם מטפל זמין דרך הפלטפורמה.', de: 'Planen Sie eine Videositzung mit einem Therapeuten.', es: 'Programe una sesión de video con un terapeuta.', it: 'Programma una sessione video con un terapeuta.', fr: 'Planifiez une session vidéo avec un thérapeute.', ar: 'حدد موعد جلسة فيديو مع معالج.', ru: 'Запланируйте видеосеанс с терапевтом.', pt: 'Agende uma sessão de vídeo com um terapeuta.', zh: '与治疗师安排视频会话。', ja: 'セラピストとビデオセッションを予約。', ko: '치료사와 화상 세션을 예약하세요.', nl: 'Plan een videosessie met een therapeut.', pl: 'Zaplanuj sesję wideo z terapeutą.', tr: 'Bir terapistle video seansı planlayın.', el: 'Προγραμματίστε μια βιντεοσυνεδρία με έναν θεραπευτή.', ro: 'Programați o sesiune video cu un terapeut.', hu: 'Foglaljon videófoglalkozást egy terapeutával.', sv: 'Boka en videosession med en terapeut.' } },
  { q: { en: 'Is there a mobile app?', he: 'האם יש אפליקציה לנייד?', de: 'Gibt es eine mobile App?', es: '¿Hay una aplicación móvil?', it: "C'è un'app mobile?", fr: 'Y a-t-il une application mobile?', ar: 'هل يوجد تطبيق جوال؟', ru: 'Есть ли мобильное приложение?', pt: 'Existe um aplicativo móvel?', zh: '有移动应用程序吗？', ja: 'モバイルアプリはありますか？', ko: '모바일 앱이 있나요?', nl: 'Is er een mobiele app?', pl: 'Czy jest aplikacja mobilna?', tr: 'Mobil uygulama var mı?', el: 'Υπάρχει εφαρμογή για κινητά;', ro: 'Există o aplicație mobilă?', hu: 'Van mobilalkalmazás?', sv: 'Finns det en mobilapp?' }, a: { en: 'Our website is fully responsive. Native apps are coming soon.', he: 'האתר שלנו מותאם לחלוטין. אפליקציות יגיעו בקרוב.', de: 'Unsere Website ist vollständig responsiv.', es: 'Nuestro sitio es totalmente responsivo.', it: 'Il nostro sito è completamente responsive.', fr: 'Notre site est entièrement responsive.', ar: 'موقعنا متجاوب تمامًا.', ru: 'Наш сайт полностью адаптивен.', pt: 'Nosso site é totalmente responsivo.', zh: '我们的网站完全响应式。', ja: 'ウェブサイトは完全にレスポンシブです。', ko: '웹사이트는 완전히 반응형입니다.', nl: 'Onze website is volledig responsief.', pl: 'Nasza strona jest w pełni responsywna.', tr: 'Web sitemiz tamamen duyarlıdır.', el: 'Η ιστοσελίδα μας είναι πλήρως ανταποκρινόμενη.', ro: 'Site-ul nostru este complet responsive.', hu: 'Weboldalunk teljesen reszponzív.', sv: 'Vår webbplats är helt responsiv.' } },
  { q: { en: 'What languages are supported?', he: 'אילו שפות נתמכות?', de: 'Welche Sprachen werden unterstützt?', es: '¿Qué idiomas se admiten?', it: 'Quali lingue sono supportate?', fr: 'Quelles langues sont prises en charge?', ar: 'ما هي اللغات المدعومة؟', ru: 'Какие языки поддерживаются?', pt: 'Quais idiomas são suportados?', zh: '支持哪些语言？', ja: 'どの言語がサポートされています���？', ko: '어떤 언어가 지원되나요?', nl: 'Welke talen worden ondersteund?', pl: 'Jakie języki są obsługiwane?', tr: 'Hangi diller destekleniyor?', el: 'Ποιες γλώσσες υποστηρίζονται;', ro: 'Ce limbi sunt acceptate?', hu: 'Milyen nyelveket támogatnak?', sv: 'Vilka språk stöds?' }, a: { en: 'We support 19 languages including English, Hebrew, German, Spanish, and more.', he: 'אנו תומכים ב-19 שפות כולל אנגלית, עברית, גרמנית ועוד.', de: 'Wir unterstützen 19 Sprachen.', es: 'Admitimos 19 idiomas.', it: 'Supportiamo 19 lingue.', fr: 'Nous prenons en charge 19 langues.', ar: 'نحن ندعم 19 لغة.', ru: 'Мы поддерживаем 19 языков.', pt: 'Suportamos 19 idiomas.', zh: '我们支持19种语言。', ja: '19の言語をサポートしています。', ko: '19개 언어를 지원합니다.', nl: 'We ondersteunen 19 talen.', pl: 'Obsługujemy 19 języków.', tr: '19 dili destekliyoruz.', el: 'Υποστηρίζουμε 19 γλώσσες.', ro: 'Acceptăm 19 limbi.', hu: '19 nyelvet támogatunk.', sv: 'Vi stöder 19 språk.' } },
  { q: { en: 'Is there emergency support?', he: 'האם יש תמיכה בחירום?', de: 'Gibt es Notfallunterstützung?', es: '¿Hay soporte de emergencia?', it: "C'è supporto di emergenza?", fr: "Y a-t-il un support d'urgence?", ar: 'هل يوجد دعم طوارئ؟', ru: 'Есть ли экстренная поддержка?', pt: 'Existe suporte de emergência?', zh: '有紧急支持吗？', ja: '緊急サポートはありますか？', ko: '긴급 지원이 있나요?', nl: 'Is er noodhulp?', pl: 'Czy jest pomoc w nagłych wypadkach?', tr: 'Acil destek var mı?', el: 'Υπάρχει υποστήριξη έκτακτης ανάγκης;', ro: 'Există suport de urgență?', hu: 'Van sürgősségi támogatás?', sv: 'Finns det akutstöd?' }, a: { en: 'For emergencies, please contact your local emergency services.', he: 'למקרי חירום, אנא צרו קשר עם שירותי החירום המקומיים.', de: 'Bei Notfällen wenden Sie sich an lokale Notdienste.', es: 'Para emergencias, contacte a los servicios locales.', it: 'Per emergenze, contattare i servizi locali.', fr: 'Pour les urgences, contactez les services locaux.', ar: 'للطوارئ، اتصل بخدمات الطوارئ المحلية.', ru: 'При чрезвычайных ситуациях обращайтесь в местные службы.', pt: 'Para emergências, contate os serviços locais.', zh: '如遇紧急情况，请联系当地急救服务。', ja: '緊急時は地域の緊急サービスにご連絡ください。', ko: '응급 상황시 지역 응급 서비스에 연락하세요.', nl: 'Neem bij noodgevallen contact op met lokale hulpdiensten.', pl: 'W nagłych wypadkach skontaktuj się z lokalnymi służbami.', tr: 'Acil durumlar için yerel acil servislere başvurun.', el: 'Για έκτακτες ανάγκες, επικοινωνήστε με τοπικές υπηρεσίες.', ro: 'Pentru urgențe, contactați serviciile locale.', hu: 'Vészhelyzet esetén forduljon a helyi szolgálatokhoz.', sv: 'Vid nödsituationer, kontakta lokala räddningstjänster.' } },
  { q: { en: 'How do I contact support?', he: 'איך יוצרים קשר עם התמיכה?', de: 'Wie kontaktiere ich den Support?', es: '¿Cómo contacto al soporte?', it: 'Come contatto il supporto?', fr: 'Comment contacter le support?', ar: 'كيف أتواصل مع الدعم؟', ru: 'Как связаться со службой поддержки?', pt: 'Como entro em contato com o suporte?', zh: '如何联系支持？', ja: 'サポートに連絡するには？', ko: '지원팀에 어떻게 연락하나요?', nl: 'Hoe neem ik contact op met ondersteuning?', pl: 'Jak skontaktować się z pomocą?', tr: 'Destekle nasıl iletişime geçebilirim?', el: 'Πώς επικοινωνώ με την υποστήριξη;', ro: 'Cum contactez suportul?', hu: 'Hogyan lépjek kapcsolatba a támogatással?', sv: 'Hur kontaktar jag supporten?' }, a: { en: 'You can reach our support team through the Contact Us page.', he: 'אתה יכול לפנות לצוות התמיכה דרך דף צור קשר.', de: 'Sie können unser Support-Team über die Kontaktseite erreichen.', es: 'Puede comunicarse con nuestro equipo a través de la página de contacto.', it: 'Puoi contattare il nostro team tramite la pagina Contattaci.', fr: 'Vous pouvez joindre notre équipe via la page Contact.', ar: 'يمكنك الوصول إلى فريق الدعم من خلال صفحة اتصل بنا.', ru: 'Вы можете связаться с нашей поддержкой через страницу Контакты.', pt: 'Você pode entrar em contato através da página Contato.', zh: '您可以通过联系我们页面联系支持团队。', ja: 'お問い合わせページからサポートチームに連絡できます。', ko: '문의하기 페이지를 통해 지원팀에 연락할 수 있습니다.', nl: 'U kunt ons supportteam bereiken via de contactpagina.', pl: 'Możesz skontaktować się z nami przez stronę Kontakt.', tr: 'Destek ekibimize İletişim sayfası üzerinden ulaşabilirsiniz.', el: 'Μπορείτε να επικοινωνήσετε μέσω της σελίδας Επικοινωνία.', ro: 'Puteți contacta echipa prin pagina de Contact.', hu: 'Támogatási csapatunkat a Kapcsolat oldalon érheti el.', sv: 'Du kan nå vårt supportteam via kontaktsidan.' } },
  { q: { en: 'Can I switch therapists?', he: 'האם אפשר להחליף מטפלים?', de: 'Kann ich den Therapeuten wechseln?', es: '¿Puedo cambiar de terapeuta?', it: 'Posso cambiare terapeuta?', fr: 'Puis-je changer de thérapeute?', ar: 'هل يمكنني تغيير المعالجين؟', ru: 'Могу ли я сменить терапевта?', pt: 'Posso trocar de terapeuta?', zh: '我可以换治疗师吗？', ja: 'セラピストを変更できますか？', ko: '치료사를 바꿀 수 있나요?', nl: 'Kan ik van therapeut wisselen?', pl: 'Czy mogę zmienić terapeutę?', tr: 'Terapist değiştirebilir miyim?', el: 'Μπορώ να αλλάξω θεραπευτή;', ro: 'Pot schimba terapeutul?', hu: 'Válthatok terapeutát?', sv: 'Kan jag byta terapeut?' }, a: { en: 'Yes, you can switch therapists at any time.', he: 'כן, אתה יכול להחליף מטפלים בכל עת.', de: 'Ja, Sie können jederzeit den Therapeuten wechseln.', es: 'Sí, puede cambiar de terapeuta en cualquier momento.', it: 'Sì, puoi cambiare terapeuta in qualsiasi momento.', fr: 'Oui, vous pouvez changer de thérapeute à tout moment.', ar: 'نعم، يمكنك تغيير المعالج في أي وقت.', ru: 'Да, вы можете сменить терапевта в любое время.', pt: 'Sim, você pode trocar de terapeuta a qualquer momento.', zh: '是的，您可以随时更换治疗师。', ja: 'はい、いつでもセラピストを変更できます。', ko: '예, 언제든지 치료사를 바꿀 수 있습니다.', nl: 'Ja, u kunt op elk moment van therapeut wisselen.', pl: 'Tak, możesz zmienić terapeutę w dowolnym momencie.', tr: 'Evet, istediğiniz zaman terapist değiştirebilirsiniz.', el: 'Ναι, μπορείτε να αλλάξετε θεραπευτή οποτεδήποτε.', ro: 'Da, puteți schimba terapeutul oricând.', hu: 'Igen, bármikor válthat terapeutát.', sv: 'Ja, du kan byta terapeut när som helst.' } },
  { q: { en: 'How secure is the platform?', he: 'כמה הפלטפורמה מאובטחת?', de: 'Wie sicher ist die Plattform?', es: '¿Qué tan segura es la plataforma?', it: 'Quanto è sicura la piattaforma?', fr: 'La plateforme est-elle sécurisée?', ar: 'ما مدى أمان المنصة؟', ru: 'Насколько безопасна платформа?', pt: 'Quão segura é a plataforma?', zh: '平台有多安全？', ja: 'プラットフォームはどれくらい安全ですか？', ko: '플랫폼은 얼마나 안전한가요?', nl: 'Hoe veilig is het platform?', pl: 'Jak bezpieczna jest platforma?', tr: 'Platform ne kadar güvenli?', el: 'Πόσο ασφαλής είναι η πλατφόρμα;', ro: 'Cât de sigură este platforma?', hu: 'Mennyire biztonságos a platform?', sv: 'Hur säker är plattformen?' }, a: { en: 'We use bank-level encryption and secure servers to protect your data.', he: 'אנו משתמשים בהצפנה ברמת בנק ושרתים מאובטחים.', de: 'Wir verwenden Verschlüsselung auf Bankenniveau.', es: 'Utilizamos cifrado de nivel bancario.', it: 'Utilizziamo crittografia di livello bancario.', fr: 'Nous utilisons un cryptage de niveau bancaire.', ar: 'نستخدم تشفيرًا بمستوى البنوك.', ru: 'Мы используем шифрование банковского уровня.', pt: 'Usamos criptografia de nível bancário.', zh: '我们使用银行级加密来保护您的数据。', ja: '銀行レベルの暗号化を使用しています。', ko: '은행 수준의 암호화를 사용합니다.', nl: 'We gebruiken encryptie op bankniveau.', pl: 'Używamy szyfrowania na poziomie bankowym.', tr: 'Banka düzeyinde şifreleme kullanıyoruz.', el: 'Χρησιμοποιούμε κρυπτογράφηση τραπεζικού επιπέδου.', ro: 'Folosim criptare la nivel bancar.', hu: 'Banki szintű titkosítást használunk.', sv: 'Vi använder kryptering på banknivå.' } },
];

export default function Home() {
  const localeContext = useLocale();
  const lang = (localeContext?.locale && languages.some((l) => l.code === localeContext.locale))
    ? (localeContext.locale as LangCode)
    : 'en';
  const setLang = localeContext?.setLocale;
  const [showRules, setShowRules] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const changeLang = (code: LangCode) => {
    setLang?.(code);
  };

  const isRTL = languages.find(l => l.code === lang)?.rtl || false;
  const currentLangName = languages.find(l => l.code === lang)?.name || 'English';

  const menuItems = [
    { key: 'about', href: '#about' },
    { key: 'faq', href: '#faq' },
    { key: 'chatbot', href: '#' },
    { key: 'groupChat', href: '/whatsapp-group' },
    { key: 'videoChat', href: '#' },
    { key: 'therapists', href: '/therapist' },
    { key: 'aiChat', href: '#' },
    { key: 'contactUs', href: '#' },
    { key: 'admin', href: '/admin' },
    
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-primary">
            {t.headline[lang]}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => {
              const navClass = 'px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors';
              // Use <a> for /therapist to force full page load (different Next.js app on VPS)
              if (item.href === '/therapist' || item.href === '/admin' || item.href === '/whatsapp-group') {
                return (
                  <a key={item.key} href={item.href} className={navClass}>
                    {t[item.key][lang]}
                  </a>
                );
              }
              return (
                <Link key={item.key} href={item.href} className={navClass}>
                  {t[item.key][lang]}
                </Link>
              );
            })}
          </nav>

          {/* Language Selector - Always Visible */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentLangName}</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto">
                {languages.map((language) => (
                  <DropdownMenuItem
                    key={language.code}
                    onClick={() => changeLang(language.code)}
                    className={lang === language.code ? 'bg-accent' : ''}
                  >
                    {language.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side={isRTL ? 'left' : 'right'} className="w-72">
                  <VisuallyHidden>
                    <SheetTitle>Navigation menu</SheetTitle>
                  </VisuallyHidden>
                  <nav className="flex flex-col gap-2 mt-8">
                    {menuItems.map((item) => {
                      const navClass = 'px-3 py-2 text-sm hover:bg-accent rounded-md';
                      const closeMenu = () => setMobileMenuOpen(false);
                      // Same as desktop: full document navigation — these paths are other Next apps behind nginx.
                      if (
                        item.href === '/therapist' ||
                        item.href === '/admin' ||
                        item.href === '/whatsapp-group'
                      ) {
                        return (
                          <a key={item.key} href={item.href} onClick={closeMenu} className={navClass}>
                            {t[item.key][lang]}
                          </a>
                        );
                      }
                      return (
                        <Link key={item.key} href={item.href} onClick={closeMenu} className={navClass}>
                          {t[item.key][lang]}
                        </Link>
                      );
                    })}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-2">
              {t.headline[lang]}
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-foreground mb-4 text-balance">
              {t.tagline[lang]}
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-2 text-balance">
              {t.subheadline[lang]}
            </p>
            <p className="text-xl md:text-2xl font-medium text-primary mb-8 text-balance">
              {t.resilience[lang]}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base text-white" style={{ backgroundColor: '#8E39A9' }} asChild>
                <a href="/user">{t.getStarted[lang]}</a>
              </Button>
              <Button size="lg" variant="outline" className="text-base">
                {t.learnMore[lang]}
              </Button>
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section id="about" className="py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-8">
              {contentRows.map((row, index) => (
                <div key={index} className="grid md:grid-cols-2 gap-8 items-center">
                  {index % 2 === 0 ? (
                    <>
                      <div className="space-y-4">
                        <h3 className="text-2xl font-semibold">{row.title[lang]}</h3>
                        <p className="text-muted-foreground leading-relaxed">{row.text[lang]}</p>
                      </div>
                      <div className="bg-muted rounded-lg aspect-video flex items-center justify-center">
                        <Image src="/placeholder.svg?height=300&width=400" alt="" width={400} height={300} className="rounded-lg object-cover" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-muted rounded-lg aspect-video flex items-center justify-center md:order-1">
                        <Image src="/placeholder.svg?height=300&width=400" alt="" width={400} height={300} className="rounded-lg object-cover" />
                      </div>
                      <div className="space-y-4 md:order-2">
                        <h3 className="text-2xl font-semibold">{row.title[lang]}</h3>
                        <p className="text-muted-foreground leading-relaxed">{row.text[lang]}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-8">{t.faq[lang]}</h2>
            <Accordion type="single" collapsible className="space-y-2">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-background rounded-lg border px-4">
                  <AccordionTrigger className="text-left hover:no-underline">
                    {item.q[lang]}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.a[lang]}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Dialog open={showRules} onOpenChange={setShowRules}>
              <DialogTrigger asChild>
                <Button variant="link" className="text-muted-foreground p-0 h-auto">
                  {t.websiteRules[lang]}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t.websiteRules[lang]}</DialogTitle>
                  <DialogDescription id="rules-description" className="sr-only">
                    Website rules and guidelines for users and therapists
                  </DialogDescription>
                </DialogHeader>
                <div className="text-sm text-muted-foreground space-y-4">
                  <p>1. Be respectful to all users and therapists.</p>
                  <p>2. Maintain confidentiality of group sessions.</p>
                  <p>3. Do not share personal identifying information publicly.</p>
                  <p>4. Report any inappropriate behavior immediately.</p>
                  <p>5. Follow therapist guidelines during sessions.</p>
                </div>
              </DialogContent>
            </Dialog>
            <p className="text-sm text-muted-foreground text-center md:text-right max-w-2xl">
              {t.disclaimer[lang]}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
