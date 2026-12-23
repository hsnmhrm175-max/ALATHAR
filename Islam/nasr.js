// ==========================================
// 1. مصفوفة بيانات السور الكاملة والمصححة مع نوع السورة (114 سورة)
// ==========================================
const surahData = [
  {id: 1, name: 'الفاتحة', size: '1.3 MB', ayahs: '7 آيات', type: 'مكية'}, 
  {id: 2, name: 'البقرة', size: '35.4 MB', ayahs: '286 آية', type: 'مدنية'},
  {id: 3, name: 'آل عمران', size: '22.4 MB', ayahs: '200 آية', type: 'مدنية'}, 
  {id: 4, name: 'النساء', size: '22.8 MB', ayahs: '176 آية', type: 'مدنية'},
  {id: 5, name: 'المائدة', size: '18.8 MB', ayahs: '120 آية', type: 'مدنية'}, 
  {id: 6, name: 'الأنعام', size: '22.2 MB', ayahs: '165 آية', type: 'مكية'},
  {id: 7, name: 'الأعراف', size: '28.4 MB', ayahs: '206 آية', type: 'مكية'}, 
  {id: 8, name: 'الأنفال', size: '9.5 MB', ayahs: '75 آية', type: 'مدنية'},
  {id: 9, name: 'التوبة', size: '20.8 MB', ayahs: '129 آية', type: 'مدنية'}, 
  {id: 10, name: 'يونس', size: '14.1 MB', ayahs: '109 آية', type: 'مكية'},
  {id: 11, name: 'هود', size: '15.2 MB', ayahs: '123 آية', type: 'مكية'}, 
  {id: 12, name: 'يوسف', size: '13.6 MB', ayahs: '111 آية', type: 'مكية'},
  {id: 13, name: 'الرعد', size: '7.8 MB', ayahs: '43 آية', type: 'مدنية'}, 
  {id: 14, name: 'ابراهيم', size: '8.1 MB', ayahs: '52 آية', type: 'مكية'},
  {id: 15, name: 'الحجر', size: '7.2 MB', ayahs: '99 آية', type: 'مكية'}, 
  {id: 16, name: 'النحل', size: '15.8 MB', ayahs: '128 آية', type: 'مكية'},
  {id: 17, name: 'الإسراء', size: '13.3 MB', ayahs: '111 آية', type: 'مكية'}, 
  {id: 18, name: 'الكهف', size: '13.4 MB', ayahs: '110 آية', type: 'مكية'},
  {id: 19, name: 'مريم', size: '8.8 MB', ayahs: '98 آية', type: 'مكية'}, 
  {id: 20, name: 'طه', size: '11.2 MB', ayahs: '135 آية', type: 'مكية'},
  {id: 21, name: 'الأنبياء', size: '10.8 MB', ayahs: '112 آية', type: 'مكية'}, 
  {id: 22, name: 'الحج', size: '11.8 MB', ayahs: '78 آية', type: 'مدنية'},
  {id: 23, name: 'المؤمنون', size: '9.8 MB', ayahs: '118 آية', type: 'مكية'}, 
  {id: 24, name: 'النور', size: '11.9 MB', ayahs: '64 آية', type: 'مدنية'},
  {id: 25, name: 'الفرقان', size: '8.7 MB', ayahs: '77 آية', type: 'مكية'},
  {id: 26, name: 'الشعراء', size: '14.9 MB', ayahs: '227 آية', type: 'مكية'},
  {id: 27, name: 'النمل', size: '11.1 MB', ayahs: '93 آية', type: 'مكية'}, 
  {id: 28, name: 'القصص', size: '13.1 MB', ayahs: '88 آية', type: 'مكية'},
  {id: 29, name: 'العنكبوت', size: '8.8 MB', ayahs: '69 آية', type: 'مكية'}, 
  {id: 30, name: 'الروم', size: '8.1 MB', ayahs: '60 آية', type: 'مكية'},
  {id: 31, name: 'لقمان', size: '5.8 MB', ayahs: '34 آية', type: 'مكية'}, 
  {id: 32, name: 'السجدة', size: '4.6 MB', ayahs: '30 آية', type: 'مكية'},
  {id: 33, name: 'الأحزاب', size: '12.2 MB', ayahs: '73 آية', type: 'مدنية'}, 
  {id: 34, name: 'سبأ', size: '8.2 MB', ayahs: '54 آية', type: 'مكية'},
  {id: 35, name: 'فاطر', size: '7.4 MB', ayahs: '45 آية', type: 'مكية'}, 
  {id: 36, name: 'يس', size: '8.3 MB', ayahs: '83 آية', type: 'مكية'},
  {id: 37, name: 'الصافات', size: '11.1 MB', ayahs: '182 آية', type: 'مكية'}, 
  {id: 38, name: 'ص', size: '8.0 MB', ayahs: '88 آية', type: 'مكية'},
  {id: 39, name: 'الزمر', size: '12.1 MB', ayahs: '75 آية', type: 'مكية'}, 
  {id: 40, name: 'غافر', size: '12.6 MB', ayahs: '85 آية', type: 'مكية'},
  {id: 41, name: 'فصلت', size: '9.0 MB', ayahs: '54 آية', type: 'مكية'}, 
  {id: 42, name: 'الشورى', size: '8.7 MB', ayahs: '53 آية', type: 'مكية'},
  {id: 43, name: 'الزخرف', size: '10.4 MB', ayahs: '89 آية', type: 'مكية'}, 
  {id: 44, name: 'الدخان', size: '5.5 MB', ayahs: '59 آية', type: 'مكية'},
  {id: 45, name: 'الجاثية', size: '6.3 MB', ayahs: '37 آية', type: 'مكية'}, 
  {id: 46, name: 'الأحقاف', size: '7.9 MB', ayahs: '35 آية', type: 'مكية'},
  {id: 47, name: 'محمد', size: '6.2 MB', ayahs: '38 آية', type: 'مدنية'}, 
  {id: 48, name: 'الفتح', size: '6.4 MB', ayahs: '29 آية', type: 'مدنية'},
  {id: 49, name: 'الحجرات', size: '4.8 MB', ayahs: '18 آية', type: 'مدنية'}, 
  {id: 50, name: 'ق', size: '5.2 MB', ayahs: '45 آية', type: 'مكية'},
  {id: 51, name: 'الذاريات', size: '5.3 MB', ayahs: '60 آية', type: 'مكية'}, 
  {id: 52, name: 'الطور', size: '4.9 MB', ayahs: '49 آية', type: 'مكية'},
  {id: 53, name: 'النجم', size: '5.3 MB', ayahs: '62 آية', type: 'مكية'}, 
  {id: 54, name: 'القمر', size: '5.2 MB', ayahs: '55 آية', type: 'مكية'},
  {id: 55, name: 'الرحمن', size: '5.8 MB', ayahs: '78 آية', type: 'مدنية'}, 
  {id: 56, name: 'الواقعة', size: '6.1 MB', ayahs: '96 آية', type: 'مكية'},
  {id: 57, name: 'الحديد', size: '7.1 MB', ayahs: '29 آية', type: 'مدنية'},
  {id: 58, name: 'المجادلة', size: '5.8 MB', ayahs: '22 آية', type: 'مدنية'},
  {id: 59, name: 'الحشر', size: '6.1 MB', ayahs: '24 آية', type: 'مدنية'}, 
  {id: 60, name: 'الممتحنة', size: '4.8 MB', ayahs: '13 آية', type: 'مدنية'},
  {id: 61, name: 'الصف', size: '3.7 MB', ayahs: '14 آية', type: 'مدنية'}, 
  {id: 62, name: 'الجمعة', size: '3.2 MB', ayahs: '11 آية', type: 'مدنية'},
  {id: 63, name: 'المنافقون', size: '3.5 MB', ayahs: '11 آية', type: 'مدنية'}, 
  {id: 64, name: 'التغابن', size: '4.0 MB', ayahs: '18 آية', type: 'مدنية'},
  {id: 65, name: 'الطلاق', size: '4.1 MB', ayahs: '12 آية', type: 'مدنية'}, 
  {id: 66, name: 'التحريم', size: '4.2 MB', ayahs: '12 آية', type: 'مدنية'},
  {id: 67, name: 'الملك', size: '4.8 MB', ayahs: '30 آية', type: 'مكية'}, 
  {id: 68, name: 'القلم', size: '5.3 MB', ayahs: '52 آية', type: 'مكية'},
  {id: 69, name: 'الحاقة', size: '4.8 MB', ayahs: '52 آية', type: 'مكية'}, 
  {id: 70, name: 'المعارج', size: '4.5 MB', ayahs: '44 آية', type: 'مكية'},
  {id: 71, name: 'نوح', size: '4.1 MB', ayahs: '28 آية', type: 'مكية'}, 
  {id: 72, name: 'الجن', size: '4.6 MB', ayahs: '28 آية', type: 'مكية'},
  {id: 73, name: 'المزمل', size: '3.7 MB', ayahs: '20 آية', type: 'مكية'}, 
  {id: 74, name: 'المدثر', size: '4.9 MB', ayahs: '56 آية', type: 'مكية'},
  {id: 75, name: 'القيامة', size: '3.9 MB', ayahs: '40 آية', type: 'مكية'}, 
  {id: 76, name: 'الانسان', size: '4.9 MB', ayahs: '31 آية', type: 'مدنية'},
  {id: 77, name: 'المرسلات', size: '4.3 MB', ayahs: '50 آية', type: 'مكية'}, 
  {id: 78, name: 'النبأ', size: '4.3 MB', ayahs: '40 آية', type: 'مكية'},
  {id: 79, name: 'النازعات', size: '4.4 MB', ayahs: '46 آية', type: 'مكية'},
  {id: 80, name: 'عبس', size: '3.6 MB', ayahs: '42 آية', type: 'مكية'},
  {id: 81, name: 'التكوير', size: '3.2 MB', ayahs: '29 آية', type: 'مكية'}, 
  {id: 82, name: 'الإنفطار', size: '2.9 MB', ayahs: '19 آية', type: 'مكية'},
  {id: 83, name: 'المطففين', size: '4.7 MB', ayahs: '36 آية', type: 'مكية'}, 
  {id: 84, name: 'الإنشقاق', size: '3.3 MB', ayahs: '25 آية', type: 'مكية'},
  {id: 85, name: 'البروج', size: '3.7 MB', ayahs: '22 آية', type: 'مكية'}, 
  {id: 86, name: 'الطارق', size: '2.8 MB', ayahs: '17 آية', type: 'مكية'},
  {id: 87, name: 'الأعلى', size: '2.8 MB', ayahs: '19 آية', type: 'مكية'}, 
  {id: 88, name: 'الغاشية', size: '3.3 MB', ayahs: '26 آية', type: 'مكية'},
  {id: 89, name: 'الفجر', size: '4.8 MB', ayahs: '30 آية', type: 'مكية'}, 
  {id: 90, name: 'البلد', size: '4.7 MB', ayahs: '20 آية', type: 'مكية'},
  {id: 91, name: 'الشمس', size: '3.9 MB', ayahs: '15 آية', type: 'مكية'}, 
  {id: 92, name: 'الليل', size: '4.4 MB', ayahs: '21 آية', type: 'مكية'},
  {id: 93, name: 'الضحى', size: '3.6 MB', ayahs: '11 آية', type: 'مكية'}, 
  {id: 94, name: 'الشرح', size: '3.2 MB', ayahs: '8 آيات', type: 'مكية'},
  {id: 95, name: 'التين', size: '3.4 MB', ayahs: '8 آيات', type: 'مكية'}, 
  {id: 96, name: 'العلق', size: '4.3 MB', ayahs: '19 آية', type: 'مكية'},
  {id: 97, name: 'القدر', size: '3.1 MB', ayahs: '5 آيات', type: 'مكية'}, 
  {id: 98, name: 'البينة', size: '4.5 MB', ayahs: '8 آيات', type: 'مدنية'},
  {id: 99, name: 'الزلزلة', size: '3.5 MB', ayahs: '8 آيات', type: 'مدنية'}, 
  {id: 100, name: 'العاديات', size: '3.7 MB', ayahs: '11 آية', type: 'مكية'},
  {id: 101, name: 'القارعة', size: '3.8 MB', ayahs: '11 آية', type: 'مكية'}, 
  {id: 102, name: 'التكاثر', size: '3.3 MB', ayahs: '8 آيات', type: 'مكية'},
  {id: 103, name: 'العصر', size: '2.8 MB', ayahs: '3 آيات', type: 'مكية'}, 
  {id: 104, name: 'الهمزة', size: '3.1 MB', ayahs: '9 آيات', type: 'مكية'},
  {id: 105, name: 'الفيل', size: '2.9 MB', ayahs: '5 آيات', type: 'مكية'}, 
  {id: 106, name: 'قريش', size: '2.7 MB', ayahs: '4 آيات', type: 'مكية'},
  {id: 107, name: 'الماعون', size: '3.0 MB', ayahs: '7 آيات', type: 'مكية'}, 
  {id: 108, name: 'الكوثر', size: '2.5 MB', ayahs: '3 آيات', type: 'مكية'},
  {id: 109, name: 'الكافرون', size: '3.1 MB', ayahs: '6 آيات', type: 'مكية'}, 
  {id: 110, name: 'النصر', size: '2.6 MB', ayahs: '3 آيات', type: 'مدنية'},
  {id: 111, name: 'المسد', size: '2.8 MB', ayahs: '5 آيات', type: 'مكية'}, 
  {id: 112, name: 'الإخلاص', size: '2.3 MB', ayahs: '4 آيات', type: 'مكية'},
  {id: 113, name: 'الفلق', size: '2.6 MB', ayahs: '5 آيات', type: 'مكية'}, 
  {id: 114, name: 'الناس', size: '3.0 MB', ayahs: '6 آيات', type: 'مكية'}
];

