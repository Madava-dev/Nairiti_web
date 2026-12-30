/* =========================================================
   DATA WEBSITE NAIRITI GRHA
   Jika index.html ditaruh di folder utama, ubah IMG_BASE menjadi "img/"
   ========================================================= */
const IMG_BASE = "../img/";

const HERO_PHOTO = {
  src: `${IMG_BASE}background.jpeg`,
  label: "Foto Utama Nairiti Grha",
  sublabel: "Taruh file di: img/background.jpeg",
};

const FAMILY_MEMBERS = [
  {
    id: 1,
    role: "Nairiti Grha",
    name: "Melka Marfella",
    nickname: "si smart pipel",
    image: `${IMG_BASE}melka.jpg`,
    objectPosition: "center 50%",
    accent: "#60a5fa",
    description:
      "Anggota keluarga kami yang kerjaannya bikin KTI, dia jago dalam bidang itu... orangnya seru dan topiknya kadang berat lohh yaaa, tapi ngobrol sama dia berasa nambah iq 🤓",
    facts: [],
  },
  {
    id: 2,
    role: "Nairiti Grha",
    name: "Putra(Codetz)",
    nickname: "buaya lepas kandang",
    image: `${IMG_BASE}putra.jpeg`,
    objectPosition: "center 30%",
    accent: "#38bdf8",
    description:
      "Si paling usil yang selalu bikin cair suasana, kadang bikin kesal tapi entah kenapa selalu ada penghalang yang bikin kita ga pernah bisa marah sama orang ini, bawaannya pengen ketawa terus jadinya gabisa marah",
    facts: [],
  },
  {
    id: 3,
    role: "Nairiti Grha",
    name: "Dhira",
    nickname: "dingin tapi sayang 🥶",
    image: `${IMG_BASE}dhira.jpeg`,
    objectPosition: "center 40%",
    accent: "#fb923c",
    description:
      "Awalnya emang mencekam, aura tante nya kuat banget, tapi walau dia agak kaku dan terlihat begitu cuek, sebenernya dia penyayang, keliatan dari cara dia yang selalu ngasi feedback berupa komentar dan saran di setiap hal yang menurut dia ga sreg, sehingga ketahuan deh kalau dia sebenernya peduli wkwk",
    facts: [],
  },
  {
    id: 4,
    role: "Nairiti Grha",
    name: "Pari",
    nickname: "komandan tempur",
    image: `${IMG_BASE}pari.jpeg`,
    objectPosition: "center 42%",
    accent: "#f59e0b",
    description:
      "Auranya komandan banget lahh, dia terlihat kaku tapi disatu sisi dia juga fleksibel orangnya, dibalik caranya dia memimpin dan ketegasannya yang membuat orang lain segan kepadanya, sebenernya dia orang yang jahil, suka banget bercanda dan ngusilin orang, intinya dia tu terlihat 180 derajat berbeda sewaktu lagi bertugas dan sewaktu lagi sama keluarga ini",
    facts: [],
  },
  {
    id: 5,
    role: "Nairiti Grha",
    name: "Aldi",
    nickname: "Starboynya Nairiti",
    image: `${IMG_BASE}aldi.jpg`,
    objectPosition: "center 38%",
    accent: "#eab308",
    description:
      "Bro ini benar benar fashionable, perawakannya keren, halus dan terlihat sopan, tapi kalau sama kita.... , dawgg bercandanya kurang ajar emang, asik orangnya enak diajak ngobrol dan gak perhitungan, dia bares banget ke keluarga",
    facts: [],
  },
  {
    id: 6,
    role: "Nairiti Grha",
    name: "Juli",
    nickname: "el potensial",
    image: `${IMG_BASE}juli.jpg`,
    objectPosition: "center 44%",
    accent: "#f97316",
    description:
      "Jujur king juli ini orangnya asik dan dia juga baik ga pernah kira kira kalau nolong orang, dia tu orang yang potensinya gede banget jujur, dia jarang banget ngeluh, hemat banget dan juga dia selalu mau mendorong dirinya lebih lagi dan belajar demi cita citanya, dulu dia sempat bilang mau punya 10 cewek 🗿 gatau sih ini bercanda atau serius",
    facts: [],
  },
  {
    id: 7,
    role: "Nairiti Grha",
    name: "Suci",
    nickname: "si bikin meriah",
    image: `${IMG_BASE}suci.jpg`,
    objectPosition: "center 48%",
    accent: "#4ade80",
    description:
      "Nahh kalau si Suci ini lucu nihh, dia tu unik di awal dia lumayan banyak dramanya, tapi lama kelamaan dia dan kita mulai memahami satu sama lain, tanpa disadari dia berperan besar, andaisaja dulu dia ga kayak gitu mungkin aja kita belum bisa saling mengerti karena gaada dorongan, dann sekarang dia juga yang bikin suasana jadi meriah karna pembawaan dan nada bicaranya yang seru 😄",
    facts: [],
  },
  {
    id: 8,
    role: "Nairiti Grha",
    name: "Uliantari",
    nickname: "si tenang",
    image: `${IMG_BASE}ulian.jpeg`,
    objectPosition: "center 35%",
    accent: "#f43f5e",
    description:
      "Uliantari ini strong women yang sangat tegar, dia potensinya besar, pinter juga orangnya, dia jujur awal awal ga terlalu jago ngobrol, cuman lama kelamaan dia mulai seru dan dia baik lah intinya, dia kuat banget walau banyak rintangan menghadang, aku harap kamu selalu kuat yaa sodaraku... 🥺",
    facts: [],
  },
  {
    id: 9,
    role: "Nairiti Grha",
    name: "Tika",
    nickname: "inimah introvert tapi geragas",
    image: `${IMG_BASE}tika.jpeg`,
    objectPosition: "center 55%",
    accent: "#a78bfa",
    description:
      "Sebenernya awalnya tuh mikir tika ini emang se introvert itu orangnya, tapi lama kelamaan... lohh kok gragasss, jujur orangnya asik dan agak mind blowing sihh, banyak fakta dari tika yang bikin kita ga nyangka kalau tika bisa kaya gitu.",
    facts: [],
  },
  {
    id: 10,
    role: "Nairiti Grha",
    name: "Louisa",
    nickname: "celeng baik hati",
    image: `${IMG_BASE}louisa.jpg`,
    objectPosition: "center 45%",
    accent: "#2dd4bf",
    description:
      "Jujurr yang ini sihh asik banget, bercandanya kayak anak anak, lucu aja gitu trus orangnya juga usil dan asbun parahh, dia kelihatan periang dan juga dia baik hati, btw makasi ya dulu udah anter aku pulang hehe 😊",
    facts: [],
  },
  {
    id: 11,
    role: "Nairiti Grha",
    name: "Tutik Cantik",
    nickname: "koncreng",
    image: `${IMG_BASE}tutik.jpg`,
    objectPosition: "center 55%",
    accent: "#f472b6",
    description:
      "Nahh si tutik ini si paling gabisa diem, ada aja tingkahnya, banyak gerakan tambahannya, tapi gitu gitu dia care sama saudara dan juga orangnya agak hectic dan konyol sihh, tapi jujur kalau ga ada ni orang tu rasanya ga lengkap, kayak sepi aja gitu gaada yang bikin ribut",
    facts: [],
  },
  {
    id: 12,
    role: "Nairiti Grha",
    name: "Rediasih",
    nickname: "si pencoba",
    image: `${IMG_BASE}rediasih.jpeg`,
    objectPosition: "center 60%",
    accent: "#34d399",
    description:
      "Rediasih ini ga kalah unik, dia itu sebenernya orang yang ga mau nge stuck di situ situ aja, dia orang yang pengen nyoba banyak hall dan juga pengen dapet pengalaman baru, tapii kadang kadang dia sering ketimpa sama rasa takut atau gak PD nya dia, jujur orangnya lucu dimataku mirip boneka beruang ku 🗿",
    facts: [],
  },
  {
    id: 13,
    role: "Nairiti Grha",
    name: "Chandra",
    nickname: "Anomali Gragass",
    image: `${IMG_BASE}chandra.jpeg`,
    objectPosition: "44% center",
    accent: "#e879f9",
    description:
      "aseli yang ini gragas nya gak karuan, asbun brutal gak ketulungan, tapi gini gini dia smart pipel, minusnya agak plenger aja, yang mau cod sekalian sama kandangnya bisa DM atau chat personal saya ya",
    facts: [],
  },
  {
    id: 14,
    role: "Nairiti Grha",
    name: "Yoni",
    nickname: "si paling anggunly",
    image: `${IMG_BASE}yoni.jpeg`,
    objectPosition: "center 34%",
    accent: "#ec4899",
    description:
      "Yoni ini ruwetnya minta ampunn model nya tuhh ngemodel banget, tapi gini gini Yoni tu berprestasi dan sangat sangat mengembangkan bakat yang memang sudah menjadi ciri khas dirinya, kayak model dan MC, segala jenis kegiatan yang mengandalkan suara kayaknya dia bisa, MC bisa kidung bisa nyanyi juga bisa",
    facts: [
      "Sepaket sama Tutik",
      "Segala kegiatan yang mengandalkan suara: MC, kidung, dan nyanyi",
    ],
  },
  {
    id: 15,
    role: "Nairiti Grha",
    name: "Lestari",
    nickname: "EVERMOR JAYAAA🔥🔥🔥",
    image: `${IMG_BASE}lestari.jpeg`,
    objectPosition: "center 35%",
    rotate: "-90deg",
    scale: 1.5,
    accent: "#f87171",
    description:
      "Lestari ini ketuaa geng lohh, walau sekarang dia terlihat gempal dan imut, dulu dia kurus btw, Lestari tu agak bandel suka asbun dan lain lain, tingkahnya yang nyeleneh bikin suasana lawak yang seru aja gitu, dan ga lengkap rasanya kalau gaada dia",
    facts: [],
  },
  {
    id: 16,
    role: "Nairiti Grha",
    name: "Bhawana Madawa",
    nickname: "atmin baik hati",
    image: `${IMG_BASE}bhawana.jpeg`,
    objectPosition: "49% 52%",
    accent: "#fbbf24",
    description:
      "Yaaa creator web ini, gaada kata kata sih, cuma mau bilang makasi udah hadir di hidupku dan maaf kalau aku punya salah baik yang disengaja ataupun tidak di sengaja.",
    facts: [
      "Creator website Nairiti Grha",
      "Juara I Lomba Senam Nangun Sat Kerthi Loka Bali",
    ],
  },
];

