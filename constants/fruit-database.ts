// Database buah dan sayuran dengan informasi gizi dan manfaat
export interface FruitVegetable {
  id: string;
  name: string;
  type: 'buah' | 'sayuran';
  kandungan: string[];
  manfaat: string[];
  bagusUntuk: string;
  skor: number; // 0-100
  ekoBudaya: string;
  emisiKarbon: string;
}

export const fruitVegetableDatabase: FruitVegetable[] = [
  {
    id: 'apel',
    name: 'Apel',
    type: 'buah',
    kandungan: ['Vitamin C', 'Serat', 'Antioksidan', 'Potasium'],
    manfaat: [
      'Meningkatkan kesehatan jantung',
      'Membantu pencernaan',
      'Menurunkan kolesterol',
      'Mencegah diabetes tipe 2'
    ],
    bagusUntuk: 'Sangat bagus untuk tuuh! Apel mengandung serat tinggi dan antioksidan yang baik untuk kesehatan jantung dan pencernaan.',
    skor: 95,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.5kg CO2'
  },
  {
    id: 'pisang',
    name: 'Pisang',
    type: 'buah',
    kandungan: ['Kalium', 'Vitamin B6', 'Vitamin C', 'Manganis'],
    manfaat: [
      'Menurunkan tekanan darah',
      'Meningkatkan energi',
      'Memperkuat tulang',
      'Menjaga kesehatan otak'
    ],
    bagusUntuk: 'Sangat bagus! Pisang kaya kalium yang penting untuk kesehatan jantung dan otot. Cocok untuk snack sehat.',
    skor: 90,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.3kg CO2'
  },
  {
    id: 'wortel',
    name: 'Wortel',
    type: 'sayuran',
    kandungan: ['Beta-karotin', 'Vitamin A', 'Serat', 'Antioksidan'],
    manfaat: [
      'Menjaga kesehatan mata',
      'Meningkatkan imunitas',
      'Menyehatkan kulit',
      'Menurunkan risiko kanker'
    ],
    bagusUntuk: 'Luar biasa bagus! Wortel mengandung beta-karotin tinggi yang penting untuk kesehatan mata dan kulit. Pilihan terbaik!',
    skor: 98,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.4kg CO2'
  },
  {
    id: 'bayam',
    name: 'Bayam',
    type: 'sayuran',
    kandungan: ['Zat besi', 'Kalsium', 'Vitamin K', 'Folat'],
    manfaat: [
      'Meningkatkan energi',
      'Memperkuat tulang',
      'Meningkatkan kadar oksigen',
      'Detoksifikasi'
    ],
    bagusUntuk: 'Sangat bagus untuk tuuh! Bayam adalah superfood penuh nutrisi. Zat besi tingginya baik untuk energi dan konsentrasi.',
    skor: 99,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.2kg CO2'
  },
  {
    id: 'strawberry',
    name: 'Stroberi',
    type: 'buah',
    kandungan: ['Vitamin C', 'Manganis', 'Antioksidan', 'Asam folat'],
    manfaat: [
      'Meningkatkan imunitas',
      'Menyehatkan kulit',
      'Menurunkan inflamasi',
      'Meningkatkan kesehatan jantung'
    ],
    bagusUntuk: 'Sangat bagus! Stroberi kaya vitamin C dan antioksidan. Sempurna untuk sistem imun dan kulit yang sehat.',
    skor: 92,
    ekoBudaya: 'Cukup Eco-Friendly',
    emisiKarbon: '+0.2kg CO2'
  },
  {
    id: 'brokoli',
    name: 'Brokoli',
    type: 'sayuran',
    kandungan: ['Vitamin C', 'Vitamin K', 'Sulforaphane', 'Serat'],
    manfaat: [
      'Mencegah kanker',
      'Meningkatkan imunitas',
      'Menjaga kesehatan tulang',
      'Anti-inflamasi'
    ],
    bagusUntuk: 'Luar biasa bagus! Brokoli mengandung sulforaphane yang kuat melawan kanker. Sayuran super sehat!',
    skor: 97,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.35kg CO2'
  },
  {
    id: 'tomat',
    name: 'Tomat',
    type: 'sayuran',
    kandungan: ['Likopen', 'Vitamin C', 'Potasium', 'Asam folat'],
    manfaat: [
      'Menjaga kesehatan prostat',
      'Meningkatkan kesehatan jantung',
      'Melindungi dari radikal bebas',
      'Menurunkan tekanan darah'
    ],
    bagusUntuk: 'Sangat bagus! Tomat kaya likopen yang melindungi dari penyakit jantung dan kanker.',
    skor: 91,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.25kg CO2'
  },
  {
    id: 'mangga',
    name: 'Mangga',
    type: 'buah',
    kandungan: ['Vitamin C', 'Vitamin A', 'Serat', 'Polifenol'],
    manfaat: [
      'Meningkatkan imunitas',
      'Membantu pencernaan',
      'Menyehatkan kulit',
      'Anti-inflamasi'
    ],
    bagusUntuk: 'Sangat bagus! Mangga adalah buah tropis bergizi dengan vitamin A dan C tinggi.',
    skor: 88,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.4kg CO2'
  },
  {
    id: 'cokelat',
    name: 'Cokelat',
    type: 'buah',
    kandungan: ['Flavonoid', 'Magnesium', 'Antioksidan', 'Kafein'],
    manfaat: [
      'Meningkatkan mood',
      'Menjaga kesehatan jantung',
      'Anti-inflamasi',
      'Meningkatkan konsentrasi'
    ],
    bagusUntuk: 'Cukup bagus, tapi hati-hati dengan kalori! Cokelat hitam lebih baik daripada cokelat manis.',
    skor: 65,
    ekoBudaya: 'Tinggi Karbon (Impor)',
    emisiKarbon: '+2.0kg CO2'
  },
  {
    id: 'jeruk',
    name: 'Jeruk',
    type: 'buah',
    kandungan: ['Vitamin C', 'Flavonoid', 'Asam folat', 'Limonoid'],
    manfaat: [
      'Meningkatkan imunitas',
      'Melindungi sel dari kerusakan',
      'Membantu penyerapan zat besi',
      'Anti-kanker'
    ],
    bagusUntuk: 'Sangat bagus! Jeruk adalah sumber vitamin C terbaik untuk imunitas dan kesehatan tubuh.',
    skor: 93,
    ekoBudaya: 'Eco-Friendly (lokal)',
    emisiKarbon: '-0.35kg CO2'
  }
];

// Fungsi untuk mencari buah/sayuran berdasarkan nama (simulasi AI)
export const identifyProduct = (productName: string): FruitVegetable | null => {
  const normalizedName = productName.toLowerCase().trim();
  return fruitVegetableDatabase.find(
    item => item.name.toLowerCase() === normalizedName
  ) || null;
};

// Fungsi untuk memberikan rekomendasi random dari database
export const getRandomProduct = (): FruitVegetable => {
  return fruitVegetableDatabase[Math.floor(Math.random() * fruitVegetableDatabase.length)];
};