const $ = id => document.getElementById(id);
const surahList = $('surahList'), quranAudio = $('quranPlayer'), playerBar = $('playerBar');
let currentPlayingId = null;

surahList.innerHTML = surahData.map(s => `
  <button type="button" class="surah-tile" id="tile-${s.id}" onclick="playSurah(${s.id})">
    <b>${s.id}</b>
    <strong>${s.name}</strong>
    <small>${s.type}، ${s.ayahs}</small>
  </button>`).join('');

// زرار تحميل السورة الشغالة
const dl = document.createElement('a');
dl.className = 'modern-ctrl-btn';
dl.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';
dl.title = 'تحميل السورة';
dl.target = '_blank';
dl.rel = 'noopener';
quranAudio.onerror = () => alert('تعذر تشغيل السورة، تأكد من الإنترنت وحاول تاني');
document.querySelector('.modern-player-controls').appendChild(dl);

window.playSurah = function (id) {
  if (currentPlayingId === id) return togglePlay();
  const old = $('tile-' + currentPlayingId);
  if (old) { old.classList.remove('active-item'); old.style.removeProperty('--p'); }

  currentPlayingId = id;
  const name = surahData[id - 1].name;
  $('tile-' + id).classList.add('active-item');
  $('nowPlaying').textContent = `سورة ${name}`;
  $('currentTimeDisplay').textContent = $('totalTimeDisplay').textContent = '00:00';
dl.href =quranAudio.src = `https://archive.org/download/Al-Husaree_Almoalim/${String(id).padStart(3, '0')}.mp3`;
  dl.download = `سورة ${name}.mp3`;
  playerBar.classList.add('active');
  quranAudio.play().catch(err => console.log(err));
};

