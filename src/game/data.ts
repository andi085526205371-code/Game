import type {
  AgeGroup,
  AnswerOption,
  BadgeDef,
  CollectibleDef,
  MissionQuestion,
  VisualToken,
  WorldId,
  WorldInfo,
} from './types.ts';

export const WORLDS: WorldInfo[] = [
  {
    id: 'hutan',
    name: 'Hutan Ceria',
    shortDesc: 'Mengenal hewan, suara alam, warna, dan mencocokkan gambar.',
    topics: ['Nama Hewan', 'Suara Hewan', 'Warna', 'Cocokkan Gambar'],
    accentGradient: 'from-emerald-400 to-green-600',
    cardBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    buttonBg: 'bg-emerald-500',
    levels: [
      {
        worldId: 'hutan',
        levelNumber: 1,
        title: 'Kenal Hewan Hutan',
        subtitle: 'Sentuh gambar hewan yang disebutkan Bimo!',
        guide: 'bimo',
        introNarration:
          'Halo teman pintar! Ayo kita jalan-jalan di Hutan Ceria dan mengenal nama hewan lucu!',
        topicTag: 'Nama Hewan',
        badgeId: 'sahabat_hewan',
        unlockCharacterId: 'gajah',
      },
      {
        worldId: 'hutan',
        levelNumber: 2,
        title: 'Tebak Suara Hewan',
        subtitle: 'Dengarkan suara hewan, lalu pilih gambarnya!',
        guide: 'lala',
        introNarration:
          'Wah, dengar suara itu! Ayo kita tebak hewan apa yang sedang bernyanyi di hutan!',
        topicTag: 'Suara Hewan',
        badgeId: 'telinga_super',
      },
      {
        worldId: 'hutan',
        levelNumber: 3,
        title: 'Warna-Warni Hutan',
        subtitle: 'Temukan warna cerah bunga dan buah hutan!',
        guide: 'bimo',
        introNarration:
          'Hutan kita penuh warna yang indah! Ayo kita cari warna merah, kuning, biru, dan hijau!',
        topicTag: 'Mengenal Warna',
        badgeId: 'pelukis_warna',
      },
      {
        worldId: 'hutan',
        levelNumber: 4,
        title: 'Cocokkan Hewan Lucu',
        subtitle: 'Temukan pasangan gambar hewan yang sama!',
        guide: 'lala',
        introNarration:
          'Hewan-hewan sedang bermain petak umpet! Ayo bantu Lala mencocokkan pasangan hewan yang sama!',
        topicTag: 'Cocokkan Gambar',
        badgeId: 'juara_hutan',
      },
    ],
  },
  {
    id: 'angka',
    name: 'Kerajaan Angka',
    shortDesc: 'Mengenal angka 1–100, berhitung benda, dan penjumlahan.',
    topics: ['Angka 1–100', 'Hitung Benda', 'Tebak Jumlah', 'Penjumlahan'],
    accentGradient: 'from-amber-400 to-orange-500',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    buttonBg: 'bg-amber-500',
    levels: [
      {
        worldId: 'angka',
        levelNumber: 1,
        title: 'Kenal Angka Ajaib',
        subtitle: 'Temukan balok angka yang diminta di kastil!',
        guide: 'bimo',
        introNarration:
          'Selamat datang di Kerajaan Angka! Ayo kita temukan balok angka ajaib bersama Bimo!',
        topicTag: 'Angka 1–100',
        badgeId: 'penjelajah_angka',
      },
      {
        worldId: 'angka',
        levelNumber: 2,
        title: 'Hitung Benda Kerajaan',
        subtitle: 'Ketuk benda satu per satu sambil berhitung!',
        guide: 'lala',
        introNarration:
          'Ayo sentuh setiap apel dan bintang satu per satu sambil kita hitung bersama-sama!',
        topicTag: 'Menghitung Benda',
        badgeId: 'jago_hitung',
      },
      {
        worldId: 'angka',
        levelNumber: 3,
        title: 'Tebak Jumlah Gambar',
        subtitle: 'Hitung semua gambar lalu pilih angkanya!',
        guide: 'bimo',
        introNarration:
          'Ada berapa banyak benda di gambar ya? Ayo hitung pelan-pelan lalu pilih angkanya!',
        topicTag: 'Tebak Jumlah',
        badgeId: 'mata_jelas',
      },
      {
        worldId: 'angka',
        levelNumber: 4,
        title: 'Penjumlahan Ceria',
        subtitle: 'Gabungkan benda dan hitung jumlah semuanya!',
        guide: 'lala',
        introNarration:
          'Sekarang kita belajar menjumlahkan benda bersama Lala! Pasti mudah dan menyenangkan!',
        topicTag: 'Penjumlahan',
        badgeId: 'juara_angka',
      },
    ],
  },
  {
    id: 'huruf',
    name: 'Desa Huruf',
    shortDesc: 'Mengenal huruf A–Z, membaca suku kata, dan nama benda.',
    topics: ['Huruf A–Z', 'Huruf & Gambar', 'Suku Kata', 'Nama Benda'],
    accentGradient: 'from-rose-400 to-pink-600',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    buttonBg: 'bg-rose-500',
    levels: [
      {
        worldId: 'huruf',
        levelNumber: 1,
        title: 'Kenal Huruf A–Z',
        subtitle: 'Temukan rumah huruf yang diminta!',
        guide: 'lala',
        introNarration:
          'Selamat datang di Desa Huruf! Setiap rumah punya huruf yang lucu. Ayo kita cari hurufnya!',
        topicTag: 'Huruf A–Z',
        badgeId: 'sahabat_huruf',
      },
      {
        worldId: 'huruf',
        levelNumber: 2,
        title: 'Huruf dan Gambar',
        subtitle: 'Cocokkan huruf depan dengan gambar bendanya!',
        guide: 'bimo',
        introNarration:
          'A untuk Apel, B untuk Bola! Ayo kita cocokkan huruf dengan gambar yang tepat!',
        topicTag: 'Huruf & Gambar',
        badgeId: 'penemu_kata',
      },
      {
        worldId: 'huruf',
        levelNumber: 3,
        title: 'Baca Suku Kata',
        subtitle: 'Dengarkan dan pilih suku kata yang tepat!',
        guide: 'lala',
        introNarration:
          'Ayo belajar membaca suku kata ceria! Ba, bi, bu, be, bo! Dengarkan suara Lala ya!',
        topicTag: 'Suku Kata',
        badgeId: 'pembaca_muda',
      },
      {
        worldId: 'huruf',
        levelNumber: 4,
        title: 'Kenal Nama Benda',
        subtitle: 'Temukan benda sesuai nama dan kata!',
        guide: 'bimo',
        introNarration:
          'Hebat! Sekarang kita mengenal nama benda sehari-hari di Desa Huruf!',
        topicTag: 'Nama Benda',
        badgeId: 'juara_huruf',
      },
    ],
  },
  {
    id: 'laut',
    name: 'Laut Pintar',
    shortDesc: 'Mengenal jenis ikan, biota laut, warna, dan mencocokkan gambar.',
    topics: ['Jenis Ikan', 'Kehidupan Laut', 'Cocokkan Gambar', 'Warna Laut'],
    accentGradient: 'from-cyan-400 to-blue-600',
    cardBg: 'bg-cyan-50',
    borderColor: 'border-cyan-300',
    buttonBg: 'bg-cyan-500',
    levels: [
      {
        worldId: 'laut',
        levelNumber: 1,
        title: 'Kenal Jenis Ikan',
        subtitle: 'Temukan ikan-ikan lucu di terumbu karang!',
        guide: 'bimo',
        introNarration:
          'Blub blub blub! Ayo menyelam bersama Bimo untuk mengenal berbagai jenis ikan yang ramah!',
        topicTag: 'Jenis Ikan',
        badgeId: 'sahabat_ikan',
        unlockCharacterId: 'lumba',
      },
      {
        worldId: 'laut',
        levelNumber: 2,
        title: 'Kehidupan Bawah Laut',
        subtitle: 'Kenali penyu, gurita, kepiting, dan bintang laut!',
        guide: 'lala',
        introNarration:
          'Di laut ada penyu, gurita, kepiting, dan bintang laut! Ayo kita sapa mereka semua!',
        topicTag: 'Kehidupan Laut',
        badgeId: 'penjaga_laut',
        unlockCharacterId: 'penyu',
      },
      {
        worldId: 'laut',
        levelNumber: 3,
        title: 'Cocokkan Hewan Laut',
        subtitle: 'Pasangkan gambar makhluk laut yang sama!',
        guide: 'bimo',
        introNarration:
          'Ayo kita main tebak pasangan gambar di bawah laut yang jernih!',
        topicTag: 'Cocokkan Gambar',
        badgeId: 'penyelam_cerdas',
      },
      {
        worldId: 'laut',
        levelNumber: 4,
        title: 'Tebak Warna Karang',
        subtitle: 'Pilih ikan atau karang sesuai warnanya!',
        guide: 'lala',
        introNarration:
          'Lihat warna-warni terumbu karang yang indah! Ayo tebak warna yang Lala sebutkan!',
        topicTag: 'Tebak Warna',
        badgeId: 'juara_laut',
      },
    ],
  },
  {
    id: 'planet',
    name: 'Planet Pintar',
    shortDesc: 'Mengenal bentuk geometri, ukuran, logika, dan susun puzzle.',
    topics: ['Geometri', 'Ukuran', 'Logika', 'Puzzle'],
    accentGradient: 'from-indigo-400 to-violet-600',
    cardBg: 'bg-indigo-50',
    borderColor: 'border-indigo-300',
    buttonBg: 'bg-indigo-500',
    levels: [
      {
        worldId: 'planet',
        levelNumber: 1,
        title: 'Bentuk Geometri',
        subtitle: 'Temukan lingkaran, segitiga, persegi, dan bintang!',
        guide: 'lala',
        introNarration:
          'Wuuush! Kita terbang ke Planet Pintar untuk mengenal berbagai bentuk geometri!',
        topicTag: 'Bentuk Geometri',
        badgeId: 'penjelajah_bentuk',
        unlockCharacterId: 'roket',
      },
      {
        worldId: 'planet',
        levelNumber: 2,
        title: 'Besar dan Kecil',
        subtitle: 'Bandingkan ukuran besar, kecil, panjang, dan pendek!',
        guide: 'bimo',
        introNarration:
          'Di luar angkasa ada planet yang besar dan bintang yang kecil! Ayo kita bandingkan ukurannya!',
        topicTag: 'Mengenal Ukuran',
        badgeId: 'ahli_ukuran',
      },
      {
        worldId: 'planet',
        levelNumber: 3,
        title: 'Logika Pola Pintar',
        subtitle: 'Lengkapi urutan gambar yang hilang!',
        guide: 'lala',
        introNarration:
          'Ayo asah logika kita! Lihat polanya dan pilih gambar yang tepat untuk melanjutkannya!',
        topicTag: 'Permainan Logika',
        badgeId: 'pemikir_cerdas',
      },
      {
        worldId: 'planet',
        levelNumber: 4,
        title: 'Susun Puzzle Roket',
        subtitle: 'Sentuh kepingan puzzle hingga gambarnya tersusun!',
        guide: 'bimo',
        introNarration:
          'Roket kita perlu disusun agar siap meluncur! Sentuh dua kepingan untuk menukarnya ya!',
        topicTag: 'Menyusun Puzzle',
        badgeId: 'juara_planet',
      },
    ],
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'sahabat_hewan',
    title: 'Sahabat Hewan',
    description: 'Mengenal hewan lucu di Hutan Ceria',
    worldId: 'hutan',
    iconKey: 'gajah',
    color: 'bg-emerald-500',
  },
  {
    id: 'telinga_super',
    title: 'Telinga Super',
    description: 'Berhasil menebak suara hewan',
    worldId: 'hutan',
    iconKey: 'burung',
    color: 'bg-teal-500',
  },
  {
    id: 'pelukis_warna',
    title: 'Pelukis Warna',
    description: 'Mengenal warna-warna cerah',
    worldId: 'hutan',
    iconKey: 'warna',
    color: 'bg-lime-500',
  },
  {
    id: 'juara_hutan',
    title: 'Juara Hutan Ceria',
    description: 'Menyelesaikan seluruh misi Hutan Ceria',
    worldId: 'hutan',
    iconKey: 'mahkota',
    color: 'bg-green-600',
  },
  {
    id: 'penjelajah_angka',
    title: 'Penjelajah Angka',
    description: 'Mengenal angka di Kerajaan Angka',
    worldId: 'angka',
    iconKey: 'angka',
    color: 'bg-amber-500',
  },
  {
    id: 'jago_hitung',
    title: 'Jago Berhitung',
    description: 'Berhitung benda satu per satu',
    worldId: 'angka',
    iconKey: 'apel',
    color: 'bg-orange-500',
  },
  {
    id: 'juara_angka',
    title: 'Juara Kerajaan Angka',
    description: 'Menyelesaikan penjumlahan ceria',
    worldId: 'angka',
    iconKey: 'mahkota',
    color: 'bg-amber-600',
  },
  {
    id: 'sahabat_huruf',
    title: 'Sahabat Huruf',
    description: 'Mengenal huruf A–Z di Desa Huruf',
    worldId: 'huruf',
    iconKey: 'huruf',
    color: 'bg-rose-500',
  },
  {
    id: 'pembaca_muda',
    title: 'Pembaca Ceria',
    description: 'Belajar membaca suku kata dan nama benda',
    worldId: 'huruf',
    iconKey: 'buku',
    color: 'bg-pink-600',
  },
  {
    id: 'sahabat_ikan',
    title: 'Sahabat Ikan',
    description: 'Menyelam mengenal ikan di Laut Pintar',
    worldId: 'laut',
    iconKey: 'badut',
    color: 'bg-cyan-500',
  },
  {
    id: 'juara_laut',
    title: 'Juara Laut Pintar',
    description: 'Menjelajahi terumbu karang warna-warni',
    worldId: 'laut',
    iconKey: 'penyu',
    color: 'bg-blue-600',
  },
  {
    id: 'penjelajah_bentuk',
    title: 'Penjelajah Bentuk',
    description: 'Mengenal bentuk geometri luar angkasa',
    worldId: 'planet',
    iconKey: 'bintang',
    color: 'bg-indigo-500',
  },
  {
    id: 'juara_planet',
    title: 'Kapten Planet Pintar',
    description: 'Berhasil menyusun puzzle luar angkasa',
    worldId: 'planet',
    iconKey: 'roket',
    color: 'bg-violet-600',
  },
  {
    id: 'bintang_juara',
    title: 'Bintang Penjelajah',
    description: 'Mengumpulkan 15 Bintang Emas Petualangan!',
    worldId: 'all',
    iconKey: 'mahkota',
    color: 'bg-yellow-500',
  },
];

