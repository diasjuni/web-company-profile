import { LucideIcon } from "lucide-react";
// Baris import { TeamMember } telah dihapus agar tidak bentrok

export type Language = 'ID' | 'EN';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  Icon: LucideIcon;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  image: string;
  year: string;
}

export interface NavItem {
  label: string;
  id: string; // Changed href to id for internal navigation
  hasDropdown?: boolean;
  subItems?: { label: string; id: string }[];
  programItems?: ProgramItem[];
}

export interface ArticleItem {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}

export interface ClientItem {
  id: number;
  name: string;
  logoUrl: string;
}

// Interface TeamMember ini yang akan digunakan
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

// Data Team Terbaru (Berdasarkan Struktur Organisasi PT Kediri Intermedia Pers)
export const teamMembers: TeamMember[] = [
  // --- PIMPINAN & GENERAL MANAGER ---
  { id: 1, name: "Kurniawan Muhammad", role: "Direktur", imageUrl: "public/images/pak kurniawan.jpg" },
  { id: 2, name: "Chafid Suyuti", role: "General Manager", imageUrl: "public/images/Chafid 1.JPG" },

  // --- MANAGER ---
  { id: 3, name: "Heri Muda Setiawan", role: "Reliya Nugraini", imageUrl: "/public/images/Heri Muda 3.JPG" },
  { id: 5, name: "Mahfud", role: "Pimpinan Redaksi", imageUrl: "/public/images/Mahfud 8.JPG" },
  { id: 6, name: "Puspitorini Dian Hartanti", role: "Manager Offprint", imageUrl: "/public/images/Dian H. 10.JPG" },
  { id: 7, name: "M.Sahrul Mubarok", role: "Manager Pracetak", imageUrl: "/public/images/Sahrul 2.JPG" },
  { id: 8, name: "Moh Arif Hanafi", role: "Manager SDM & Umum", imageUrl: "/public/images/Hanafi 6.JPG" },

  // --- DIVISI STAFF PEMASARAN ---
  { id: 9, name: "Ibnul Awwalin", role: "Staf Pemasaran", imageUrl: "public/images/Ibnu 6.JPG" },
  { id: 10, name: "Imas", role: "Staf Pemasaran", imageUrl: "public/images/Imas.JPG" },
  { id: 11, name: "Endro Purwito", role: "Staf Pemasaran", imageUrl: "public/images/Endro 5.JPG" },

  // --- DIVISI KEUANGAN ---
  { id: 15, name: "IIn", role: "Staf Keuangan", imageUrl: "public/images/IIn .JPG" },
  { id: 16, name: "Ardianto Sigit Pramono", role: "Staf Keuangan", imageUrl: "public/images/Sigit 5.JPG" },
  { id: 17, name: "Yusi Ratna Pudyanti", role: "Staf Keuangan", imageUrl: "public/images/Yussy R. 4.JPG" },
  { id: 18, name: "Dillia Yuli Harti", role: "Staf Keuangan", imageUrl: "public/images/Delia 1.JPG" },
  { id: 19, name: "Bagus Cho Cho Ady Jianto", role: "Staf Keuangan", imageUrl: "public/images/Choco 3.JPG" },

  // --- DIVISI IKLAN ---
  { id: 21, name: "Efi Susanti", role: "Staf Iklan", imageUrl: "public/images/Evi 2.JPG" },
  { id: 22, name: "Elna Binti Malikah", role: "Staf Iklan", imageUrl: "public/images/" },
  { id: 23, name: "Syaikhu Aliya Rahman", role: "Staf Iklan", imageUrl: "public/images/Syaikhu 6.JPG" },

  // --- DIVISI REDAKTUR PELAKSANA ---
  { id: 24, name: "Sri Utami", role: "Redaktur Pelaksana", imageUrl: "public/images/" },
  
  // --- DIVISI REDAKTUR OFFPRINT ---
  { id: 25, name: "Duwi Auzail Wasitoh", role: "Staf Offprint", imageUrl: "public/images/Duwi Auzil 6.JPG" },
  { id: 26, name: "Arif Miftaqhul Huda", role: "Staf Offprint", imageUrl: "public/images/Arif Event 2.JPG" },
  
  // --- DIVISI PRACETAK ---
  { id: 27, name: "Nakula Agi Sada", role: "Staf Pracetak", imageUrl: "public/images/Agik 6.JPG" },
  { id: 28, name: "Dedi Nurhamsyah", role: "Staf Pracetak", imageUrl: "public/images/Dedi N. 4.JPG" },
  
  // --- DIVISI STAF UMUM ---
  { id: 24, name: "Putut Cinde Pawukir", role: "Staf Umum", imageUrl: "public/images/Putut 4.JPG" },
  { id: 25, name: "Nurhadi", role: "Staf Umum", imageUrl: "public/images/" },
  { id: 26, name: "Agus Teguh Prasetyo", role: "Staf Umum", imageUrl: "public/images/Agus 5.JPG" },
  { id: 27, name: "Hariono", role: "Staf Umum", imageUrl: "public/images/Hari 5.JPG" },
  { id: 28, name: "Hadi Sujatmiko", role: "Staf Umum & IT", imageUrl: "public/images/Miko 4.JPG" },

  // --- DIVISI SOPIR EKSPEDISI ---
  { id: 29, name: "Abdul Rohman", role: "Staf Umum", imageUrl: "public/images/" },
  
  // --- DIVISI KASIR ---
  { id: 30, name: "Zumrotus Sholikah Dwi Hartutik", role: "Kasir", imageUrl: "public/images/" },
  
  // --- DIVISI AE IKLAN ---
  { id: 31, name: "Muchamad Mashadi", role: "AE Iklan", imageUrl: "public/images/Mashadi 6.JPG" },
  { id: 32, name: "Mohammad Basid Alharis", role: "AE Iklan", imageUrl: "public/images/Basid 4.JPG" },
  { id: 33, name: "Mahisa Ayu Kusuma Wardani", role: "AE Iklan", imageUrl: "public/images/Mahisa Ayu 6.JPG" },
  { id: 34, name: "Syahrul Andry Wahyudi", role: "AE Iklan", imageUrl: "public/images/Andry 8.JPG" },

  // --- DIVISI REDAKTUR ---
  { id: 35, name: "Anwar Bahar Basalamah", role: "Redaktur", imageUrl: "public/images/" },

  // --- DIVISI REPORTER ---
  { id: 36, name: "Rekian", role: "Reporter", imageUrl: "public/images/Rekian 4.JPG" },
  { id: 37, name: "Andhika Attar Anindita", role: "Reporter", imageUrl: "public/images/Attar 7.JPG" },
  { id: 38, name: "Habibah Anisa Muktiara", role: "Reporter", imageUrl: "public/images/" },
  { id: 39, name: "Karen Wibi Hariyanto", role: "Reporter", imageUrl: "public/images/Karen 5.JPG" },
  { id: 40, name: "Ilmidza Amalia Nadzira", role: "Reporter", imageUrl: "public/images/" },
  { id: 41, name: "M. Asad Muhamiyus Sidqi", role: "Reporter", imageUrl: "public/images/Asad 5.JPG" },
  { id: 42, name: "Emilia Susanti", role: "Reporter", imageUrl: "public/images/Emil 6.JPG" },
  { id: 43, name: "Ayu Ismawati", role: "Reporter", imageUrl: "public/images/Ayu Ismawati 4.JPG" },
  { id: 44, name: "Novanda Nirwana", role: "Reporter", imageUrl: "public/images/Nova 3.JPG" },
  { id: 45, name: "Hilda Nurmala Risani", role: "Reporter", imageUrl: "public/images/Hilda 3.JPG" },


  // --- DIVISI LAYOUTER ---
  { id: 46, name: "Radyan Fahmi Asshidqi", role: "Layouter", imageUrl: "public/images/Fahmi 3.JPG" },

  // --- DIVISI ILUSTRATOR ---
  { id: 47, name: "Afrizal Saiful Mahbub", role: "Ilustrator", imageUrl: "public/images/Rizal 6.JPG" },
  
  // --- DIVISI FO ---
  { id: 48, name: "Gustin Elvira", role: "FO", imageUrl: "public/images/" },

  // --- DIVISI FOTOGRAFER ---
  { id: 49, name: "Wahyu Adji Febrianto", role: "Fotografer", imageUrl: "public/images/Adji 3.JPG" },
  
  // --- DIVISI KONTEN ONLINE ---
  { id: 50, name: "Jahuar Yohanis", role: "Staf Konten Online", imageUrl: "public/images/" },
  { id: 51, name: "Mohammad Afwan", role: "Staf Konten Online", imageUrl: "public/images/Afwan 4.JPG" },
  { id: 52, name: "Rekhanatul Imbadiyah", role: "Staf Konten Online", imageUrl: "public/images/Zie 4.JPG" },
  { id: 53, name: "Shinta Nurma Ababil", role: "Staf Konten Online", imageUrl: "public/images/Shinta 4.JPG" },
  { id: 54, name: "Ahmad Ziidni Ar Rizk", role: "Staf Konten Online", imageUrl: "public/images/Amin 5.JPG" },
  { id: 54, name: "Firman", role: "Staf Konten Online", imageUrl: "public/images/Firman 5.JPG" },

];