/* 16 Foto Album Kenangan */
const MEMORIES = [
  {
    image: `${IMG_BASE}awal awal.jpg`,
    title: "Awal-Awal",
    location: "Nairiti Grha",
    accent: "#f59e0b",
    description:
      "Ini dulu waktu kita awal awal, waktu belum stabil guyss, waktu nyari batch dann darisana kita mulai mengerti satu sama lain, inget ga waktu putra gendong lestari?, inget juga ga waktu kita di teriakin kak indira karna ga bantu nyari batch, inget ga waktu aku nyariin batch nya putra tapi malah ditagih sama kakaknya?",
  },
  {
    image: `${IMG_BASE}bunkasai.jpg`,
    title: "Bunkasai",
    location: "SMA Negeri Bali Mandara",
    accent: "#f472b6",
    description:
      "Ini event jejepangan yang seru banget sihhh, bisa bisanya dikala kita yang sibuk dengan tugas masing masing, sempet sempetnya kita foto bareng",
  },
  {
    image: `${IMG_BASE}kemah 2.jpg`,
    title: "Kemah di Wanagiri (1)",
    location: "Wanagiri",
    accent: "#38bdf8",
    description:
      "Ini waktu kita kemah di wanagiri, dinginn banget yaaa, tapi seru sih",
  },
  {
    image: `${IMG_BASE}kemah 3.jpg`,
    title: "Kemah di Wanagiri (2)",
    location: "Wanagiri",
    accent: "#38bdf8",
    description:
      "Ini waktu kita kemah di wanagiri, dinginn banget yaaa, tapi seru sih",
  },
  {
    image: `${IMG_BASE}pagelaran.jpg`,
    title: "Nonton Pagelaran Kakaknya (1)",
    location: "Aula Sekolah",
    accent: "#fb923c",
    description:
      "Ini waktu kita nonton pagelaran kakaknya, jujur waktu pagelaran itu juga pertanda bahwa kita sebentar lagi berpisah sama kakak kakaknya huhuhu",
  },
  {
    image: `${IMG_BASE}pagelaran 2.jpg`,
    title: "Nonton Pagelaran Kakaknya (2)",
    location: "Aula Sekolah",
    accent: "#fb923c",
    description:
      "Ini waktu kita nonton pagelaran kakaknya, jujur waktu pagelaran itu juga pertanda bahwa kita sebentar lagi berpisah sama kakak kakaknya huhuhu",
  },
  {
    image: `${IMG_BASE}pentas.JPG`,
    title: "Pentas Random (1)",
    location: "Panggung Sekolah",
    accent: "#eab308",
    description: "Jujurrr ini gatau pentas apaa tapi random banget wkwkk",
  },
  {
    image: `${IMG_BASE}pentas 2.jpg`,
    title: "Pentas Random (2)",
    location: "Panggung Sekolah",
    accent: "#eab308",
    description: "Jujurrr ini gatau pentas apaa tapi random banget wkwkk",
  },
  {
    image: `${IMG_BASE}sosialisasi.jpg`,
    title: "Sosialisasi Kakak Alumni",
    location: "SMA Negeri Bali Mandara",
    accent: "#60a5fa",
    description: "Ini waktu kita habis dapet sosialisasi dari kakak alumninya",
  },
  {
    image: `${IMG_BASE}rapat 1.jpg`,
    title: "Rapat Grha (1)",
    location: "Nairiti Grha",
    accent: "#4ade80",
    description:
      "Ini foto waktu rapat grha, yaa acara kumpul kumpul gitu lah, biasanya ada aja pembahasannya, dann biasanya di akhir sesi tu auto jadi sesi foto bersama wkwkw",
  },
  {
    image: `${IMG_BASE}rapat 2.jpg`,
    title: "Rapat Grha (2)",
    location: "Nairiti Grha",
    accent: "#4ade80",
    description:
      "Ini foto waktu rapat grha, yaa acara kumpul kumpul gitu lah, biasanya ada aja pembahasannya, dann biasanya di akhir sesi tu auto jadi sesi foto bersama wkwkw",
  },
  {
    image: `${IMG_BASE}gc dorm.jpg`,
    title: "General Cleaning Dorm Putri",
    location: "Dorm Putri",
    accent: "#2dd4bf",
    description:
      "Ini waktu dorm putri nya lagi general cleaning, sempet sempetnya sesi potret lohh yaa",
  },
  {
    image: `${IMG_BASE}random.jpg`,
    title: "Foto Random (1)",
    location: "Nairiti Grha",
    accent: "#a78bfa",
    description: "Ini nihh ada foto randomm kaliann beberapaa",
  },
  {
    image: `${IMG_BASE}random (2).jpg`,
    title: "Foto Random (2)",
    location: "Nairiti Grha",
    accent: "#a78bfa",
    description: "Ini nihh ada foto randomm kaliann beberapaa",
  },
  {
    image: `${IMG_BASE}random (3).jpg`,
    title: "Foto Random (3)",
    location: "Nairiti Grha",
    accent: "#a78bfa",
    description: "Ini nihh ada foto randomm kaliann beberapaa",
  },
  {
    image: `${IMG_BASE}gay.jpg`,
    title: "Pasangan Gay",
    location: "Nairiti Grha",
    accent: "#f43f5e",
    description: "Oooo yang ini pasangan gay",
  },
];

