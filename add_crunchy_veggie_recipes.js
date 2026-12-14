const fs = require('fs');

const newRecipes = [
  {
    "id": "timun-jepun-ketuk-bijan",
    "name": "Timun Jepun Ketuk Minyak Bijan (Pai Huang Gua)",
    "category": "salad",
    "categoryLabel": "🥗 Geng Salad Fresh",
    "time": "3 minit",
    "gear": "Pisau / Rolling Pin & Mangkuk",
    "bannerIcon": "🥒",
    "image": "images/timun_jepun_ketuk.jpg",
    "bannerGradient": "linear-gradient(135deg, #15803d 0%, #047857 100%)",
    "desc": "Timun Jepun sejuk diketuk kasar dengan belakang pisau hingga merekah, dipatahkan dan digaulkan dengan minyak bijan wangi, secubit garam, bawang putih cincang dan biji bijan. Tekstur krup-krup sejuk berair, zero rasa kelat.",
    "vibe": "Sejuk meletup dalam mulut, wangi minyak bijan, pedas manja cili serpih",
    "cravingCall": "Nak mengunyah kudapan sejuk tengah malam yang rangup berair tapi zero kalori rasa bersalah.",
    "pantryTags": ["salad", "bawang"],
    "ingredients": [
      "1-2 batang timun Jepun (simpan dalam peti sejuk dulu)",
      "1-2 ulas bawang putih (cincang halus)",
      "1 sudu kecil minyak bijan tulen",
      "1 sudu kecil kicap cair (atau secubit garam)",
      "1/2 sudu kecil biji bijan sangai / cili flakes (pilihan)"
    ],
    "steps": [
      "Letak timun Jepun sejuk atas papan pemotong, ketuk permukaan dengan belakang pisau lebar atau lesung batu perlahan-lahan sampai merekah berderai (jangan hancur lumat).",
      "Patah-patahkan atau potong kasar serong — permukaan merekah yang tak rata ni rahsia sos minyak bijan meresap masuk sampai ke dalam.",
      "Masukkan timun ke dalam mangkuk, masukkan bawang putih cincang, kicap cair, dan minyak bijan.",
      "Gaul rata 10 saat, tabur bijan sangai atau cili flakes. Terus makan sejuk-sejuk — rangupnya tak boleh bincang!"
    ],
    "chefTip": "Jangan potong timun guna pisau potong lurus rata. Ketuk bagi merekah (smashed) — permukaan kasar yang merekah tu perangkap minyak bijan & kicap supaya setiap gigitan rasa bersalut sedap."
  },
  {
    "id": "ice-plant-kristal-sejuk",
    "name": "Crystal Ice Plant Sejuk Titisan Lemon (Pokok Ais)",
    "category": "salad",
    "categoryLabel": "🥗 Geng Salad Fresh",
    "time": "2 minit",
    "gear": "Mangkuk & Piring Saji",
    "bannerIcon": "❄️",
    "image": "images/ice_plant_kristal.jpg",
    "bannerGradient": "linear-gradient(135deg, #065f46 0%, #0284c7 100%)",
    "desc": "Sayur kristal pokok ais yang tular — permukaan daun dipenuhi butiran cecair jernih semula jadi. Dimakan mentah sejuk bersama perahan segar jus lemon dan minyak zaitun/bijan. Rasa masin mineral ringan, berdesir cair dalam mulut tanpa rasa kelat langsung.",
    "vibe": "Rasa berdesir 'pop' dalam mulut, sejuk berair macam ais, masin segar semula jadi",
    "cravingCall": "Nak rasa tekstur ajaib meletup macam kaviar sayur yang segar sejuk.",
    "pantryTags": ["sayur", "salad"],
    "ingredients": [
      "1 pek kecil Crystal Ice Plant segar (cuci lembut & toskan)",
      "1 hiris limau nipis atau lemon segar",
      "1 sudu kecil minyak zaitun dara atau minyak bijan",
      "Pilihan: sos salad bijan sangai (roasted sesame) untuk cicah"
    ],
    "steps": [
      "Basuh Crystal Ice Plant di bawah air mengalir secara lembut supaya butiran kristal ais semula jadinya tidak pecah.",
      "Rendam sekejap dalam mangkuk air berais 2 minit untuk maksimumkan kerangupan, kemudian toskan di atas tisu dapur.",
      "Susun di atas piring sejuk, perahkan beberapa titis jus lemon dan renjiskan minyak zaitun atau minyak bijan.",
      "Ambil guna tangan atau penyepit, kunyah mentah-mentah. Boleh cicah sedikit sos roasted sesame kalau suka berkrim."
    ],
    "chefTip": "Pokok ais ada rasa garam mineral semula jadi dalam vesikel kristalnya, jadi JANGAN tambah garam lagi. Cukup sedikit asid lemon untuk naikkan kesegaran air di dalamnya."
  },
  {
    "id": "kacang-manis-snap-peas-mentah",
    "name": "Sugar Snap Peas Mentah Rendam Ais & Cicah Bijan",
    "category": "salad",
    "categoryLabel": "🥗 Geng Salad Fresh",
    "time": "3 minit",
    "gear": "Mangkuk Air Batu",
    "bannerIcon": "🫛",
    "image": "images/snap_peas_mentah.jpg",
    "bannerGradient": "linear-gradient(135deg, #166534 0%, #15803d 100%)",
    "desc": "Kacang manis rangup segar (sugar snap peas) yang dibuang urat tepi dan direndam dalam air ais. Dimakan mentah rangup krup-krup dengan rasa manis berair macam buah, zero kelat, dicicah bersama sos bijan sangai atau mayo.",
    "vibe": "Krup-krup padat berisi, manis semula jadi kacang muda, lemak sos bijan",
    "cravingCall": "Nak mengunyah kudapan rangup manis yang boleh makan macam kerepek tapi 100% sayur segar.",
    "pantryTags": ["sayur", "salad"],
    "ingredients": [
      "150g sugar snap peas (kacang manis muda)",
      "1 mangkuk air sejuk + ketulan ais",
      "1-2 sudu besar sos roasted sesame (Kewpie) atau mayo lemon",
      "Secubit biji bijan sangai untuk hiasan"
    ],
    "steps": [
      "Patahkan tangkai atas kacang dan tarik ke bawah untuk membuang urat serat di kedua-dua belah sisi kelongsong kacang.",
      "Campakkan ke dalam mangkuk air berais selama 3-5 minit. Air ais akan menegangkan sel kacang menjadikannya ultra rangup bila digigit.",
      "Angkat dan lap kering dengan tisu dapur.",
      "Hidang dalam mangkuk bersama mangkuk kecil sos bijan sangai di sebelah untuk dicicah sambil lepak malam."
    ],
    "chefTip": "Pastikan beli sugar snap peas (kelongsong gemuk membuncit berisi kacang), bukan snow peas (kacang parang leper). Snap peas ada dinding tebal yang berair dan sangat manis dimakan mentah."
  },
  {
    "id": "batang-brokoli-crispy-ais",
    "name": "Batang Brokoli Jejari Krup-Krup Rendam Ais",
    "category": "salad",
    "categoryLabel": "🥗 Geng Salad Fresh",
    "time": "5 minit",
    "gear": "Pengupas Kulit (Peeler) & Pisau",
    "bannerIcon": "🥦",
    "image": "images/batang_brokoli_ais.jpg",
    "bannerGradient": "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    "desc": "Bahagian batang brokoli yang ramai orang selalu buang, dikupas tebal kulit luarnya sehingga tinggal teras isi hijau muda yang lutsinar. Dihiris jejari dan direndam ais batu — rasa manis sejuk rangup sebiji macam sengkuang cina, sifar kelat.",
    "vibe": "Rangup manis macam sengkuang, berair sejuk, sedap kunyah tak henti",
    "cravingCall": "Nak snek sayur bajet yang ada di dapur tapi rasa macam kudapan premium Jepun.",
    "pantryTags": ["sayur", "salad"],
    "ingredients": [
      "1-2 batang brokoli (guna baki batang bila dah potong bunganya)",
      "1 mangkuk air ais batu",
      "Secubit garam halus & lada hitam hancur",
      "Pilihan: 1 sudu kecil mayo Kewpie atau pencicah kicap cili"
    ],
    "steps": [
      "Gunakan peeler atau pisau untuk kupas lapisan kulit luar batang brokoli yang berserat keras sehingga nampak isi tengahnya yang putih kehijauan cerah.",
      "Hiris batang menjadi bentuk jejari mancis (baton) atau kepingan bulat nipis.",
      "Rendam hirisan dalam mangkuk air ais batu selama 5 minit — hirisan akan melengkung rangup dan serap kesejukan.",
      "Toskan air, taburkan secubit garam halus dan lada hitam segar, atau cicah mayo. Kunyah mentah sambil layan movie!"
    ],
    "chefTip": "Kunci utama ialah kupas kulit luar sampai betul-betul habis serat kerasnya. Isi tengah teras brokoli ialah bahagian paling manis dalam seluruh pokok brokoli — manis semula jadi tanpa setitik gula."
  }
];