window.togglePlay = () => {
  if (!currentPlayingId) return;
  quranAudio.paused ? quranAudio.play() : quranAudio.pause();
};
window.nextSurah = () => currentPlayingId && playSurah(currentPlayingId % 114 + 1);
window.prevSurah = () => currentPlayingId && playSurah((currentPlayingId + 112) % 114 + 1);

function setPlaying(on) {
  $('playIcon').style.display = on ? 'none' : 'block';
  $('pauseIcon').style.display = on ? 'block' : 'none';
  playerBar.classList.toggle('playing', on);
}
quranAudio.onplay = () => setPlaying(true);
quranAudio.onpause = () => setPlaying(false);
quranAudio.onended = () => nextSurah();

const time = s => {
  if (!isFinite(s)) return '00:00';
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.floor(s % 60);
  return (h ? [h, m, sec] : [m, sec]).map(n => String(n).padStart(2, '0')).join(':');
};
quranAudio.ontimeupdate = () => {
  $('currentTimeDisplay').textContent = time(quranAudio.currentTime);
  $('totalTimeDisplay').textContent = time(quranAudio.duration);
  if (quranAudio.duration)
    $('tile-' + currentPlayingId).style.setProperty('--p', quranAudio.currentTime / quranAudio.duration * 100 + '%');
};