const NOSTALGIA_QUOTES = [
  "Inget ga waktu itu?",
  "Bersyukur banget bisa ada di keluarga ini 🧡",
  "Rasanya baru kemarin kumpul bareng, eh udah sejauh ini aja...",
  "Dari bercandaan receh sampai obrolan berat, semuanya bikin kangen.",
  "Apa pun kesibukannya nanti, Nairiti Grha tetap rumah buat kita pulang.",
  "Satu foto, seribu cerita yang nggak bakal tergantikan.",
  "Kalau kangen suasana rame, buka album ini lagi ya!",
  "Terima kasih udah saling mengerti dan bertahan sejauh ini.",
  "Jaga kesehatan ya semuanya, nanti kita kumpul lagi lengkap!",
];

/* =========================================================
   HELPER PLACEHOLDER SVG
   ========================================================= */
function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createPlaceholderSVG(label, sublabel, accent = "#f59e0b") {
  const svg = `
    <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1a2130" />
          <stop offset="100%" stop-color="#10141c" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.34" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#bg)" />
      <rect width="800" height="1000" fill="url(#glow)" />
      <circle cx="400" cy="400" r="105" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="3" />
      <path d="M352 440 L388 395 L418 426 L444 388 L470 440 Z" fill="${accent}" fill-opacity="0.45" />
      <circle cx="430" cy="360" r="16" fill="${accent}" fill-opacity="0.65" />
      <text x="400" y="575" text-anchor="middle" fill="#f5f1e8" font-family="Arial, sans-serif" font-size="34" font-weight="bold">${escapeXml(label)}</text>
      <text x="400" y="622" text-anchor="middle" fill="#a3abbd" font-family="Arial, sans-serif" font-size="22">${escapeXml(sublabel)}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function setSafeImage(
  imgEl,
  src,
  label,
  sublabel,
  accent,
  objectPosition,
  rotate = "0deg",
  scale = 1,
) {
  const fallback = createPlaceholderSVG(label, sublabel, accent);
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = fallback;
    imgEl.style.objectPosition = "center center";
    imgEl.style.setProperty("--img-rot", "0deg");
    imgEl.style.setProperty("--img-scale", "1");
  };
  if (objectPosition) imgEl.style.objectPosition = objectPosition;
  imgEl.style.setProperty("--img-rot", rotate);
  imgEl.style.setProperty("--img-scale", String(scale));
  imgEl.src = src;
}

/* =========================================================
   1. INTRO MERIAH: PAPAN BESAR + MASKOT + FOTO 3D + KONFETI
   ========================================================= */
const mascotIntro = document.getElementById("mascotIntro");
const introStage = document.getElementById("introStage");
const introSignBoard = document.getElementById("introSignBoard");
const introRunner = document.getElementById("introRunner");
const introPhotoGallery = document.getElementById("introPhotoGallery");
const introFxCanvas = document.getElementById("introFxCanvas");
const introProgressBar = document.getElementById("introProgressBar");
const skipIntroBtn = document.getElementById("skipIntroBtn");

const mascotDock = document.getElementById("mascotDock");
const mascotWidgetBtn = document.getElementById("mascotWidgetBtn");
const bubbleClose = document.getElementById("bubbleClose");
const bubbleText = document.getElementById("bubbleText");
const bubbleNext = document.getElementById("bubbleNext");

const fxCtx = introFxCanvas.getContext("2d");
let introFinished = false;
let introTimers = [];
let introPhase = "idle";
let fxRafId = null;
let introStartTime = 0;
let pendingRosterIntro = false;

const INTRO_TOTAL_MS = 6100;
const dustPuffs = [];
const sparks = [];
const windLines = [];
const ambientMotes = [];
const bokehOrbs = [];
const shockwaves = [];
const confetti = [];
const CONFETTI_COLORS = [
  "#fbbf24",
  "#f97316",
  "#fff7ed",
  "#f472b6",
  "#38bdf8",
  "#4ade80",
  "#a78bfa",
];

function renderIntroPhotoWall() {
  if (!introPhotoGallery) return;
  introPhotoGallery.innerHTML = "";
  const pickIndices = [0, 1, 2, 4, 9, 12];

  pickIndices.forEach((memIdx, slotIdx) => {
    const memory = MEMORIES[memIdx];
    if (!memory) return;

    const slot = document.createElement("div");
    slot.className = `intro-photo-slot p-pos-${slotIdx}`;

    const card = document.createElement("div");
    card.className = "intro-photo-card";

    const tape = document.createElement("span");
    tape.className = "intro-photo-tape";

    const frame = document.createElement("div");
    frame.className = "intro-photo-frame";

    const img = document.createElement("img");
    img.alt = "";
    img.draggable = false;
    setSafeImage(
      img,
      memory.image,
      memory.title,
      memory.location,
      memory.accent,
    );
    frame.appendChild(img);

    const label = document.createElement("div");
    label.className = "intro-photo-label";
    label.textContent = memory.title;

    card.append(tape, frame, label);
    slot.appendChild(card);
    introPhotoGallery.appendChild(slot);
  });
}

function handleIntroParallax(e) {
  if (introFinished) return;
  const nx = (e.clientX / window.innerWidth - 0.5) * 2;
  const ny = (e.clientY / window.innerHeight - 0.5) * 2;
  mascotIntro.style.setProperty("--px", `${(-nx * 16).toFixed(1)}px`);
  mascotIntro.style.setProperty("--py", `${(-ny * 10).toFixed(1)}px`);
}

function resizeFxCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  introFxCanvas.width = w * dpr;
  introFxCanvas.height = h * dpr;
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function seedAtmosphere() {
  ambientMotes.length = 0;
  bokehOrbs.length = 0;

  for (let i = 0; i < 46; i++) {
    ambientMotes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.3 + Math.random() * 2.8,
      vx: -0.25 + Math.random() * 0.5,
      vy: -0.2 - Math.random() * 0.45,
      alpha: 0.2 + Math.random() * 0.55,
      hue: Math.random() > 0.4 ? "251, 191, 36" : "253, 186, 116",
    });
  }
  for (let i = 0; i < 14; i++) {
    bokehOrbs.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 22 + Math.random() * 48,
      vx: -0.18 + Math.random() * 0.36,
      vy: -0.15 - Math.random() * 0.25,
      alpha: 0.05 + Math.random() * 0.08,
      color: i % 3 === 0 ? "244, 114, 182" : "251, 191, 36",
    });
  }
}

function spawnRopeSnapSparks(leftX, rightX, y) {
  [leftX, rightX].forEach((x) => {
    for (let i = 0; i < 12; i++) {
      dustPuffs.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 4.4,
        vy: -0.9 - Math.random() * 2.6,
        r: 8 + Math.random() * 12,
        grow: 0.55 + Math.random() * 0.45,
        alpha: 0.48 + Math.random() * 0.22,
        fade: 0.015 + Math.random() * 0.01,
        color: "254, 215, 170",
      });
    }
    for (let i = 0; i < 10; i++) {
      sparks.push({
        x: x + (Math.random() - 0.5) * 18,
        y,
        vx: (Math.random() - 0.5) * 5.8,
        vy: -2.0 - Math.random() * 3.8,
        gravity: 0.16,
        r: 1.8 + Math.random() * 2.4,
        alpha: 0.95,
        color: Math.random() > 0.35 ? "251, 191, 36" : "255, 251, 235",
      });
    }
  });
}

function spawnLandBurst(centerX, groundY) {
  shockwaves.push({ x: centerX, y: groundY - 4, r: 22, vr: 11.5, alpha: 0.85 });

  for (let i = 0; i < 42; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    dustPuffs.push({
      x: centerX + dir * (10 + Math.random() * 58),
      y: groundY - Math.random() * 16,
      vx: dir * (3.0 + Math.random() * 7.8),
      vy: -0.8 - Math.random() * 4.2,
      r: 14 + Math.random() * 24,
      grow: 0.9 + Math.random() * 0.8,
      alpha: 0.68 + Math.random() * 0.24,
      fade: 0.01 + Math.random() * 0.007,
      color: Math.random() > 0.3 ? "254, 215, 170" : "234, 179, 130",
    });
  }
  for (let i = 0; i < 28; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    sparks.push({
      x: centerX + dir * (Math.random() * 48),
      y: groundY - 6,
      vx: dir * (2.2 + Math.random() * 7.4),
      vy: -3.6 - Math.random() * 5.6,
      gravity: 0.18,
      r: 2.2 + Math.random() * 2.8,
      alpha: 0.96,
      color: Math.random() > 0.35 ? "251, 191, 36" : "255, 247, 237",
    });
  }
}

function spawnConfettiBurst(centerX, centerY) {
  for (let i = 0; i < 72; i++) {
    const angle = -Math.PI * 0.86 + Math.random() * Math.PI * 0.72;
    const speed = 4.6 + Math.random() * 8.4;
    confetti.push({
      x: centerX + (Math.random() - 0.5) * 90,
      y: centerY + (Math.random() - 0.5) * 30,
      vx:
        Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.85 +
        (Math.random() - 0.5) * 5.5,
      vy: -4.5 - Math.random() * 8.5,
      gravity: 0.17 + Math.random() * 0.05,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.24,
      wobble: Math.random() * Math.PI * 2,
      alpha: 1,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    });
  }
}

function spawnVerticalWindLine(fast = false) {
  const spread = Math.min(540, window.innerWidth * 0.8);
  windLines.push({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * spread,
    y: window.innerHeight * 0.88 + Math.random() * 60,
    len: (fast ? 72 : 46) + Math.random() * 85,
    vy: (fast ? 19 : 12) + Math.random() * 11,
    alpha: (fast ? 0.26 : 0.15) + Math.random() * 0.18,
    width: 1.2 + Math.random() * 1.6,
  });
}

function measureIntroDrop() {
  const signRect = introSignBoard.getBoundingClientRect();
  const runnerRect = introRunner.getBoundingClientRect();
  const gripYInRunner = runnerRect.top + (20 / 240) * runnerRect.height;
  const rawHangDelta = Math.round(signRect.bottom - 5 - gripYInRunner);
  const hangDelta = Math.min(rawHangDelta, -45);
  const dropStart = -Math.round(signRect.bottom + 120);

  mascotIntro.style.setProperty("--hang-y", `${hangDelta}px`);
  mascotIntro.style.setProperty("--drop-start", `${dropStart}px`);
}

function renderIntroFx(now) {
  if (introFinished) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  fxCtx.clearRect(0, 0, w, h);

  const elapsed = Math.min(now - introStartTime, INTRO_TOTAL_MS);
  introProgressBar.style.width = `${(elapsed / INTRO_TOTAL_MS) * 100}%`;

  for (const orb of bokehOrbs) {
    orb.x += orb.vx;
    orb.y += orb.vy;
    if (orb.y < -orb.r) orb.y = h + orb.r;
    if (orb.x < -orb.r) orb.x = w + orb.r;
    if (orb.x > w + orb.r) orb.x = -orb.r;

    const grad = fxCtx.createRadialGradient(
      orb.x,
      orb.y,
      0,
      orb.x,
      orb.y,
      orb.r,
    );
    grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha})`);
    grad.addColorStop(1, `rgba(${orb.color}, 0)`);
    fxCtx.fillStyle = grad;
    fxCtx.beginPath();
    fxCtx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (const m of ambientMotes) {
    m.x += m.vx;
    m.y += m.vy;
    if (m.y < -10) {
      m.y = h + 10;
      m.x = Math.random() * w;
    }
    if (m.x < -10) m.x = w + 10;
    if (m.x > w + 10) m.x = -10;

    fxCtx.beginPath();
    fxCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    fxCtx.fillStyle = `rgba(${m.hue}, ${m.alpha})`;
    fxCtx.fill();
  }

  if (introPhase === "dropping" && Math.random() < 0.6)
    spawnVerticalWindLine(false);
  if (introPhase === "falling" && Math.random() < 0.94) {
    spawnVerticalWindLine(true);
    spawnVerticalWindLine(true);
  }

  for (let i = windLines.length - 1; i >= 0; i--) {
    const line = windLines[i];
    line.y -= line.vy;
    if (introPhase !== "dropping" && introPhase !== "falling")
      line.alpha -= 0.03;
    if (line.y + line.len < 0 || line.alpha <= 0) {
      windLines.splice(i, 1);
      continue;
    }
    const grad = fxCtx.createLinearGradient(
      line.x,
      line.y,
      line.x,
      line.y + line.len,
    );
    grad.addColorStop(0, "rgba(254, 215, 170, 0)");
    grad.addColorStop(0.5, `rgba(254, 215, 170, ${line.alpha})`);
    grad.addColorStop(1, "rgba(254, 215, 170, 0)");
    fxCtx.strokeStyle = grad;
    fxCtx.lineWidth = line.width;
    fxCtx.beginPath();
    fxCtx.moveTo(line.x, line.y);
    fxCtx.lineTo(line.x, line.y + line.len);
    fxCtx.stroke();
  }

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += sw.vr;
    sw.alpha -= 0.032;
    if (sw.alpha <= 0) {
      shockwaves.splice(i, 1);
      continue;
    }
    fxCtx.save();
    fxCtx.strokeStyle = `rgba(253, 224, 71, ${sw.alpha})`;
    fxCtx.lineWidth = 3;
    fxCtx.beginPath();
    fxCtx.ellipse(sw.x, sw.y, sw.r, sw.r * 0.24, 0, 0, Math.PI * 2);
    fxCtx.stroke();
    fxCtx.restore();
  }

  for (let i = dustPuffs.length - 1; i >= 0; i--) {
    const p = dustPuffs[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.96;
    p.vy *= 0.96;
    p.r += p.grow;
    p.alpha -= p.fade;
    if (p.alpha <= 0) {
      dustPuffs.splice(i, 1);
      continue;
    }
    const grad = fxCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
    grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
    grad.addColorStop(0.55, `rgba(${p.color}, ${p.alpha * 0.45})`);
    grad.addColorStop(1, `rgba(${p.color}, 0)`);
    fxCtx.fillStyle = grad;
    fxCtx.beginPath();
    fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += s.gravity;
    s.alpha -= 0.022;
    if (s.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    fxCtx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
    fxCtx.beginPath();
    fxCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.wobble += 0.14;
    c.x += c.vx + Math.sin(c.wobble) * 1.1;
    c.y += c.vy;
    c.vx *= 0.985;
    c.vy += c.gravity;
    c.rot += c.vrot;
    if (c.y > h * 0.85) c.alpha -= 0.025;
    if (c.alpha <= 0 || c.y > h + 20) {
      confetti.splice(i, 1);
      continue;
    }
    fxCtx.save();
    fxCtx.globalAlpha = c.alpha;
    fxCtx.translate(c.x, c.y);
    fxCtx.rotate(c.rot);
    fxCtx.fillStyle = c.color;
    fxCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.cos(c.wobble));
    fxCtx.restore();
  }

  fxRafId = requestAnimationFrame(renderIntroFx);
}