export const COLLECTIBLES: CollectibleDef[] = [
  {
    id: 'bimo',
    name: 'Bimo',
    role: 'Penjelajah Ceria',
    description: 'Anak pemberani bertopi biru yang suka bertualang menemukan ilmu baru.',
    bgColor: 'bg-sky-100',
  },
  {
    id: 'lala',
    name: 'Lala',
    role: 'Sahabat Pintar',
    description: 'Anak ceria berbekal ransel hijau yang suka bercerita dan berhitung.',
    bgColor: 'bg-rose-100',
  },
  {
    id: 'rusa',
    name: 'Ruru Si Rusa',
    role: 'Teman Hewan Lucu',
    description: 'Anak rusa berbintik yang ramah dan menemani perjalanan di padang rumput.',
    bgColor: 'bg-amber-100',
  },
  {
    id: 'gajah',
    name: 'Gigi Si Gajah',
    role: 'Penjaga Hutan Ceria',
    description: 'Terbuka saat menyelesaikan Level 1 Hutan Ceria.',
    bgColor: 'bg-emerald-100',
  },
  {
    id: 'lumba',
    name: 'Lulu Lumba-Lumba',
    role: 'Pemandu Laut Pintar',
    description: 'Terbuka saat menyelesaikan Level 1 Laut Pintar.',
    bgColor: 'bg-cyan-100',
  },
  {
    id: 'penyu',
    name: 'Tutu Si Penyu',
    role: 'Sahabat Terumbu Karang',
    description: 'Terbuka saat menyelesaikan Level 2 Laut Pintar.',
    bgColor: 'bg-teal-100',
  },
  {
    id: 'roket',
    name: 'Roki Si Roket',
    role: 'Roket Planet Pintar',
    description: 'Terbuka saat menyelesaikan Level 1 Planet Pintar.',
    bgColor: 'bg-indigo-100',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function choiceLimit(age: AgeGroup): number {
  if (age === '2-3') return 2;
  if (age === '3-4') return 3;
  return 4;
}

const ANIMAL_BANK = [
  { key: 'kucing', label: 'Kucing', soundText: 'Meong meong' },
  { key: 'anjing', label: 'Anjing', soundText: 'Guk guk' },
  { key: 'sapi', label: 'Sapi', soundText: 'Mooo' },
  { key: 'bebek', label: 'Bebek', soundText: 'Kwek kwek' },
  { key: 'burung', label: 'Burung', soundText: 'Cuit cuit' },
  { key: 'katak', label: 'Katak', soundText: 'Krok krok' },
  { key: 'gajah', label: 'Gajah', soundText: 'Pawooo' },
  { key: 'singa', label: 'Singa', soundText: 'Aummm' },
  { key: 'kambing', label: 'Kambing', soundText: 'Mbeee' },
];

const COLOR_BANK = [
  { key: 'merah', label: 'Merah', hex: '#EF4444' },
  { key: 'kuning', label: 'Kuning', hex: '#FACC15' },
  { key: 'biru', label: 'Biru', hex: '#3B82F6' },
  { key: 'hijau', label: 'Hijau', hex: '#22C55E' },
  { key: 'oranye', label: 'Oranye', hex: '#F97316' },
  { key: 'ungu', label: 'Ungu', hex: '#A855F7' },
];

const LETTER_WORD_BANK = [
  { letter: 'A', key: 'apel', word: 'Apel' },
  { letter: 'B', key: 'bola', word: 'Bola' },
  { letter: 'C', key: 'cangkir', word: 'Cangkir' },
  { letter: 'D', key: 'daun', word: 'Daun' },
  { letter: 'E', key: 'ember', word: 'Ember' },
  { letter: 'G', key: 'gajah', word: 'Gajah' },
  { letter: 'I', key: 'ikan', word: 'Ikan' },
  { letter: 'J', key: 'jeruk', word: 'Jeruk' },
  { letter: 'K', key: 'kucing', word: 'Kucing' },
  { letter: 'L', key: 'lampu', word: 'Lampu' },
  { letter: 'M', key: 'matahari', word: 'Matahari' },
  { letter: 'P', key: 'pisang', word: 'Pisang' },
  { letter: 'R', key: 'roket', word: 'Roket' },
  { letter: 'S', key: 'sapi', word: 'Sapi' },
  { letter: 'T', key: 'topi', word: 'Topi' },
];

const SEA_FISH_BANK = [
  { key: 'badut', label: 'Ikan Badut', colorHex: '#F97316', colorLabel: 'Oranye' },
  { key: 'lumba', label: 'Lumba-Lumba', colorHex: '#38BDF8', colorLabel: 'Biru' },
  { key: 'paus', label: 'Paus Biru', colorHex: '#2563EB', colorLabel: 'Biru' },
  { key: 'buntal', label: 'Ikan Buntal', colorHex: '#FACC15', colorLabel: 'Kuning' },
  { key: 'kudalaut', label: 'Kuda Laut', colorHex: '#FB7185', colorLabel: 'Merah Muda' },
];

const SEA_LIFE_BANK = [
  { key: 'penyu', label: 'Penyu', colorHex: '#22C55E', colorLabel: 'Hijau' },
  { key: 'gurita', label: 'Gurita', colorHex: '#A855F7', colorLabel: 'Ungu' },
  { key: 'kepiting', label: 'Kepiting', colorHex: '#EF4444', colorLabel: 'Merah' },
  { key: 'bintanglaut', label: 'Bintang Laut', colorHex: '#F59E0B', colorLabel: 'Kuning' },
  { key: 'ubur', label: 'Ubur-Ubur', colorHex: '#EC4899', colorLabel: 'Merah Muda' },
];

const SHAPE_BANK = [
  { key: 'lingkaran', label: 'Lingkaran', hex: '#F43F5E' },
  { key: 'segitiga', label: 'Segitiga', hex: '#F59E0B' },
  { key: 'persegi', label: 'Persegi', hex: '#3B82F6' },
  { key: 'bintang', label: 'Bintang', hex: '#EAB308' },
  { key: 'persegi_panjang', label: 'Persegi Panjang', hex: '#10B981' },
  { key: 'hati', label: 'Hati', hex: '#EC4899' },
];

function buildOptions<T>(
  correctItem: T,
  pool: T[],
  limit: number,
  getId: (item: T) => string,
  toOption: (item: T, isCorrect: boolean) => AnswerOption
): AnswerOption[] {
  const distractors = shuffle(pool.filter((p) => getId(p) !== getId(correctItem))).slice(
    0,
    Math.max(1, limit - 1)
  );
  return shuffle([
    toOption(correctItem, true),
    ...distractors.map((d) => toOption(d, false)),
  ]);
}

export function generateMissionQuestions(
  worldId: WorldId,
  levelNumber: number,
  age: AgeGroup
): MissionQuestion[] {
  const limit = choiceLimit(age);

  // ==========================================
  // A. HUTAN CERIA
  // ==========================================
  if (worldId === 'hutan') {
    if (levelNumber === 1) {
      const pool = age === '2-3' ? ANIMAL_BANK.slice(0, 5) : ANIMAL_BANK;
      const targets = shuffle(pool).slice(0, 4);
      return targets.map((target, idx) => ({
        id: `hutan-1-${idx}`,
        mode: 'choice',
        promptText: `Mana gambar ${target.label}?`,
        narrationText: `Ayo sentuh gambar ${target.label}!`,
        hintText: `Coba lihat baik-baik ya, ${target.label} berbunyi ${target.soundText}.`,
        soundAnimal: target.key,
        options: buildOptions(
          target,
          pool,
          limit,
          (a) => a.key,
          (a, isCorrect) => ({
            id: a.key,
            label: a.label,
            isCorrect,
            speakOnTap: a.label,
            visual: { kind: 'animal', key: a.key, label: a.label },
          })
        ),
      }));
    }

    if (levelNumber === 2) {
      const pool = age === '2-3' ? ANIMAL_BANK.slice(0, 5) : ANIMAL_BANK.slice(0, 8);
      const targets = shuffle(pool).slice(0, 4);
      return targets.map((target, idx) => ({
        id: `hutan-2-${idx}`,
        mode: 'choice',
        promptText: `Suara "${target.soundText}" milik siapa?`,
        narrationText: `Dengarkan suara ini ya! Hewan apa yang berbunyi ${target.soundText}?`,
        hintText: `Dengarkan lagi suaranya! Itu adalah suara ${target.label}.`,
        soundAnimal: target.key,
        options: buildOptions(
          target,
          pool,
          limit,
          (a) => a.key,
          (a, isCorrect) => ({
            id: a.key,
            label: a.label,
            isCorrect,
            visual: { kind: 'animal', key: a.key, label: a.label },
          })
        ),
      }));
    }

    if (levelNumber === 3) {
      const pool = age === '2-3' ? COLOR_BANK.slice(0, 4) : COLOR_BANK;
      const targets = shuffle(pool).slice(0, 4);
      return targets.map((target, idx) => ({
        id: `hutan-3-${idx}`,
        mode: 'choice',
        promptText: `Sentuh warna ${target.label}!`,
        narrationText: `Ayo cari dan sentuh warna ${target.label}!`,
        hintText: `Perhatikan baik-baik, pilih warna ${target.label} yang cerah ya!`,
        options: buildOptions(
          target,
          pool,
          limit,
          (c) => c.key,
          (c, isCorrect) => ({
            id: c.key,
            label: c.label,
            isCorrect,
            visual: { kind: 'color', key: c.key, label: c.label, colorHex: c.hex },
          })
        ),
      }));
    }

    // Level 4: Match animal pairs + 2 extra choice matching
    const pairCount = age === '2-3' ? 2 : age === '3-4' ? 3 : 4;
    const picked = shuffle(ANIMAL_BANK).slice(0, pairCount);
    const matchQ: MissionQuestion = {
      id: 'hutan-4-match',
      mode: 'match_pairs',
      promptText: 'Cocokkan gambar hewan yang sama!',
      narrationText: 'Sentuh dua kartu hewan yang gambarnya sama persis!',
      hintText: 'Ingat letak hewannya ya, sentuh satu kartu lalu cari kembarannya!',
      pairs: picked.map((a) => ({
        id: a.key,
        label: a.label,
        soundAnimal: a.key,
        visual: { kind: 'animal', key: a.key, label: a.label },
      })),
    };
    const extraAnimals = shuffle(ANIMAL_BANK).slice(0, 2);
    const extraQs: MissionQuestion[] = extraAnimals.map((target, idx) => ({
      id: `hutan-4-q-${idx}`,
      mode: 'choice',
      promptText: `Pilih gambar yang sama seperti di atas!`,
      narrationText: `Lihat gambar ${target.label} di atas! Ayo sentuh gambar ${target.label} yang sama!`,
      hintText: `Cari gambar yang bentuk dan wajahnya sama seperti ${target.label}!`,
      promptVisual: { kind: 'animal', key: target.key, label: target.label },
      options: buildOptions(
        target,
        ANIMAL_BANK,
        limit,
        (a) => a.key,
        (a, isCorrect) => ({
          id: a.key,
          label: a.label,
          isCorrect,
          visual: { kind: 'animal', key: a.key, label: a.label },
        })
      ),
    }));
    return [matchQ, ...extraQs];
  }

  // ==========================================
  // B. KERAJAAN ANGKA
  // ==========================================
  if (worldId === 'angka') {
    if (levelNumber === 1) {
      const numberPool =
        age === '2-3'
          ? [1, 2, 3, 4, 5]
          : age === '3-4'
            ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]
            : age === '4-5'
              ? [3, 7, 10, 14, 18, 20, 25, 30, 35, 40]
              : [5, 12, 24, 38, 45, 50, 67, 75, 88, 99, 100];
      const targets = shuffle(numberPool).slice(0, 4);
      return targets.map((num, idx) => ({
        id: `angka-1-${idx}`,
        mode: 'choice',
        promptText: `Mana angka ${num}?`,
        narrationText: `Ayo cari dan sentuh angka ${num}!`,
        hintText: `Coba lihat angkanya satu per satu, cari angka ${num} ya!`,
        options: buildOptions(
          num,
          numberPool,
          limit,
          (n) => String(n),
          (n, isCorrect) => ({
            id: String(n),
            label: String(n),
            isCorrect,
            visual: { kind: 'number', key: String(n), label: String(n) },
          })
        ),
      }));
    }

    if (levelNumber === 2) {
      const maxCount = age === '2-3' ? 4 : age === '3-4' ? 6 : 9;
      const items = [
        { key: 'apel', label: 'Apel' },
        { key: 'bintang', label: 'Bintang' },
        { key: 'jeruk', label: 'Jeruk' },
      ];
      return items.map((item, idx) => {
        const count = Math.min(maxCount, idx + (age === '2-3' ? 2 : 3));
        return {
          id: `angka-2-${idx}`,
          mode: 'count_tap',
          promptText: `Sentuh ${count} ${item.label} sambil berhitung!`,
          narrationText: `Ayo sentuh semua ${item.label} satu per satu sampai ${count}!`,
          hintText: `Sentuh gambar ${item.label} yang masih menyala sampai semuanya terhitung!`,
          targetCount: count,
          countItemKey: item.key,
          countItemLabel: item.label,
        };
      });
    }

    if (levelNumber === 3) {
      const counts =
        age === '2-3' ? [1, 2, 3, 4] : age === '3-4' ? [2, 4, 5, 7] : [3, 5, 7, 9];
      const itemKeys = ['apel', 'bola', 'bintang', 'pisang'];
      return counts.map((count, idx) => {
        const itemKey = itemKeys[idx % itemKeys.length];
        const pool = shuffle([
          count,
          Math.max(1, count - 1),
          count + 1,
          count + 2,
        ]);
        return {
          id: `angka-3-${idx}`,
          mode: 'choice',
          promptText: `Ada berapa jumlah gambar di atas?`,
          narrationText: `Hitung ada berapa benda di atas, lalu sentuh angkanya!`,
          hintText: `Hitung pelan-pelan ya: satu, dua... jumlahnya ada ${count}!`,
          promptVisual: {
            kind: 'count_items',
            key: itemKey,
            label: `${count} benda`,
            count,
          },
          options: buildOptions(
            count,
            Array.from(new Set(pool)),
            limit,
            (n) => String(n),
            (n, isCorrect) => ({
              id: String(n),
              label: `${n}`,
              isCorrect,
              visual: { kind: 'number', key: String(n), label: String(n) },
            })
          ),
        };
      });
    }

    // Level 4: Penjumlahan sederhana
    const sums =
      age === '2-3'
        ? [
            { a: 1, b: 1, key: 'apel' },
            { a: 1, b: 2, key: 'bintang' },
            { a: 2, b: 1, key: 'jeruk' },
          ]
        : age === '3-4' || age === '4-5'
          ? [
              { a: 2, b: 1, key: 'apel' },
              { a: 2, b: 2, key: 'bintang' },
              { a: 3, b: 2, key: 'jeruk' },
              { a: 4, b: 1, key: 'bola' },
            ]
          : [
              { a: 3, b: 2, key: 'apel' },
              { a: 4, b: 3, key: 'bintang' },
              { a: 5, b: 4, key: 'jeruk' },
              { a: 6, b: 2, key: 'bola' },
            ];
    return sums.map((s, idx) => {
      const total = s.a + s.b;
      const numPool = Array.from(
        new Set([total, Math.max(1, total - 1), total + 1, total + 2])
      );
      return {
        id: `angka-4-${idx}`,
        mode: 'choice',
        promptText: `Berapa ${s.a} + ${s.b}?`,
        narrationText: `Hitung ${s.a} ditambah ${s.b}! Jadi ada berapa semuanya?`,
        hintText: `Gabungkan semuanya lalu hitung bersama: ${s.a} ditambah ${s.b} sama dengan ${total}!`,
        promptVisual: {
          kind: 'addition',
          key: s.key,
          label: `${s.a} + ${s.b}`,
          addA: s.a,
          addB: s.b,
        },
        options: buildOptions(
          total,
          numPool,
          limit,
          (n) => String(n),
          (n, isCorrect) => ({
            id: String(n),
            label: String(n),
            isCorrect,
            visual: { kind: 'number', key: String(n), label: String(n) },
          })
        ),
      };
    });
  }

  // ==========================================
  // C. DESA HURUF
  // ==========================================
  if (worldId === 'huruf') {
    if (levelNumber === 1) {
      const letters =
        age === '2-3'
          ? ['A', 'I', 'U', 'E', 'O']
          : age === '3-4'
            ? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
            : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      const targets = shuffle(letters).slice(0, 4);
      return targets.map((letter, idx) => ({
        id: `huruf-1-${idx}`,
        mode: 'choice',
        promptText: `Mana huruf ${letter}?`,
        narrationText: `Ayo cari dan sentuh huruf ${letter}!`,
        hintText: `Lihat bentuk hurufnya baik-baik, sentuh huruf ${letter} ya!`,
        options: buildOptions(
          letter,
          letters,
          limit,
          (l) => l,
          (l, isCorrect) => ({
            id: l,
            label: `Huruf ${l}`,
            isCorrect,
            visual: { kind: 'letter', key: l, label: l },
          })
        ),
      }));
    }

    if (levelNumber === 2) {
      const targets = shuffle(LETTER_WORD_BANK).slice(0, 4);
      return targets.map((item, idx) => ({
        id: `huruf-2-${idx}`,
        mode: 'choice',
        promptText: `Huruf ${item.letter} untuk gambar apa?`,
        narrationText: `Huruf ${item.letter} cocok dengan gambar apa ya? Ayo sentuh gambarnya!`,
        hintText: `Dengarkan bunyinya: ${item.letter}... untuk ${item.word}!`,
        promptVisual: { kind: 'letter', key: item.letter, label: item.letter },
        options: buildOptions(
          item,
          LETTER_WORD_BANK,
          limit,
          (x) => x.key,
          (x, isCorrect) => ({
            id: x.key,
            label: x.word,
            isCorrect,
            visual: { kind: 'object', key: x.key, label: x.word },
          })
        ),
      }));
    }

    if (levelNumber === 3) {
      const syllables =
        age === '2-3' || age === '3-4'
          ? ['BA', 'BI', 'BU', 'MA', 'PA', 'KA']
          : ['BA-JU', 'BO-LA', 'BU-KU', 'MA-MA', 'PA-PA', 'KU-DA'];
      const targets = shuffle(syllables).slice(0, 4);
      return targets.map((syl, idx) => ({
        id: `huruf-3-${idx}`,
        mode: 'choice',
        promptText: `Sentuh suku kata "${syl}"!`,
        narrationText: `Ayo dengarkan dan sentuh suku kata ${syl.replace('-', '')}!`,
        hintText: `Perhatikan huruf awalnya ya, cari bacaan ${syl}!`,
        options: buildOptions(
          syl,
          syllables,
          limit,
          (s) => s,
          (s, isCorrect) => ({
            id: s,
            label: s,
            isCorrect,
            visual: { kind: 'syllable', key: s, label: s },
          })
        ),
      }));
    }

    // Level 4: Nama benda & baca kata sederhana
    const objPool = LETTER_WORD_BANK.filter((i) =>
      ['apel', 'bola', 'buku', 'topi', 'daun', 'ikan', 'jeruk', 'pisang', 'lampu'].includes(
        i.key
      )
    );
    const targets = shuffle(objPool).slice(0, 4);
    return targets.map((item, idx) => ({
      id: `huruf-4-${idx}`,
      mode: 'choice',
      promptText: `Yang mana gambar "${item.word}"?`,
      narrationText: `Ayo baca dan sentuh gambar ${item.word}!`,
      hintText: `Nama benda ini diawali huruf ${item.letter}, yaitu ${item.word}.`,
      options: buildOptions(
        item,
        objPool,
        limit,
        (x) => x.key,
        (x, isCorrect) => ({
          id: x.key,
          label: x.word,
          isCorrect,
          visual: { kind: 'object', key: x.key, label: x.word },
        })
      ),
    }));
  }

  // ==========================================
  // D. LAUT PINTAR
  // ==========================================
  if (worldId === 'laut') {
    if (levelNumber === 1) {
      const targets = shuffle(SEA_FISH_BANK).slice(0, 4);
      return targets.map((fish, idx) => ({
        id: `laut-1-${idx}`,
        mode: 'choice',
        promptText: `Mana ${fish.label}?`,
        narrationText: `Ayo cari dan sentuh ${fish.label} yang sedang berenang!`,
        hintText: `${fish.label} berwarna ${fish.colorLabel}. Coba lihat lagi ya!`,
        options: buildOptions(
          fish,
          SEA_FISH_BANK,
          limit,
          (f) => f.key,
          (f, isCorrect) => ({
            id: f.key,
            label: f.label,
            isCorrect,
            visual: { kind: 'sea', key: f.key, label: f.label },
          })
        ),
      }));
    }

    if (levelNumber === 2) {
      const targets = shuffle(SEA_LIFE_BANK).slice(0, 4);
      return targets.map((creature, idx) => ({
        id: `laut-2-${idx}`,
        mode: 'choice',
        promptText: `Temukan ${creature.label}!`,
        narrationText: `Di antara teman laut, yang mana gambar ${creature.label}?`,
        hintText: `${creature.label} berwarna ${creature.colorLabel}. Ayo coba sentuh lagi!`,
        options: buildOptions(
          creature,
          SEA_LIFE_BANK,
          limit,
          (c) => c.key,
          (c, isCorrect) => ({
            id: c.key,
            label: c.label,
            isCorrect,
            visual: { kind: 'sea', key: c.key, label: c.label },
          })
        ),
      }));
    }

    if (levelNumber === 3) {
      const pairCount = age === '2-3' ? 2 : age === '3-4' ? 3 : 4;
      const combined = [...SEA_FISH_BANK, ...SEA_LIFE_BANK];
      const picked = shuffle(combined).slice(0, pairCount);
      const matchQ: MissionQuestion = {
        id: 'laut-3-match',
        mode: 'match_pairs',
        promptText: 'Cocokkan hewan laut yang sama!',
        narrationText: 'Sentuh dua gelembung untuk mencocokkan hewan laut yang sama!',
        hintText: 'Ingat posisinya ya, cari pasangan ikan dan hewan laut yang sama!',
        pairs: picked.map((s) => ({
          id: s.key,
          label: s.label,
          visual: { kind: 'sea', key: s.key, label: s.label },
        })),
      };
      const bonus = shuffle(combined).slice(0, 2);
      const extraQs: MissionQuestion[] = bonus.map((item, idx) => ({
        id: `laut-3-q-${idx}`,
        mode: 'choice',
        promptText: `Cari kembaran ${item.label}!`,
        narrationText: `Lihat ${item.label} di atas! Sentuh gambar ${item.label} yang sama!`,
        hintText: `Pilih gambar yang sama persis dengan ${item.label} di atas!`,
        promptVisual: { kind: 'sea', key: item.key, label: item.label },
        options: buildOptions(
          item,
          combined,
          limit,
          (s) => s.key,
          (s, isCorrect) => ({
            id: s.key,
            label: s.label,
            isCorrect,
            visual: { kind: 'sea', key: s.key, label: s.label },
          })
        ),
      }));
      return [matchQ, ...extraQs];
    }

    // Level 4: Tebak warna ikan & laut
    const colorSea = [
      { key: 'badut', label: 'Ikan Oranye', colorLabel: 'Oranye', hex: '#F97316' },
      { key: 'penyu', label: 'Penyu Hijau', colorLabel: 'Hijau', hex: '#22C55E' },
      { key: 'kepiting', label: 'Kepiting Merah', colorLabel: 'Merah', hex: '#EF4444' },
      { key: 'buntal', label: 'Ikan Kuning', colorLabel: 'Kuning', hex: '#FACC15' },
      { key: 'paus', label: 'Paus Biru', colorLabel: 'Biru', hex: '#2563EB' },
    ];
    const targets = shuffle(colorSea).slice(0, 4);
    return targets.map((item, idx) => ({
      id: `laut-4-${idx}`,
      mode: 'choice',
      promptText: `Mana hewan laut berwarna ${item.colorLabel}?`,
      narrationText: `Sentuh hewan laut yang berwarna ${item.colorLabel}!`,
      hintText: `Cari hewan laut yang warnanya ${item.colorLabel}, yaitu ${item.label}!`,
      options: buildOptions(
        item,
        colorSea,
        limit,
        (s) => s.key,
        (s, isCorrect) => ({
          id: s.key,
          label: s.label,
          isCorrect,
          visual: { kind: 'sea', key: s.key, label: s.label, colorHex: s.hex },
        })
      ),
    }));
  }

  // ==========================================
  // E. PLANET PINTAR
  // ==========================================
  if (levelNumber === 1) {
    const pool = age === '2-3' ? SHAPE_BANK.slice(0, 4) : SHAPE_BANK;
    const targets = shuffle(pool).slice(0, 4);
    return targets.map((shape, idx) => ({
      id: `planet-1-${idx}`,
      mode: 'choice',
      promptText: `Mana bentuk ${shape.label}?`,
      narrationText: `Ayo sentuh bentuk geometri ${shape.label}!`,
      hintText: `Perhatikan sisinya ya! Pilih bentuk ${shape.label}.`,
      options: buildOptions(
        shape,
        pool,
        limit,
        (s) => s.key,
        (s, isCorrect) => ({
          id: s.key,
          label: s.label,
          isCorrect,
          visual: { kind: 'shape', key: s.key, label: s.label, colorHex: s.hex },
        })
      ),
    }));
  }

  if (levelNumber === 2) {
    const sizePairs = [
      {
        prompt: 'Mana planet yang lebih BESAR?',
        narration: 'Lihat dua planet ini! Sentuh planet yang ukurannya lebih besar!',
        hint: 'Pilih gambar yang lebih lebar dan besar ya!',
        a: { key: 'planet', label: 'Besar', variant: 'big' as const, correct: true },
        b: { key: 'planet', label: 'Kecil', variant: 'small' as const, correct: false },
      },
      {
        prompt: 'Mana bintang yang lebih KECIL?',
        narration: 'Ayo pilih bintang yang ukurannya lebih kecil!',
        hint: 'Cari bintang yang ukurannya lebih mungil ya!',
        a: { key: 'bintang', label: 'Kecil', variant: 'small' as const, correct: true },
        b: { key: 'bintang', label: 'Besar', variant: 'big' as const, correct: false },
      },
      {
        prompt: 'Mana roket yang lebih BESAR?',
        narration: 'Roket mana yang lebih besar? Sentuh gambarnya!',
        hint: 'Bandingkan kedua roketnya, lalu pilih yang lebih besar!',
        a: { key: 'roket', label: 'Besar', variant: 'big' as const, correct: true },
        b: { key: 'roket', label: 'Kecil', variant: 'small' as const, correct: false },
      },
      {
        prompt: 'Mana roket yang lebih PENDEK?',
        narration: 'Sekarang sentuh roket yang ukurannya lebih pendek!',
        hint: 'Pilih yang tampak lebih kecil dan pendek ya!',
        a: { key: 'roket', label: 'Pendek', variant: 'short' as const, correct: true },
        b: { key: 'roket', label: 'Panjang', variant: 'long' as const, correct: false },
      },
    ];
    return sizePairs.map((item, idx) => ({
      id: `planet-2-${idx}`,
      mode: 'choice',
      promptText: item.prompt,
      narrationText: item.narration,
      hintText: item.hint,
      options: shuffle([
        {
          id: 'opt-a',
          label: item.a.label,
          isCorrect: item.a.correct,
          visual: {
            kind: 'size',
            key: item.a.key,
            label: item.a.label,
            sizeVariant: item.a.variant,
          },
        },
        {
          id: 'opt-b',
          label: item.b.label,
          isCorrect: item.b.correct,
          visual: {
            kind: 'size',
            key: item.b.key,
            label: item.b.label,
            sizeVariant: item.b.variant,
          },
        },
      ]),
    }));
  }

  if (levelNumber === 3) {
    // Logika pola urutan
    const patterns = [
      {
        seq: ['lingkaran', 'segitiga', 'lingkaran'],
        answer: SHAPE_BANK[1],
        prompt: 'Lanjutkan polanya: Lingkaran, Segitiga, Lingkaran, ...?',
      },
      {
        seq: ['bintang', 'persegi', 'bintang'],
        answer: SHAPE_BANK[2],
        prompt: 'Apa bentuk setelah Bintang, Persegi, Bintang?',
      },
      {
        seq: ['segitiga', 'segitiga', 'lingkaran', 'segitiga', 'segitiga'],
        answer: SHAPE_BANK[0],
        prompt: 'Lanjutkan pola berulang ini ya!',
      },
    ];
    return patterns.map((p, idx) => ({
      id: `planet-3-${idx}`,
      mode: 'choice',
      promptText: p.prompt,
      narrationText: 'Perhatikan urutan bentuk di atas! Bentuk apa yang muncul selanjutnya?',
      hintText: `Lihat polanya berulang, bentuk berikutnya adalah ${p.answer.label}!`,
      promptVisual: {
        kind: 'pattern',
        key: 'pattern',
        label: 'Pola Bentuk',
        patternItems: p.seq,
      },
      options: buildOptions(
        p.answer,
        SHAPE_BANK.slice(0, 4),
        limit,
        (s) => s.key,
        (s, isCorrect) => ({
          id: s.key,
          label: s.label,
          isCorrect,
          visual: { kind: 'shape', key: s.key, label: s.label, colorHex: s.hex },
        })
      ),
    }));
  }

  // Level 4: Interactive 4-piece Space Puzzle + final geometry question
  return [
    {
      id: 'planet-4-puzzle-rocket',
      mode: 'puzzle',
      promptText: 'Susun puzzle Roket Luar Angkasa!',
      narrationText:
        'Ayo susun gambar roket! Sentuh dua kepingan untuk menukar posisinya hingga gambar lengkap!',
      hintText: 'Sentuh satu kotak lalu sentuh kotak lainnya untuk menukar tempatnya!',
      puzzleTheme: 'rocket',
    },
    {
      id: 'planet-4-puzzle-planet',
      mode: 'puzzle',
      promptText: 'Susun puzzle Planet Cincin!',
      narrationText: 'Hebat! Sekarang susun gambar Planet Cincin agar siap dijelajahi!',
      hintText: 'Cocokkan bagian atas dan bawah planet hingga menyatu rapi!',
      puzzleTheme: 'planet',
    },
  ];
}

export function getWorldById(id: WorldId): WorldInfo {
  return WORLDS.find((w) => w.id === id) || WORLDS[0];
}
