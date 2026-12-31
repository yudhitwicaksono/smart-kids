export type IslamTopic =
  | 'rukun-islam'
  | 'rukun-iman'
  | 'malaikat'
  | 'doa-harian'
  | 'kisah-nabi'
  | 'campuran';

export interface IslamQuestion {
  id: string;
  topic: Exclude<IslamTopic, 'campuran'>;
  question: string;
  options: string[];
  answer: string;
  hint: string;
  explanation: string;
}

export const ISLAM_QUESTIONS: IslamQuestion[] = [
  // === RUKUN ISLAM (10 Soal) ===
  {
    id: 'ri-1',
    topic: 'rukun-islam',
    question: 'Ada berapa jumlah Rukun Islam?',
    options: ['4', '5', '6', '7'],
    answer: '5',
    hint: 'Jumlahnya sama dengan jari di satu tangan kita.',
    explanation: 'Rukun Islam ada 5: Syahadat, Shalat, Zakat, Puasa, dan Haji.',
  },
  {
    id: 'ri-2',
    topic: 'rukun-islam',
    question: 'Apa Rukun Islam yang pertama?',
    options: ['Shalat', 'Puasa', 'Syahadat', 'Zakat'],
    answer: 'Syahadat',
    hint: 'Ucapan kesaksian bahwa tiada Tuhan selain Allah.',
    explanation: 'Rukun Islam pertama adalah mengucapkan dua kalimat Syahadat.',
  },
  {
    id: 'ri-3',
    topic: 'rukun-islam',
    question: 'Berapa kali umat Islam wajib melaksanakan shalat dalam sehari semalam?',
    options: ['3 kali', '4 kali', '5 kali', '6 kali'],
    answer: '5 kali',
    hint: 'Subuh, Dzuhur, Ashar, Maghrib, dan Isya.',
    explanation: 'Shalat wajib ada 5 waktu dalam sehari semalam.',
  },
  {
    id: 'ri-4',
    topic: 'rukun-islam',
    question: 'Di bulan apa umat Islam wajib berpuasa selama sebulan penuh?',
    options: ['Syawal', 'Ramadhan', 'Muharram', 'Rajab'],
    answer: 'Ramadhan',
    hint: 'Bulan suci sebelum Hari Raya Idul Fitri.',
    explanation: 'Puasa wajib dilaksanakan di bulan suci Ramadhan.',
  },
  {
    id: 'ri-5',
    topic: 'rukun-islam',
    question: 'Berbagi sebagian harta kepada orang yang membutuhkan disebut...',
    options: ['Zakat', 'Puasa', 'Haji', 'Syahadat'],
    answer: 'Zakat',
    hint: 'Rukun Islam yang ketiga.',
    explanation: 'Zakat membersihkan harta kita dan membantu saudara yang membutuhkan.',
  },
  {
    id: 'ri-6',
    topic: 'rukun-islam',
    question: 'Rukun Islam kelima adalah menunaikan ibadah Haji ke kota...',
    options: ['Madinah', 'Makkah', 'Kairo', 'Jakarta'],
    answer: 'Makkah',
    hint: 'Kota tempat berdirinya Ka’bah.',
    explanation: 'Ibadah Haji dilaksanakan di Tanah Suci Makkah bagi yang mampu.',
  },
  {
    id: 'ri-7',
    topic: 'rukun-islam',
    question: 'Shalat wajib yang dilakukan saat matahari terbit fajar (pagi hari) adalah...',
    options: ['Subuh', 'Dzuhur', 'Ashar', 'Isya'],
    answer: 'Subuh',
    hint: 'Jumlah rakaatnya hanya 2 rakaat.',
    explanation: 'Shalat Subuh terdiri dari 2 rakaat dan dikerjakan di pagi hari.',
  },
  {
    id: 'ri-8',
    topic: 'rukun-islam',
    question: 'Sebelum melaksanakan shalat, kita harus bersuci dengan cara...',
    options: ['Makan', 'Wudhu', 'Tidur', 'Berlari'],
    answer: 'Wudhu',
    hint: 'Membasuh muka, tangan, kepala, dan kaki dengan air bersih.',
    explanation: 'Wudhu membuat kita bersih dan suci sebelum menghadap Allah dalam shalat.',
  },
  {
    id: 'ri-9',
    topic: 'rukun-islam',
    question: 'Shalat wajib yang jumlahnya 3 rakaat adalah shalat...',
    options: ['Subuh', 'Dzuhur', 'Maghrib', 'Isya'],
    answer: 'Maghrib',
    hint: 'Dikerjakan tepat setelah matahari terbenam.',
    explanation: 'Shalat Maghrib berjumlah 3 rakaat dan dikerjakan saat senja.',
  },
  {
    id: 'ri-10',
    topic: 'rukun-islam',
    question: 'Arah kiblat umat Islam saat shalat menghadap ke...',
    options: ['Ka’bah', 'Gunung', 'Laut', 'Matahari'],
    answer: 'Ka’bah',
    hint: 'Bangunan berbentuk kubus hitam di Masjidil Haram.',
    explanation: 'Semua umat Islam di dunia menghadap ke Ka’bah saat shalat.',
  },

  // === RUKUN IMAN (10 Soal) ===
  {
    id: 'rim-1',
    topic: 'rukun-iman',
    question: 'Ada berapa jumlah Rukun Iman?',
    options: ['4', '5', '6', '10'],
    answer: '6',
    hint: 'Lebih banyak satu dari Rukun Islam.',
    explanation: 'Rukun Iman ada 6: Iman kepada Allah, Malaikat, Kitab, Rasul, Hari Kiamat, dan Qada & Qadar.',
  },
  {
    id: 'rim-2',
    topic: 'rukun-iman',
    question: 'Rukun Iman yang pertama adalah percaya kepada...',
    options: ['Malaikat', 'Allah SWT', 'Kitab', 'Rasul'],
    answer: 'Allah SWT',
    hint: 'Tuhan pencipta alam semesta.',
    explanation: 'Iman kepada Allah SWT adalah dasar utama keimanan seorang Muslim.',
  },
  {
    id: 'rim-3',
    topic: 'rukun-iman',
    question: 'Kitab suci yang diturunkan kepada Nabi Muhammad SAW adalah...',
    options: ['Taurat', 'Zabur', 'Injil', 'Al-Qur’an'],
    answer: 'Al-Qur’an',
    hint: 'Kitab suci yang biasa kita baca dan mengaji.',
    explanation: 'Al-Qur’an adalah kitab suci terakhir dan pedoman hidup umat Islam.',
  },
  {
    id: 'rim-4',
    topic: 'rukun-iman',
    question: 'Berapa jumlah Nabi dan Rasul yang wajib kita ketahui namanya?',
    options: ['10', '15', '25', '50'],
    answer: '25',
    hint: 'Dimulai dari Nabi Adam AS sampai Nabi Muhammad SAW.',
    explanation: 'Ada 25 Nabi dan Rasul yang wajib kita imani dan ketahui kisahnya.',
  },
  {
    id: 'rim-5',
    topic: 'rukun-iman',
    question: 'Siapakah Nabi pertama yang diciptakan oleh Allah SWT?',
    options: ['Nabi Nuh AS', 'Nabi Adam AS', 'Nabi Musa AS', 'Nabi Ibrahim AS'],
    answer: 'Nabi Adam AS',
    hint: 'Namanya berawalan huruf A.',
    explanation: 'Nabi Adam AS adalah manusia sekaligus nabi pertama di muka bumi.',
  },
  {
    id: 'rim-6',
    topic: 'rukun-iman',
    question: 'Siapakah Nabi dan Rasul terakhir yang diutus Allah SWT?',
    options: ['Nabi Isa AS', 'Nabi Daud AS', 'Nabi Muhammad SAW', 'Nabi Yusuf AS'],
    answer: 'Nabi Muhammad SAW',
    hint: 'Nabi yang menerima wahyu Al-Qur’an.',
    explanation: 'Nabi Muhammad SAW adalah penutup para nabi (Khatamul Anbiya).',
  },
  {
    id: 'rim-7',
    topic: 'rukun-iman',
    question: 'Rukun Iman yang kelima adalah percaya kepada...',
    options: ['Hari Kiamat', 'Malaikat', 'Kitab', 'Rasul'],
    answer: 'Hari Kiamat',
    hint: 'Hari berakhirnya kehidupan dunia.',
    explanation: 'Kita percaya akan datangnya Hari Akhir (Kiamat) sebagai hari pembalasan amal.',
  },
  {
    id: 'rim-8',
    topic: 'rukun-iman',
    question: 'Kitab Taurat diturunkan kepada Nabi...',
    options: ['Nabi Musa AS', 'Nabi Daud AS', 'Nabi Isa AS', 'Nabi Nuh AS'],
    answer: 'Nabi Musa AS',
    hint: 'Nabi yang memiliki mukjizat tongkat membelah laut.',
    explanation: 'Kitab Taurat diturunkan Allah SWT kepada Nabi Musa AS.',
  },
  {
    id: 'rim-9',
    topic: 'rukun-iman',
    question: 'Kitab Zabur diturunkan kepada Nabi...',
    options: ['Nabi Ibrahim AS', 'Nabi Daud AS', 'Nabi Musa AS', 'Nabi Ismail AS'],
    answer: 'Nabi Daud AS',
    hint: 'Nabi yang dikenal memiliki suara sangat merdu.',
    explanation: 'Kitab Zabur diturunkan kepada Nabi Daud AS.',
  },
  {
    id: 'rim-10',
    topic: 'rukun-iman',
    question: 'Rukun Iman keenam adalah percaya kepada takdir baik dan buruk, yang disebut...',
    options: ['Qada dan Qadar', 'Zakat dan Infaq', 'Syahadat', 'Wudhu'],
    answer: 'Qada dan Qadar',
    hint: 'Ketetapan Allah SWT yang diawali huruf Q.',
    explanation: 'Beriman kepada Qada dan Qadar mengajarkan kita selalu bersyukur dan sabar.',
  },

  // === MALAIKAT & TUGASNYA (10 Soal) ===
  {
    id: 'm-1',
    topic: 'malaikat',
    question: 'Dari apakah Allah SWT menciptakan malaikat?',
    options: ['Tanah', 'Api', 'Cahaya (Nur)', 'Air'],
    answer: 'Cahaya (Nur)',
    hint: 'Sesuatu yang sangat terang dan suci.',
    explanation: 'Malaikat diciptakan dari cahaya dan selalu taat kepada perintah Allah SWT.',
  },
  {
    id: 'm-2',
    topic: 'malaikat',
    question: 'Ada berapa jumlah malaikat yang wajib kita ketahui namanya?',
    options: ['5', '10', '15', '25'],
    answer: '10',
    hint: 'Jumlahnya sama dengan jari kedua tangan kita.',
    explanation: 'Ada 10 malaikat utama yang wajib kita ketahui nama beserta tugasnya.',
  },
  {
    id: 'm-3',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas menyampaikan wahyu kepada para Nabi adalah...',
    options: ['Jibril', 'Mikail', 'Israfil', 'Izrail'],
    answer: 'Jibril',
    hint: 'Malaikat yang menyampaikan Al-Qur’an kepada Nabi Muhammad SAW.',
    explanation: 'Malaikat Jibril bertugas menyampaikan wahyu dari Allah SWT kepada para rasul.',
  },
  {
    id: 'm-4',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas membagikan rezeki dan menurunkan hujan adalah...',
    options: ['Jibril', 'Mikail', 'Raqib', 'Malik'],
    answer: 'Mikail',
    hint: 'Namanya berawalan huruf M dan berakhiran L.',
    explanation: 'Malaikat Mikail bertugas mengatur rezeki serta menurunkan hujan atas izin Allah.',
  },
  {
    id: 'm-5',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas meniup sangkakala pada Hari Kiamat adalah...',
    options: ['Israfil', 'Izrail', 'Munkar', 'Ridwan'],
    answer: 'Israfil',
    hint: 'Namanya mirip dengan Izrail, tapi berawalan Isra-.',
    explanation: 'Malaikat Israfil bertugas meniup terompet sangkakala saat Hari Kiamat tiba.',
  },
  {
    id: 'm-6',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas mencabut nyawa makhluk hidup adalah...',
    options: ['Israfil', 'Izrail', 'Atid', 'Malik'],
    answer: 'Izrail',
    hint: 'Dikenal juga sebagai Malakul Maut.',
    explanation: 'Malaikat Izrail bertugas mencabut nyawa setiap makhluk sesuai takdir Allah.',
  },
  {
    id: 'm-7',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas mencatat amal baik manusia adalah...',
    options: ['Raqib', 'Atid', 'Munkar', 'Nakir'],
    answer: 'Raqib',
    hint: 'Berada di sebelah kanan kita.',
    explanation: 'Malaikat Raqib mencatat setiap perbuatan baik yang kita lakukan.',
  },
  {
    id: 'm-8',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas mencatat amal buruk manusia adalah...',
    options: ['Raqib', 'Atid', 'Jibril', 'Ridwan'],
    answer: 'Atid',
    hint: 'Pasangan dari Malaikat Raqib.',
    explanation: 'Malaikat Atid mencatat amal buruk, karena itu kita harus selalu berbuat baik.',
  },
  {
    id: 'm-9',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas menjaga pintu Surga adalah...',
    options: ['Malik', 'Ridwan', 'Mikail', 'Nakir'],
    answer: 'Ridwan',
    hint: 'Namanya berawalan huruf R.',
    explanation: 'Malaikat Ridwan adalah penjaga pintu Surga yang ramah kepada penghuni surga.',
  },
  {
    id: 'm-10',
    topic: 'malaikat',
    question: 'Malaikat yang bertugas menjaga pintu Neraka adalah...',
    options: ['Ridwan', 'Malik', 'Munkar', 'Israfil'],
    answer: 'Malik',
    hint: 'Namanya berawalan huruf M.',
    explanation: 'Malaikat Malik bertugas menjaga pintu Neraka dengan tegas atas perintah Allah.',
  },

  // === DOA HARIAN (6 Soal) ===
  {
    id: 'dh-1',
    topic: 'doa-harian',
    question: 'Sebelum mulai makan dan minum, kita sebaiknya membaca...',
    options: ['Bismillah', 'Alhamdulillah', 'Subhanallah', 'Innalillahi'],
    answer: 'Bismillah',
    hint: 'Artinya: Dengan menyebut nama Allah.',
    explanation: 'Membaca Bismillah sebelum makan membuat makanan kita menjadi berkah.',
  },
  {
    id: 'dh-2',
    topic: 'doa-harian',
    question: 'Setelah selesai makan, kalimat syukur yang kita ucapkan adalah...',
    options: ['Astaghfirullah', 'Alhamdulillah', 'Allahu Akbar', 'Masya Allah'],
    answer: 'Alhamdulillah',
    hint: 'Artinya: Segala puji bagi Allah.',
    explanation: 'Alhamdulillah adalah ucapan syukur atas rezeki makanan yang Allah berikan.',
  },
  {
    id: 'dh-3',
    topic: 'doa-harian',
    question: 'Doa "Bismika Allahumma ahyaa wa bismika amuut" dibaca ketika hendak...',
    options: ['Makan', 'Tidur', 'Belajar', 'Masuk masjid'],
    answer: 'Tidur',
    hint: 'Dibaca di malam hari sebelum memejamkan mata.',
    explanation: 'Membaca doa sebelum tidur membuat kita dilindungi Allah sepanjang malam.',
  },
  {
    id: 'dh-4',
    topic: 'doa-harian',
    question: 'Doa "Rabbi zidnii ‘ilman warzuqnii fahman" adalah doa sebelum...',
    options: ['Tidur', 'Bepergian', 'Belajar', 'Mandi'],
    answer: 'Belajar',
    hint: 'Artinya memohon tambahan ilmu dan pemahaman.',
    explanation: 'Sebelum belajar, kita memohon kepada Allah agar diberi ilmu yang bermanfaat dan mudah paham.',
  },
  {
    id: 'dh-5',
    topic: 'doa-harian',
    question: 'Ketika bersin, kita dianjurkan mengucapkan...',
    options: ['Alhamdulillah', 'Subhanallah', 'Bismillah', 'Allahu Akbar'],
    answer: 'Alhamdulillah',
    hint: 'Ucapan syukur yang sama seperti setelah makan.',
    explanation: 'Saat bersin kita membaca Alhamdulillah, dan teman yang mendengar menjawab Yarhamukallah.',
  },
  {
    id: 'dh-6',
    topic: 'doa-harian',
    question: 'Doa "Rabbighfirlii waliwaalidayya warhamhumaa..." adalah doa untuk...',
    options: ['Teman', 'Kedua Orang Tua', 'Guru', 'Tetangga'],
    answer: 'Kedua Orang Tua',
    hint: 'Mendoakan Ayah dan Ibu yang merawat kita sejak kecil.',
    explanation: 'Anak yang sholeh selalu mendoakan kedua orang tuanya setiap hari agar disayangi Allah.',
  },

  // === KISAH 25 NABI (6 Soal) ===
  {
    id: 'kn-1',
    topic: 'kisah-nabi',
    question: 'Nabi yang membuat kapal sangat besar untuk menyelamatkan umatnya dari banjir adalah...',
    options: ['Nabi Nuh AS', 'Nabi Musa AS', 'Nabi Daud AS', 'Nabi Yunus AS'],
    answer: 'Nabi Nuh AS',
    hint: 'Namanya terdiri dari 3 huruf.',
    explanation: 'Nabi Nuh AS sangat sabar berdakwah dan membuat bahtera besar atas perintah Allah SWT.',
  },
  {
    id: 'kn-2',
    topic: 'kisah-nabi',
    question: 'Nabi yang memiliki mukjizat tidak hangus saat dibakar oleh Raja Namrud adalah...',
    options: ['Nabi Ismail AS', 'Nabi Ibrahim AS', 'Nabi Yusuf AS', 'Nabi Sulaiman AS'],
    answer: 'Nabi Ibrahim AS',
    hint: 'Ayah dari Nabi Ismail AS.',
    explanation: 'Atas izin Allah, api yang membakar Nabi Ibrahim AS berubah menjadi dingin dan menyelamatkan.',
  },
  {
    id: 'kn-3',
    topic: 'kisah-nabi',
    question: 'Nabi yang pernah ditelan ikan paus besar namun selamat karena terus berdoa adalah...',
    options: ['Nabi Yunus AS', 'Nabi Musa AS', 'Nabi Isa AS', 'Nabi Ayub AS'],
    answer: 'Nabi Yunus AS',
    hint: 'Namanya berawalan huruf Y.',
    explanation: 'Di dalam perut ikan, Nabi Yunus AS terus berzikir memohon ampun hingga Allah menyelamatkannya.',
  },
  {
    id: 'kn-4',
    topic: 'kisah-nabi',
    question: 'Nabi yang diberi mukjizat oleh Allah bisa berbicara dengan hewan dan jin adalah...',
    options: ['Nabi Daud AS', 'Nabi Sulaiman AS', 'Nabi Yusuf AS', 'Nabi Yahya AS'],
    answer: 'Nabi Sulaiman AS',
    hint: 'Nabi yang juga dikenal sebagai raja yang sangat bijaksana.',
    explanation: 'Nabi Sulaiman AS bisa memahami bahasa semut dan burung, namun tetap rendah hati.',
  },
  {
    id: 'kn-5',
    topic: 'kisah-nabi',
    question: 'Nabi yang memiliki mukjizat tongkat dapat membelah Laut Merah adalah...',
    options: ['Nabi Musa AS', 'Nabi Harun AS', 'Nabi Nuh AS', 'Nabi Ibrahim AS'],
    answer: 'Nabi Musa AS',
    hint: 'Nabi yang menghadapi Raja Fir’aun.',
    explanation: 'Allah menolong Nabi Musa AS dan kaumnya dengan membelah Laut Merah menggunakan tongkatnya.',
  },
  {
    id: 'kn-6',
    topic: 'kisah-nabi',
    question: 'Siapakah Nabi yang mendapat gelar Al-Amin (yang dapat dipercaya) karena kejujurannya?',
    options: ['Nabi Adam AS', 'Nabi Isa AS', 'Nabi Muhammad SAW', 'Nabi Idris AS'],
    answer: 'Nabi Muhammad SAW',
    hint: 'Nabi terakhir dan teladan seluruh umat Islam.',
    explanation: 'Sejak muda, Nabi Muhammad SAW selalu jujur dan amanah sehingga dijuluki Al-Amin.',
  },
];

export function getIslamSessionQuestions(topic: IslamTopic, count = 10): IslamQuestion[] {
  const pool =
    topic === 'campuran'
      ? [...ISLAM_QUESTIONS]
      : ISLAM_QUESTIONS.filter((q) => q.topic === topic);

  // Acak urutan soal (Fisher-Yates)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(count, pool.length));
}