function setIntroPhase(phaseClass, phaseName) {
  mascotIntro.classList.remove(
    "is-dropping",
    "is-hanging",
    "is-slipping",
    "is-falling",
    "is-landing",
    "is-getting-up",
    "is-waving",
  );
  if (phaseClass) mascotIntro.classList.add(phaseClass);
  introPhase = phaseName;
}

function handleIntroResize() {
  resizeFxCanvas();
  if (
    introPhase === "dropping" ||
    introPhase === "hanging" ||
    introPhase === "slipping"
  ) {
    measureIntroDrop();
  }
}

function finishIntro() {
  if (introFinished) return;
  introFinished = true;
  introPhase = "done";
  introTimers.forEach(clearTimeout);
  introTimers = [];
  if (fxRafId) cancelAnimationFrame(fxRafId);
  window.removeEventListener("resize", handleIntroResize);
  window.removeEventListener("mousemove", handleIntroParallax);

  setIntroPhase(null, "done");
  mascotIntro.classList.add("is-done");
  document.body.classList.remove("intro-active");

  setTimeout(() => mascotDock.classList.add("is-visible"), 320);
  if (pendingRosterIntro) {
    pendingRosterIntro = false;
    setTimeout(playRosterIntroSweep, 550);
  }
}

function startIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finishIntro();
    return;
  }

  renderIntroPhotoWall();
  resizeFxCanvas();
  seedAtmosphere();
  measureIntroDrop();

  // Paksa reflow supaya transisi foto 3D melayang masuk selalu berjalan mulus
  void mascotIntro.offsetWidth;

  window.addEventListener("resize", handleIntroResize);
  window.addEventListener("mousemove", handleIntroParallax, { passive: true });

  introStartTime = performance.now();
  setIntroPhase("is-dropping", "dropping");
  fxRafId = requestAnimationFrame(renderIntroFx);

  introTimers.push(
    setTimeout(() => {
      introStage.classList.add("is-shake-soft");
      const r = introSignBoard.getBoundingClientRect();
      spawnRopeSnapSparks(
        r.left + r.width * 0.15,
        r.left + r.width * 0.85,
        r.top,
      );
    }, 540),
  );
  introTimers.push(
    setTimeout(() => {
      introStage.classList.remove("is-shake-soft");
      setIntroPhase("is-hanging", "hanging");
    }, 920),
  );
  introTimers.push(
    setTimeout(() => setIntroPhase("is-slipping", "slipping"), 1580),
  );
  introTimers.push(
    setTimeout(() => setIntroPhase("is-falling", "falling"), 2120),
  );
  introTimers.push(
    setTimeout(() => {
      setIntroPhase("is-landing", "landing");
      introStage.classList.add("is-shake");
      const rect = introRunner.getBoundingClientRect();
      spawnLandBurst(
        rect.left + rect.width * 0.5,
        rect.bottom - rect.height * 0.08,
      );
    }, 2540),
  );
  introTimers.push(
    setTimeout(() => {
      introStage.classList.remove("is-shake");
      setIntroPhase("is-getting-up", "getting-up");
    }, 3180),
  );
  introTimers.push(
    setTimeout(() => {
      setIntroPhase("is-waving", "waving");
      const rect = introRunner.getBoundingClientRect();
      spawnConfettiBurst(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.25,
      );
    }, 3680),
  );
  introTimers.push(setTimeout(finishIntro, INTRO_TOTAL_MS));
}