// البحث (يقبل ا بدل أ و إ و آ)
const norm = t => t.replace(/[أإآ]/g, 'ا').replace(/سورة/g, '').trim();
window.searchSurah = () => {
  const q = norm($('surahSearch').value);
  surahData.forEach(s => $('tile-' + s.id).style.display = norm(s.name).includes(q) ? '' : 'none');
};


let waitTimer = null;

function stopWaiting() {
  clearInterval(waitTimer);
  waitTimer = null;
}

quranAudio.addEventListener('loadstart', () => {
  stopWaiting();
  let seconds = 0;
const show = () => {
  const el = $('currentTimeDisplay');
  if (!el.querySelector('.wait-icon')) el.innerHTML = '<span class="wait-icon">⏳</span> <span></span>';
  el.lastElementChild.textContent = seconds;
};
  show();
  waitTimer = setInterval(() => { seconds++; show(); }, 1000);
});

['playing', 'pause', 'error'].forEach(name =>
  quranAudio.addEventListener(name, () => {
    stopWaiting();
    $('currentTimeDisplay').textContent = time(quranAudio.currentTime);
  })
);
const waitStyle = document.createElement('style');
waitStyle.textContent = `
  .wait-icon {
    display: inline-block;
    animation: flipHourglass 1.2s ease-in-out infinite;
  }
  @keyframes flipHourglass {
    0%, 30% { transform: rotate(0deg); }
    70%, 100% { transform: rotate(180deg); }
  }
`;
document.head.appendChild(waitStyle);








