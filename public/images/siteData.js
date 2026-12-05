// =====================================================================
//  BARCHA MA'LUMOTLAR SHU YERDA. Matn, havola va rasmlarni shu fayldan
//  o'zgartiring — komponentlarga tegish shart emas.
// =====================================================================
const img = (name) => `${import.meta.env.BASE_URL}images/${name}`

export const person = {
  name: 'AXADOV ABDULBOSIT',
  roles: ['Professional Barista', 'Coffee Specialist', 'Coffee Consultant'],
  footerRole: 'Barista | Coffee Specialist | Coffee Consultant',
  headline: "Coffee is not just a drink, it's a culture.",
  intro:
    "Men Specialty Coffee, espresso ekstraksiyasi, latte art va brewing bo'yicha amaliy tajribaga ega baristaman. Kofe madaniyatini rivojlantirish va barlarni premium darajaga olib chiqishga yordam beraman.",
  // ⬇️ Rasmni almashtirish: public/images/hero.jpg qo'ying va shu yerda nomini yozing
  heroImage: img('hero.jpg'),
  aboutImage: img('about.jpg'),
}

export const links = {
  instagram: 'https://www.instagram.com/abdulbosit_ahadov?bqrl=aXk0OG41NGgxOXF6',
  // ⬇️ Telegram havolasi tayyor bo'lganda shu yerga yozing. Masalan: 'https://t.me/username'
  // Bo'sh qoldirilsa tugma "Tez orada" holatida ko'rinadi.
  telegram: '',
}

export const nav = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'services', label: 'Xizmatlar' },
  { id: 'about', label: 'Men haqimda' },
  { id: 'projects', label: 'Loyihalar' },
  { id: 'contact', label: 'Aloqa' },
]

export const stats = [
  { value: 3, suffix: '+', label: 'YILLIK TAJRIBA' },
  { value: 4, suffix: '+', label: 'YIRIK LOYIHA' },
]

export const services = [
  {
    icon: 'setup',
    title: 'BAR SETUP FROM ZERO',
    text: "Barni 0 dan tashkil qilish. Kerakli jihozlarni tanlash, ish jarayonlarini yo'lga qo'yish va barni professional darajaga olib chiqish.",
  },
  {
    icon: 'menu',
    title: 'MENU DEVELOPMENT',
    text: "Kofe va boshqa ichimliklar uchun yangi menyu ishlab chiqish. Yangi ichimliklar yaratish va retseptlarni shakllantirish.",
  },
  {
    icon: 'quality',
    title: 'QUALITY CONTROL',
    text: "Ichimliklar sifati, espresso ekstraksiyasi, mahsulotlar va bar ish jarayonlari sifatini nazorat qilish.",
  },
  {
    icon: 'consulting',
    title: 'COFFEE BUSINESS CONSULTING',
    text: "Kofe biznesi bo'yicha professional maslahatlar. Kafe va coffee shop faoliyatini rivojlantirish, ish samaradorligini oshirish va biznesni yaxshilash.",
  },
]

export const about = {
  title: 'Men haqimda',
  text: "Men 4 yillik amaliy tajribaga ega coffee specialist va baristaman. Specialty Coffee, espresso ekstraksiyasi, latte art, brewing va kofe uskunalarini sozlash bo'yicha tajribaga egaman. Kofe madaniyatini rivojlantirish, yangi ichimliklar yaratish va barlarni premium darajaga olib chiqishga qiziqaman.",
  skills: ['Specialty Coffee', 'Espresso ekstraksiyasi', 'Latte Art', 'Brewing', 'Uskunalarni sozlash'],
}

// ⬇️ Loyiha qo'shish/almashtirish: image ni public/images/ ga qo'ying, title va text ni yozing.
export const projects = [
  { image: img('project-1.svg'), title: 'Loyiha nomi 1', text: "Loyiha haqida qisqacha tavsif shu yerda bo'ladi." },
  { image: img('project-2.svg'), title: 'Loyiha nomi 2', text: "Loyiha haqida qisqacha tavsif shu yerda bo'ladi." },
  { image: img('project-3.svg'), title: 'Loyiha nomi 3', text: "Loyiha haqida qisqacha tavsif shu yerda bo'ladi." },
  { image: img('project-4.svg'), title: 'Loyiha nomi 4', text: "Loyiha haqida qisqacha tavsif shu yerda bo'ladi." },
]

export const contact = {
  title: "Let's Create Something Great Together",
  text: "Kofe biznesingizni yangi bosqichga olib chiqmoqchimisiz? Men bilan bog'laning va birgalikda ishlashni boshlaymiz.",
}