skipIntroBtn.addEventListener("click", finishIntro);
startIntro();

/* Pesan Nostalgia Maskot */
let currentQuoteIdx = -1;
function showNextNostalgiaQuote(openIfClosed = true) {
  currentQuoteIdx = (currentQuoteIdx + 1) % NOSTALGIA_QUOTES.length;
  const quote = NOSTALGIA_QUOTES[currentQuoteIdx];

  mascotWidgetBtn.classList.remove("is-hop");
  void mascotWidgetBtn.offsetWidth;
  mascotWidgetBtn.classList.add("is-hop");

  if (openIfClosed && !mascotDock.classList.contains("bubble-open")) {
    bubbleText.textContent = quote;
    mascotDock.classList.add("bubble-open");
    return;
  }
  bubbleText.classList.add("is-swapping");
  setTimeout(() => {
    bubbleText.textContent = quote;
    bubbleText.classList.remove("is-swapping");
  }, 160);
}

mascotWidgetBtn.addEventListener("click", () => showNextNostalgiaQuote(true));
bubbleNext.addEventListener("click", () => showNextNostalgiaQuote(true));
bubbleClose.addEventListener("click", () =>
  mascotDock.classList.remove("bubble-open"),
);

/* =========================================================
   2. FOTO UTAMA
   ========================================================= */