// ==============================================
// قائمة اختيار اللغات
// ==============================================

function toggleLanguageMenu() {
    const menu = document.getElementById("languageMenu");

    if (!menu) return;

    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}


// اختيار اللغة المطلوبة مباشرة
function selectSiteLanguage(lang) {

    if (!["ar", "en", "fr"].includes(lang)) return;

    // استخدام محرك الترجمة الأصلي
    updateLanguage(lang);

    // إغلاق القائمة بعد الاختيار
    const menu = document.getElementById("languageMenu");

    if (menu) {
        menu.style.display = "none";
    }
}


// إغلاق القائمة عند الضغط خارجها
document.addEventListener("click", function(event) {

    const wrapper = document.getElementById("customLangWrapper");
    const menu = document.getElementById("languageMenu");

    if (wrapper && menu && !wrapper.contains(event.target)) {
        menu.style.display = "none";
    }

});


/* =========================================
   ATHAR MUSLIM — WELCOME SCREEN ENGINE
   Android + iOS Standalone
========================================= */

(function () {

    const isInstalledApp =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.navigator.standalone === true;

    function initializeWelcome() {

        const welcome = document.getElementById('atharWelcome');
        const enterButton = document.getElementById('atharWelcomeEnter');

        if (!welcome || !enterButton) return;

        // الموقع العادي لا تظهر فيه شاشة الترحيب
        if (!isInstalledApp) return;

        // منع حركة الصفحة الموجودة بالخلفية
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        welcome.style.display = 'flex';

        // الدخول إلى الصفحة الرئيسية
        enterButton.addEventListener('click', function () {

            welcome.style.display = 'none';

            document.body.style.overflow = previousOverflow;
            document.documentElement.style.overflow = '';

        });

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initializeWelcome
        );

    } else {

        initializeWelcome();

    }

})();



