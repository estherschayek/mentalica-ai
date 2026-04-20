import type { Language } from "./translations";

export type UserStatus = "inGroups" | "inPersonal" | "onWaiting" | "nonActive";

export interface User {
  id: string;
  days: number;
  fullName: string;
  gender: "male" | "female" | "other";
  age: number;
  language: Language;
  email: string;
  phone: string;
  profileScore: number;
  status: UserStatus;
}

export const mockUsers: User[] = [
  { id: "USR-001", days: 12, fullName: "John Smith", gender: "male", age: 28, language: "en", email: "john.smith@email.com", phone: "+1 555-0123", profileScore: 85, status: "inGroups" },
  { id: "USR-002", days: 5, fullName: "Sarah Cohen", gender: "female", age: 34, language: "he", email: "sarah.c@email.com", phone: "+972 50-1234567", profileScore: 92, status: "inPersonal" },
  { id: "USR-003", days: 23, fullName: "Hans Mueller", gender: "male", age: 45, language: "de", email: "h.mueller@email.de", phone: "+49 170 1234567", profileScore: 78, status: "onWaiting" },
  { id: "USR-004", days: 8, fullName: "Maria Garcia", gender: "female", age: 29, language: "es", email: "maria.g@email.es", phone: "+34 612 345 678", profileScore: 88, status: "inGroups" },
  { id: "USR-005", days: 15, fullName: "Marco Rossi", gender: "male", age: 52, language: "it", email: "m.rossi@email.it", phone: "+39 333 1234567", profileScore: 71, status: "nonActive" },
  { id: "USR-006", days: 3, fullName: "Sophie Martin", gender: "female", age: 31, language: "fr", email: "sophie.m@email.fr", phone: "+33 6 12 34 56 78", profileScore: 95, status: "inPersonal" },
  { id: "USR-007", days: 19, fullName: "Ahmed Hassan", gender: "male", age: 38, language: "ar", email: "a.hassan@email.ae", phone: "+971 50 123 4567", profileScore: 82, status: "onWaiting" },
  { id: "USR-008", days: 7, fullName: "Olga Petrova", gender: "female", age: 26, language: "ru", email: "olga.p@email.ru", phone: "+7 916 123 4567", profileScore: 89, status: "inGroups" },
  { id: "USR-009", days: 11, fullName: "Carlos Silva", gender: "male", age: 41, language: "pt", email: "carlos.s@email.pt", phone: "+351 912 345 678", profileScore: 76, status: "onWaiting" },
  { id: "USR-010", days: 28, fullName: "Wei Zhang", gender: "female", age: 33, language: "zh", email: "wei.z@email.cn", phone: "+86 138 1234 5678", profileScore: 91, status: "inPersonal" },
  { id: "USR-011", days: 4, fullName: "Yuki Tanaka", gender: "female", age: 27, language: "ja", email: "y.tanaka@email.jp", phone: "+81 90 1234 5678", profileScore: 87, status: "inGroups" },
  { id: "USR-012", days: 16, fullName: "Min-jun Kim", gender: "male", age: 35, language: "ko", email: "minjun.k@email.kr", phone: "+82 10 1234 5678", profileScore: 79, status: "nonActive" },
  { id: "USR-013", days: 9, fullName: "Jan de Vries", gender: "male", age: 48, language: "nl", email: "j.devries@email.nl", phone: "+31 6 12345678", profileScore: 84, status: "onWaiting" },
  { id: "USR-014", days: 21, fullName: "Anna Kowalski", gender: "female", age: 30, language: "pl", email: "anna.k@email.pl", phone: "+48 512 345 678", profileScore: 93, status: "inPersonal" },
  { id: "USR-015", days: 6, fullName: "Mehmet Yilmaz", gender: "male", age: 36, language: "tr", email: "m.yilmaz@email.tr", phone: "+90 532 123 4567", profileScore: 81, status: "inGroups" },
  { id: "USR-016", days: 14, fullName: "Elena Papadopoulos", gender: "female", age: 42, language: "el", email: "elena.p@email.gr", phone: "+30 697 123 4567", profileScore: 77, status: "onWaiting" },
  { id: "USR-017", days: 2, fullName: "Ion Popescu", gender: "male", age: 25, language: "ro", email: "ion.p@email.ro", phone: "+40 722 123 456", profileScore: 90, status: "inGroups" },
  { id: "USR-018", days: 25, fullName: "Eva Nagy", gender: "female", age: 39, language: "hu", email: "eva.n@email.hu", phone: "+36 20 123 4567", profileScore: 74, status: "nonActive" },
  { id: "USR-019", days: 10, fullName: "Erik Lindqvist", gender: "male", age: 44, language: "sv", email: "erik.l@email.se", phone: "+46 70 123 4567", profileScore: 86, status: "inPersonal" },
  { id: "USR-020", days: 18, fullName: "Fatima Ahmadi", gender: "female", age: 32, language: "fa", email: "fatima.a@email.ir", phone: "+98 912 123 4567", profileScore: 88, status: "onWaiting" },
  { id: "USR-021", days: 30, fullName: "Alex Jordan", gender: "other", age: 23, language: "en", email: "alex.j@email.com", phone: "+1 555-0456", profileScore: 72, status: "onWaiting" },
  { id: "USR-022", days: 1, fullName: "Lena Schneider", gender: "female", age: 55, language: "de", email: "l.schneider@email.de", phone: "+49 151 1234567", profileScore: 96, status: "inGroups" },
  { id: "USR-023", days: 22, fullName: "David Levi", gender: "male", age: 37, language: "he", email: "david.l@email.co.il", phone: "+972 54-1234567", profileScore: 83, status: "inPersonal" },
  { id: "USR-024", days: 13, fullName: "Camille Dubois", gender: "other", age: 29, language: "fr", email: "c.dubois@email.fr", phone: "+33 7 12 34 56 78", profileScore: 80, status: "onWaiting" },
  { id: "USR-025", days: 45, fullName: "Michael Brown", gender: "male", age: 51, language: "en", email: "m.brown@email.com", phone: "+1 555-0789", profileScore: 65, status: "nonActive" },
  { id: "USR-026", days: 33, fullName: "Noa Ben-David", gender: "female", age: 24, language: "he", email: "noa.bd@email.co.il", phone: "+972 52-9876543", profileScore: 94, status: "inGroups" },
  { id: "USR-027", days: 67, fullName: "Klaus Weber", gender: "male", age: 62, language: "de", email: "k.weber@email.de", phone: "+49 160 9876543", profileScore: 58, status: "nonActive" },
  { id: "USR-028", days: 41, fullName: "Isabella Rodriguez", gender: "female", age: 33, language: "es", email: "isabella.r@email.es", phone: "+34 678 901 234", profileScore: 87, status: "inPersonal" },
  { id: "USR-029", days: 52, fullName: "Giuseppe Bianchi", gender: "male", age: 47, language: "it", email: "g.bianchi@email.it", phone: "+39 347 9876543", profileScore: 73, status: "onWaiting" },
  { id: "USR-030", days: 38, fullName: "Layla Al-Rashid", gender: "female", age: 28, language: "ar", email: "layla.r@email.ae", phone: "+971 55 987 6543", profileScore: 91, status: "inGroups" },
];