setSafeImage(
  document.getElementById("heroImg"),
  HERO_PHOTO.src,
  HERO_PHOTO.label,
  HERO_PHOTO.sublabel,
  "#f59e0b",
);

/* =========================================================
   3. SELECTION ANGGOTA KELUARGA + OVERLAY SAMPING
   ========================================================= */
const anggotaSection = document.getElementById("anggota");
const selectionStage = document.getElementById("selectionStage");
const memberTrack = document.getElementById("memberTrack");
const prevMemberBtn = document.getElementById("prevMember");
const nextMemberBtn = document.getElementById("nextMember");
const detailEmpty = document.getElementById("detailEmpty");

const characterDetail = document.getElementById("characterDetail");
const closeDetailBtn = document.getElementById("closeDetail");
const detailPrevBtn = document.getElementById("detailPrevBtn");
const detailNextBtn = document.getElementById("detailNextBtn");
const detailImg = document.getElementById("detailImg");
const detailRole = document.getElementById("detailRole");
const detailName = document.getElementById("detailName");
const detailAlias = document.getElementById("detailAlias");
const detailDesc = document.getElementById("detailDesc");
const detailFacts = document.getElementById("detailFacts");
const miniRoster = document.getElementById("miniRoster");

let activeMemberIndex = -1;
let hasDragged = false;
let hasPlayedRosterIntro = false;
let isSweepingRoster = false;
let sweepRafId = null;
let sweepTimeoutId = null;

function renderMemberCards() {
  memberTrack.innerHTML = "";
  miniRoster.innerHTML = "";

  FAMILY_MEMBERS.forEach((member, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "member-card";
    card.style.setProperty("--card-accent", member.accent);
    card.setAttribute("role", "option");
    card.setAttribute("aria-selected", "false");
    card.dataset.index = idx;

    const img = document.createElement("img");
    img.alt = `Foto ${member.name}`;
    img.draggable = false;
    setSafeImage(
      img,
      member.image,
      member.name,
      member.image,
      member.accent,
      member.objectPosition,
      member.rotate,
      member.scale,
    );

    const indexTag = document.createElement("span");
    indexTag.className = "card-index";
    indexTag.textContent = String(idx + 1).padStart(2, "0");

    const pickTag = document.createElement("span");
    pickTag.className = "card-pick-hint";
    pickTag.textContent = "Lihat";

    const caption = document.createElement("div");
    caption.className = "card-caption";

    const nameEl = document.createElement("span");
    nameEl.className = "card-name";
    nameEl.textContent = member.name;

    const nickEl = document.createElement("span");
    nickEl.className = "card-nickname";
    nickEl.textContent = `(${member.nickname})`;

    caption.append(nameEl, nickEl);
    card.append(img, indexTag, pickTag, caption);

    card.addEventListener("mouseenter", () => {
      memberTrack.classList.add("is-hovering");
      card.classList.add("is-hovered");
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-hovered");
      memberTrack.classList.remove("is-hovering");
    });
    card.addEventListener("click", () => {
      if (hasDragged) return;
      cancelRosterSweep();
      selectMember(idx);
    });
    memberTrack.appendChild(card);

    const avatarBtn = document.createElement("button");
    avatarBtn.type = "button";
    avatarBtn.className = "mini-avatar";
    avatarBtn.style.setProperty("--mini-accent", member.accent);
    avatarBtn.title = member.name;
    avatarBtn.setAttribute("aria-label", `Pilih ${member.name}`);

    const avatarImg = document.createElement("img");
    avatarImg.alt = member.name;
    setSafeImage(
      avatarImg,
      member.image,
      member.name,
      member.image,
      member.accent,
      member.objectPosition,
      member.rotate,
      member.scale,
    );
    avatarBtn.appendChild(avatarImg);
    avatarBtn.addEventListener("click", () => selectMember(idx));
    miniRoster.appendChild(avatarBtn);
  });
}