// ===== ترجمة قائمة السور =====
const latin = `Al-Fatihah,Al-Baqarah,Aal Imran,An-Nisa,Al-Ma'idah,Al-An'am,Al-A'raf,Al-Anfal,At-Tawbah,Yunus,Hud,Yusuf,Ar-Ra'd,Ibrahim,Al-Hijr,An-Nahl,Al-Isra,Al-Kahf,Maryam,Ta-Ha,Al-Anbiya,Al-Hajj,Al-Mu'minun,An-Nur,Al-Furqan,Ash-Shu'ara,An-Naml,Al-Qasas,Al-Ankabut,Ar-Rum,Luqman,As-Sajdah,Al-Ahzab,Saba,Fatir,Ya-Sin,As-Saffat,Sad,Az-Zumar,Ghafir,Fussilat,Ash-Shura,Az-Zukhruf,Ad-Dukhan,Al-Jathiyah,Al-Ahqaf,Muhammad,Al-Fath,Al-Hujurat,Qaf,Adh-Dhariyat,At-Tur,An-Najm,Al-Qamar,Ar-Rahman,Al-Waqi'ah,Al-Hadid,Al-Mujadilah,Al-Hashr,Al-Mumtahanah,As-Saff,Al-Jumu'ah,Al-Munafiqun,At-Taghabun,At-Talaq,At-Tahrim,Al-Mulk,Al-Qalam,Al-Haqqah,Al-Ma'arij,Nuh,Al-Jinn,Al-Muzzammil,Al-Muddaththir,Al-Qiyamah,Al-Insan,Al-Mursalat,An-Naba,An-Nazi'at,Abasa,At-Takwir,Al-Infitar,Al-Mutaffifin,Al-Inshiqaq,Al-Buruj,At-Tariq,Al-A'la,Al-Ghashiyah,Al-Fajr,Al-Balad,Ash-Shams,Al-Layl,Ad-Duha,Ash-Sharh,At-Tin,Al-Alaq,Al-Qadr,Al-Bayyinah,Az-Zalzalah,Al-Adiyat,Al-Qari'ah,At-Takathur,Al-Asr,Al-Humazah,Al-Fil,Quraysh,Al-Ma'un,Al-Kawthar,Al-Kafirun,An-Nasr,Al-Masad,Al-Ikhlas,Al-Falaq,An-Nas`.split(',');

const words = {
  en: { surah: 'Surah', verses: 'verses', مكية: 'Meccan', مدنية: 'Medinan' },
  fr: { surah: 'Sourate', verses: 'versets', مكية: 'Mecquoise', مدنية: 'Médinoise' }
};
const getWords = () => words[document.documentElement.lang];

function showNow() {
  if (!currentPlayingId) return;
  const w = getWords(), i = currentPlayingId - 1;
  $('nowPlaying').textContent = w ? `${w.surah} ${latin[i]}` : `سورة ${surahData[i].name}`;
}

function translateList() {
  const w = getWords();
  surahData.forEach((s, i) => {
    const tile = $('tile-' + s.id);
    tile.querySelector('strong').textContent = w ? latin[i] : s.name;
    tile.querySelector('small').textContent = w
      ? `${w[s.type]}, ${parseInt(s.ayahs)} ${w.verses}`
      : `${s.type}، ${s.ayahs}`;
  });
  $('surahSearch').placeholder = !w ? 'ابحث عن اسم السورة الآن...'
    : w === words.fr ? 'Rechercher une sourate...' : 'Search for a surah...';
  showNow();
}

const basePlay = window.playSurah;
window.playSurah = id => { basePlay(id); showNow(); };

// البحث بالعربي أو بالحروف اللاتينية
const clean = t => norm(t).toLowerCase().replace(/[-' ]/g, '');
window.searchSurah = () => {
  const q = clean($('surahSearch').value);
  surahData.forEach((s, i) => {
    const found = clean(s.name).includes(q) || clean(latin[i]).includes(q);
    $('tile-' + s.id).style.display = found ? '' : 'none';
  });
};

new MutationObserver(translateList)
  .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
translateList();





