const newHealthMetrics = {
  "timun-jepun-ketuk-bijan": { level: "bagus", label: "🟢 Bagus & Sihat", desc: "Super rendah kalori (~35 kcal), hidrasi tinggi, serat segar tak terjejas haba dan wangi minyak bijan berlemak sihat." },
  "ice-plant-kristal-sejuk": { level: "bagus", label: "🟢 Bagus & Sihat", desc: "Tinggi mineral semula jadi, serat larut & antioksidan, tanpa kolesterol. Melegakan tekak sebelum tidur." },
  "kacang-manis-snap-peas-mentah": { level: "bagus", label: "🟢 Bagus & Sihat", desc: "Kaya vitamin C & serat manis semula jadi, indeks glisemik rendah dan mengenyangkan tanpa membebankan perut." },
  "batang-brokoli-crispy-ais": { level: "bagus", label: "🟢 Bagus & Sihat", desc: "Teras serat larut prebiotik terbaik untuk usus, vitamin C utuh tanpa rosak haba, kalori sifar rasa bersalah." }
};

let appContent = fs.readFileSync('app.js', 'utf8');

const matchRecipes = appContent.match(/\r?\n\];\r?\nconst HEALTH_METRICS = \{/);
if (!matchRecipes) {
  console.error('Marker not found in app.js!');
  process.exit(1);
}
const recipesEndPos = matchRecipes.index;

const recipesFormatted = ',\n' + newRecipes.map(r => '  ' + JSON.stringify(r, null, 2).replace(/\n/g, '\n  ')).join(',\n');
const healthMetricsFormatted = Object.entries(newHealthMetrics).map(([k, v]) => `  "${k}": ${JSON.stringify(v)},`).join('\n');

const healthMetricsMatch = appContent.match(/const HEALTH_METRICS = \{\r?\n/);
const healthMetricsPos = healthMetricsMatch.index + healthMetricsMatch[0].length;

appContent = appContent.substring(0, recipesEndPos) + recipesFormatted + appContent.substring(recipesEndPos);

const newHealthMetricsMatch = appContent.match(/const HEALTH_METRICS = \{\r?\n/);
const newHealthMetricsPos = newHealthMetricsMatch.index + newHealthMetricsMatch[0].length;
appContent = appContent.substring(0, newHealthMetricsPos) + healthMetricsFormatted + '\n' + appContent.substring(newHealthMetricsPos);

fs.writeFileSync('app.js', appContent, 'utf8');
console.log('Done injecting 4 crunchy recipes into app.js');