function updateModalLock() {
  const isOpen = !characterDetail.classList.contains("is-hidden");
  document.body.classList.toggle(
    "modal-lock",
    isOpen && window.innerWidth <= 860,
  );
}

function selectMember(idx) {
  activeMemberIndex = idx;
  const member = FAMILY_MEMBERS[idx];

  memberTrack.querySelectorAll(".member-card").forEach((card, i) => {
    card.setAttribute("aria-selected", String(i === idx));
    card.classList.remove("is-hovered");
  });
  memberTrack.classList.remove("is-hovering");

  miniRoster.querySelectorAll(".mini-avatar").forEach((btn, i) => {
    btn.classList.toggle("active", i === idx);
  });

  characterDetail.style.setProperty("--hero-accent", member.accent);
  selectionStage.classList.add("detail-open");
  detailEmpty.classList.add("is-hidden");
  characterDetail.classList.remove("is-hidden", "swap-anim");
  void characterDetail.offsetWidth;
  characterDetail.classList.add("swap-anim");

  setSafeImage(
    detailImg,
    member.image,
    member.name,
    member.image,
    member.accent,
    member.objectPosition,
    member.rotate,
    member.scale,
  );
  detailImg.alt = `Foto profil ${member.name}`;
  detailRole.textContent = `${member.role} • #${String(idx + 1).padStart(2, "0")}`;
  detailName.textContent = member.name;
  detailAlias.textContent = `(${member.nickname})`;
  detailDesc.textContent = member.description;

  detailFacts.innerHTML = "";
  if (member.facts && member.facts.length > 0) {
    member.facts.forEach((fact) => {
      const li = document.createElement("li");
      li.textContent = fact;
      detailFacts.appendChild(li);
    });
  } else {
    const li = document.createElement("li");
    li.className = "is-placeholder";
    li.textContent = "Fakta unik sedang disiapkan — update menyusul!";
    detailFacts.appendChild(li);
  }
  updateModalLock();
}

function clearMemberSelection() {
  activeMemberIndex = -1;
  selectionStage.classList.remove("detail-open");
  characterDetail.classList.add("is-hidden");
  detailEmpty.classList.remove("is-hidden");
  memberTrack
    .querySelectorAll(".member-card")
    .forEach((card) => card.setAttribute("aria-selected", "false"));
  updateModalLock();
}

function shiftMember(step) {
  if (activeMemberIndex === -1) {
    memberTrack.scrollBy({ left: step * 280, behavior: "smooth" });
    return;
  }
  const total = FAMILY_MEMBERS.length;
  selectMember((activeMemberIndex + step + total) % total);
}

prevMemberBtn.addEventListener("click", () => {
  cancelRosterSweep();
  shiftMember(-1);
});
nextMemberBtn.addEventListener("click", () => {
  cancelRosterSweep();
  shiftMember(1);
});
detailPrevBtn.addEventListener("click", () => shiftMember(-1));
detailNextBtn.addEventListener("click", () => shiftMember(1));
closeDetailBtn.addEventListener("click", clearMemberSelection);
window.addEventListener("resize", updateModalLock);

document.addEventListener("keydown", (e) => {
  if (!characterDetail.classList.contains("is-hidden")) {
    if (e.key === "Escape") clearMemberSelection();
    if (e.key === "ArrowRight") shiftMember(1);
    if (e.key === "ArrowLeft") shiftMember(-1);
  }
});

let isMouseDown = false;
let dragStartX = 0;
let startScrollLeft = 0;

memberTrack.addEventListener("mousedown", (e) => {
  cancelRosterSweep();
  isMouseDown = true;
  hasDragged = false;
  dragStartX = e.pageX - memberTrack.offsetLeft;
  startScrollLeft = memberTrack.scrollLeft;
});
window.addEventListener("mouseup", () => {
  isMouseDown = false;
  setTimeout(() => {
    hasDragged = false;
  }, 50);
});
memberTrack.addEventListener("mousemove", (e) => {
  if (!isMouseDown) return;
  const x = e.pageX - memberTrack.offsetLeft;
  const walk = x - dragStartX;
  if (Math.abs(walk) > 6) {
    hasDragged = true;
    memberTrack.scrollLeft = startScrollLeft - walk * 1.25;
  }
});
memberTrack.addEventListener("wheel", cancelRosterSweep, { passive: true });
memberTrack.addEventListener("touchstart", cancelRosterSweep, {
  passive: true,
});

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function highlightCenteredCard() {
  const trackRect = memberTrack.getBoundingClientRect();
  const centerX = trackRect.left + trackRect.width / 2;
  let closestCard = null;
  let minDist = Infinity;

  memberTrack.querySelectorAll(".member-card").forEach((card) => {
    const r = card.getBoundingClientRect();
    const dist = Math.abs(centerX - (r.left + r.width / 2));
    if (dist < minDist) {
      minDist = dist;
      closestCard = card;
    }
    card.classList.remove("is-sweeping");
  });
  if (closestCard) closestCard.classList.add("is-sweeping");
}

function cancelRosterSweep() {
  if (!isSweepingRoster) return;
  isSweepingRoster = false;
  if (sweepRafId) cancelAnimationFrame(sweepRafId);
  if (sweepTimeoutId) clearTimeout(sweepTimeoutId);
  memberTrack.classList.remove("is-auto-scrolling");
  memberTrack
    .querySelectorAll(".member-card")
    .forEach((card) => card.classList.remove("is-sweeping"));
}

function animateScrollTo(target, duration, onComplete) {
  const start = memberTrack.scrollLeft;
  const delta = target - start;
  const startTime = performance.now();

  function step(now) {
    if (!isSweepingRoster) return;
    const progress = Math.min((now - startTime) / duration, 1);
    memberTrack.scrollLeft = start + delta * easeInOutCubic(progress);
    highlightCenteredCard();
    if (progress < 1) sweepRafId = requestAnimationFrame(step);
    else if (onComplete) onComplete();
  }
  sweepRafId = requestAnimationFrame(step);
}

function playRosterIntroSweep() {
  if (hasPlayedRosterIntro || !characterDetail.classList.contains("is-hidden"))
    return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const maxScroll = memberTrack.scrollWidth - memberTrack.clientWidth;
  if (maxScroll <= 24) return;

  hasPlayedRosterIntro = true;
  isSweepingRoster = true;
  memberTrack.classList.add("is-auto-scrolling");
  memberTrack.scrollLeft = 0;

  animateScrollTo(maxScroll, 2700, () => {
    sweepTimeoutId = setTimeout(() => {
      if (!isSweepingRoster) return;
      animateScrollTo(0, 1350, cancelRosterSweep);
    }, 450);
  });
}

const rosterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasPlayedRosterIntro) {
        if (!introFinished) pendingRosterIntro = true;
        else setTimeout(playRosterIntroSweep, 280);
      }
    });
  },
  { threshold: 0.35 },
);
rosterObserver.observe(anggotaSection);
renderMemberCards();

/* =========================================================
   4. ALBUM KENANGAN (16 FOTO MENUMPUK)
   ========================================================= */
const photoStack = document.getElementById("photoStack");
const prevMemoryBtn = document.getElementById("prevMemory");
const nextMemoryBtn = document.getElementById("nextMemory");
const stackCounter = document.getElementById("stackCounter");
const memoryInfo = document.getElementById("memoryInfo");
const memoryIndexEl = document.getElementById("memoryIndex");
const memoryMetaEl = document.getElementById("memoryMeta");
const memoryTitleEl = document.getElementById("memoryTitle");
const memoryDescEl = document.getElementById("memoryDesc");

let currentMemoryIndex = 0;
let isAnimatingStack = false;
const stackCardNodes = [];

const STACK_OFFSETS = [
  { x: 0, y: 0, rot: 0, scale: 1, opacity: 1 },
  { x: 14, y: 10, rot: 3.5, scale: 0.96, opacity: 0.94 },
  { x: -12, y: 18, rot: -4.5, scale: 0.92, opacity: 0.86 },
  { x: 10, y: 24, rot: 6.5, scale: 0.88, opacity: 0.72 },
];

function renderPhotoStack() {
  photoStack.innerHTML = "";
  stackCardNodes.length = 0;

  MEMORIES.forEach((memory, idx) => {
    const card = document.createElement("div");
    card.className = "stack-card";
    card.dataset.index = idx;

    const media = document.createElement("div");
    media.className = "stack-card-media";

    const bgImg = document.createElement("img");
    bgImg.className = "stack-card-bg";
    bgImg.alt = "";
    bgImg.setAttribute("aria-hidden", "true");
    bgImg.draggable = false;
    setSafeImage(
      bgImg,
      memory.image,
      memory.title,
      memory.image,
      memory.accent,
    );

    const img = document.createElement("img");
    img.className = "stack-card-img";
    img.alt = memory.title;
    img.draggable = false;
    setSafeImage(img, memory.image, memory.title, memory.image, memory.accent);

    media.append(bgImg, img);

    const label = document.createElement("div");
    label.className = "stack-card-label";
    label.textContent = memory.title;

    card.append(media, label);
    photoStack.appendChild(card);
    stackCardNodes.push(card);
  });

  updateStackLayout();
  updateMemoryCaption(false);
}

function updateStackLayout() {
  const total = MEMORIES.length;
  stackCardNodes.forEach((card, idx) => {
    const offset = (idx - currentMemoryIndex + total) % total;
    const preset =
      offset < STACK_OFFSETS.length
        ? STACK_OFFSETS[offset]
        : { x: 0, y: 28, rot: 0, scale: 0.84, opacity: 0 };

    card.style.zIndex = total - offset;
    card.style.transform = `translate3d(${preset.x}px, ${preset.y}px, 0) rotate(${preset.rot}deg) scale(${preset.scale})`;
    card.style.opacity = preset.opacity;
    card.style.pointerEvents = offset === 0 ? "auto" : "none";
    card.classList.toggle("is-front", offset === 0);
  });
}

function updateMemoryCaption(animate = true) {
  const memory = MEMORIES[currentMemoryIndex];
  const total = MEMORIES.length;
  const applyText = () => {
    stackCounter.textContent = `${currentMemoryIndex + 1} / ${total}`;
    memoryIndexEl.textContent = `${String(currentMemoryIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    memoryMetaEl.textContent = memory.date
      ? `${memory.date} • ${memory.location}`
      : memory.location;
    memoryTitleEl.textContent = memory.title;
    memoryDescEl.textContent = memory.description;
  };
  if (!animate) {
    applyText();
    return;
  }
  memoryInfo.classList.add("is-updating");
  setTimeout(() => {
    applyText();
    memoryInfo.classList.remove("is-updating");
  }, 180);
}

function goNextMemory() {
  if (isAnimatingStack || MEMORIES.length <= 1) return;
  isAnimatingStack = true;
  const frontCard = stackCardNodes[currentMemoryIndex];
  frontCard.style.zIndex = MEMORIES.length + 2;
  frontCard.classList.add("toss-out");
  currentMemoryIndex = (currentMemoryIndex + 1) % MEMORIES.length;
  updateMemoryCaption(true);
  setTimeout(() => {
    frontCard.classList.remove("toss-out");
    updateStackLayout();
    isAnimatingStack = false;
  }, 290);
}

function goPrevMemory() {
  if (isAnimatingStack || MEMORIES.length <= 1) return;
  isAnimatingStack = true;
  currentMemoryIndex =
    (currentMemoryIndex - 1 + MEMORIES.length) % MEMORIES.length;
  const incomingCard = stackCardNodes[currentMemoryIndex];
  incomingCard.classList.add("toss-in");
  incomingCard.style.zIndex = MEMORIES.length + 2;
  void incomingCard.offsetWidth;
  incomingCard.classList.remove("toss-in");
  updateStackLayout();
  updateMemoryCaption(true);
  setTimeout(() => {
    isAnimatingStack = false;
  }, 420);
}

photoStack.addEventListener("click", goNextMemory);
photoStack.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    goNextMemory();
  }
});
nextMemoryBtn.addEventListener("click", goNextMemory);
prevMemoryBtn.addEventListener("click", goPrevMemory);
renderPhotoStack();

/* =========================================================
   5. DOT NAVIGASI SAAT DIGULIR
   ========================================================= */
const dots = document.querySelectorAll(".side-dots .dot");
const sections = document.querySelectorAll(
  "header[id], section[id], footer[id]",
);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        dots.forEach((dot) =>
          dot.classList.toggle(
            "active",
            dot.dataset.section === entry.target.id,
          ),
        );
      }
    });
  },
  { threshold: 0.45 },
);
sections.forEach((sec) => sectionObserver.observe(sec));
