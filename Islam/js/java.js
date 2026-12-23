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


// ==========================================
// 2. بناء واجهة قائمة السور (تم إزالة زر التحميل وإضافة نوع السورة بالأيقونات)
// ==========================================
// ==========================================
// 2. بناء واجهة قائمة السور (أزرار مصطفة عمودياً بدقة ومقاومة لأسماء السور المختلفة)
// ==========================================
const surahList = document.getElementById('surahList');
if (surahList) {
  const listHTML = surahData.map(surah => {
    const isMakki = surah.type === 'مكية';
    const typeIcon = isMakki ? '🕋' : '🕌';
    const typeClass = isMakki ? 'badge-makki' : 'badge-madani';
    const typeBg = isMakki ? 'rgba(255, 193, 7, 0.12)' : 'rgba(40, 167, 69, 0.12)';
    const typeColor = isMakki ? '#ffc107' : '#28a745';

return `
  <div class="surah-item" id="surah-item-${surah.id}" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; box-sizing: border-box; width: 100%;">
    
    <!-- الحاوية المرنة الرئيسية -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-grow: 1; margin-left: 10px; min-width: 0;">
      
      <!-- حاوية اليمين: رقم السورة واسمها (تمت إزالة overflow ومنع الانضغاط) -->
      <div style="display: flex; align-items: center; gap: 8px; width: 50%; min-width: 110px; flex-shrink: 0;">
        <!-- 1. رقم السورة -->
        <div class="surah-num" style="font-size: 16px; font-weight: 600; color: rgba(255,255,255,0.5); min-width: 25px; text-align: center; flex-shrink: 0;">${surah.id}</div>
        
        <!-- 2. اسم السورة (ظاهر دائماً ومحمي من الاختفاء) -->
        <div id="surah-name" style="display: flex; align-items: center; flex-shrink: 0;">
          <span style="color: #FFFFFF; font-size: 20px; font-weight: 600; white-space: nowrap;">سورة ${surah.name}</span>
        </div>
      </div>
      
      <!-- حاوية المنتصف: عدد الآيات ونوع السورة -->
      <div style="display: flex; align-items: center; justify-content: space-end; width: 45%; gap: 8px; min-width: 0;">
        <!-- 3. زر عدد الآيات -->
        <div style="display: flex; align-items: center; justify-content: center; flex-grow: 1;">
          <span style="font-size: 13.5px; color: rgba(254, 219, 55, 0.85); font-weight: 600; background: rgba(254, 219, 55, 0.06); padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(254, 219, 55, 0.15); white-space: nowrap;">${surah.ayahs}</span>
        </div>
        
        <!-- 4. زر نوع السورة -->
        <div style="display: flex; align-items: center; justify-content: center; flex-grow: 1;">
          <span class="surah-type-btn ${typeClass}" style="display: inline-flex; align-items: center; gap: 4px; font-size: 13.5px; font-weight: 700; color: ${typeColor}; background: ${typeBg}; padding: 5px 10px; border-radius: 6px; border: 1px solid ${typeColor}50; white-space: nowrap;">
            <span class="type-text-desktop">${surah.type}</span>
            <span style="font-size: 15px; line-height: 1;">${typeIcon}</span>
          </span>
        </div>
      </div>
      
    </div>

    <!-- 5. زر التشغيل -->
    <div class="surah-actions" style="flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
      <button class="btn-play-card" onclick="playSurah(${surah.id}, '${surah.name}', this)">
        <svg class="play-svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <svg class="pause-svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="display:none;"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
      </button>
    </div>

  </div>`;


  }).join('');
  
  surahList.innerHTML = listHTML;
}

// ==========================================
// 3. محرك مشغل الصوت والتحكم بالتشغيل والقفز الزمني
// ==========================================
let currentPlayingId = null;
const quranAudio = document.getElementById('quranPlayer');
const playerBar = document.getElementById('playerBar');
const nowPlaying = document.getElementById('nowPlaying');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const currentTimeDisplay = document.getElementById('currentTimeDisplay');
const totalTimeDisplay = document.getElementById('totalTimeDisplay');
const audioWave = document.getElementById('audioWave');
const surahBadge = document.getElementById('surahBadge');

function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity || seconds < 0) return "00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

window.skipAudio = function(seconds) {
    if (!currentPlayingId || !quranAudio) return;
    let newTime = quranAudio.currentTime + seconds;
    if (newTime < 0) newTime = 0;
    if (quranAudio.duration && newTime > quranAudio.duration) newTime = quranAudio.duration;
    quranAudio.currentTime = newTime;
};


window.playSurah = function(id, name) {
    if (currentPlayingId === id) {
        window.togglePlay();
    
        return;
    }
    
    document.querySelectorAll('.surah-item').forEach(item => item.classList.remove('active-item'));
    document.querySelectorAll('.play-svg').forEach(svg => svg.style.display = 'block');
    document.querySelectorAll('.pause-svg').forEach(svg => svg.style.display = 'none');

    currentPlayingId = id;
    
    if (currentTimeDisplay) currentTimeDisplay.textContent = "00:00";
    if (totalTimeDisplay) totalTimeDisplay.textContent = "00:00";
    if (surahBadge) surahBadge.textContent = `#${id} سورة ${name}`;
    if (playerBar) playerBar.classList.add('active'); // يظهر فوراً عشان العداد يبان
    if (nowPlaying) nowPlaying.textContent = `جاري التحميل: سورة ${name}`;

    quranAudio.src = `https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/${String(id).padStart(3, '0')}.mp3`;

    quranAudio.play()
        .then(() => {
            if (nowPlaying) nowPlaying.textContent = `جاري التشغيل: سورة ${name}`;
            updateUI(true);
        })
        .catch(err => console.log("خطأ في التشغيل:", err));
};






window.togglePlay = function() {
    if (!currentPlayingId) return;
    if (quranAudio.paused) {
        quranAudio.play().catch(err => console.log(err));
        updateUI(true);
    } else {
        quranAudio.pause();
        updateUI(false);
    }
};

window.nextSurah = function() {
    if (!currentPlayingId) return;
    let nextId = currentPlayingId + 1;
    if (nextId > 114) nextId = 1; // الانتقال الدائري للفاتحة
    const nextS = surahData[nextId - 1];
    if (nextS) window.playSurah(nextS.id, nextS.name);
};

window.prevSurah = function() {
    if (!currentPlayingId) return;
    let prevId = currentPlayingId - 1;
    if (prevId < 1) prevId = 114; // الانتقال الدائري للناس
    const prevS = surahData[prevId - 1];
    if (prevS) window.playSurah(prevS.id, prevS.name);
};

function updateUI(isPlaying) {
    const activeItem = document.getElementById(`surah-item-${currentPlayingId}`);
    const modernAvatar = document.getElementById('modernAvatar');
    
    // تحديد أيقونة الكعبة أو المسجد للبطاقة العائمة بناءً على السورة الحالية
    if (currentPlayingId) {
        const currentSurah = surahData[currentPlayingId - 1];
        if (currentSurah && modernAvatar) {
            modernAvatar.textContent = currentSurah.type === 'مكية' ? '🕋' : '🕌';
        }
    }

    if (isPlaying) {
        if (playIcon) playIcon.style.display = 'none';
        if (pauseIcon) pauseIcon.style.display = 'block';
        if (playerBar) playerBar.classList.add('playing'); // تفعيل النبض المودرن
        if (activeItem) {
            activeItem.classList.add('active-item');
            const playSvg = activeItem.querySelector('.play-svg');
            const pauseSvg = activeItem.querySelector('.pause-svg');
            if (playSvg) playSvg.style.display = 'none';
            if (pauseSvg) pauseSvg.style.display = 'block';
        }
    } else {
        if (playIcon) playIcon.style.display = 'block';
        if (pauseIcon) pauseIcon.style.display = 'none';
        if (playerBar) playerBar.classList.remove('playing'); // إيقاف النبض
        if (activeItem) {
            const playSvg = activeItem.querySelector('.play-svg');
            const pauseSvg = activeItem.querySelector('.pause-svg');
            if (playSvg) playSvg.style.display = 'block';
            if (pauseSvg) pauseSvg.style.display = 'none';
        }
    }
}

if (quranAudio) {
    quranAudio.ontimeupdate = () => {
        if (currentTimeDisplay) {
            currentTimeDisplay.textContent = formatTime(quranAudio.currentTime);
        }
        if (quranAudio.duration && !isNaN(quranAudio.duration) && quranAudio.duration !== Infinity) {
            if (totalTimeDisplay) totalTimeDisplay.textContent = formatTime(quranAudio.duration);
        }
    };
    quranAudio.onloadedmetadata = () => {
        if (totalTimeDisplay && quranAudio.duration && !isNaN(quranAudio.duration)) {
            totalTimeDisplay.textContent = formatTime(quranAudio.duration);
        }
    };
    quranAudio.onended = () => { window.nextSurah(); };
}



// ==========================================
// 5. ميزة حكمة الشيخ المنشاوي المخصصة
// ==========================================
let wisdom = document.getElementById("wisdom");
let btn = document.getElementById("btn");
let song = document.getElementById("song");
let hax = [
    "الشيخ محمد صديق السيد تايب المنشاوي",
    "ولد في 20 يناير عام 1920 بمدينة المنشاة في محافظة سوهاج",
    "نشأ في أسرة قرآنية عريقة؛ فوالده الشيخ صديق المنشاوي وعمه وجده كانوا من كبار القراء",
    "أتم حفظ القرآن الكريم كاملاً في الثامنة من عمره قبل انتقاله لتعلم أحكام التلاوة بالقاهرة",
    "يُعد أول قارئ تنتقل إليه الإذاعة المصرية لتسجيل تلاوته في مكان قراءته بعد رفطه الذهاب إليها أول الأمر",
    "لُقِّب بـ 'الصوت الباكي' و'قيثارة السماء' نظراً لشدة خشوع تلاوته وتأثيرها العاطفي في المستمعين",
    "ترك للمكتبة الإسلامية الختمة المشتركة المرتلة مع القارئ كامل البهتيمي والشيخ فؤاد العروسي",
    "توفي يوم الجمعة 20 يونيو عام 1969 عن عمر يناهز 49 عاماً بعد صراع مع مرض دوالي المريء"
];

let count = 0;

if (btn && song && wisdom) {
    btn.addEventListener("click", function () {
        song.play();
        let haxwisdom = "";
        for (let i = 0; i <= count; i++) { haxwisdom += hax[i] + " . "; }
        wisdom.textContent = haxwisdom;
        count++;
        if (count >= hax.length) count = 0;
    });
}

// ==========================================
// 5. محرك البحث الذكي والفلترة الحية للسور
// ==========================================
window.searchSurah = function() {
    const searchInput = document.getElementById('surahSearch');
    if (!searchInput) return;
    
    // تحويل النص المكتوب لـ تصفية المسافات وتوحيد الحروف
    const filterText = searchInput.value.trim().toLowerCase();
    const allSurahItems = document.querySelectorAll('.surah-item');

    allSurahItems.forEach(item => {
        const surahNameElement = item.querySelector('#surah-name');
        if (surahNameElement) {
            const surahName = surahNameElement.textContent.toLowerCase();
            
            // إذا كان اسم السورة يحتوي على النص المكتوب يتم إظهارها، وإلا يتم إخفاؤها
            if (surahName.includes(filterText)) {
                item.style.display = 'flex'; // إظهار
            } else {
                item.style.display = 'none'; // إخفاء
            }
        }
    });
};














  



// ===== عداد التسبيح =====



function copyGold(element) {
    // جلب الرقم من خاصية data-phone المخصصة
    const phoneNumber = element.getAttribute('data-phone');
    
    // نسخ الرقم إلى الحافظة
    navigator.clipboard.writeText(phoneNumber).then(() => {
        // إنشاء عنصر الإشعار بشكل ديناميكي مذهل
        let toast = document.createElement('div');
        toast.className = 'toast-success';
        toast.innerHTML = '✨ تم نسخ الرقم بنجاح وجزاك الله خيراً';
        document.body.appendChild(toast);
        
        // إظهار الإشعار بحركة أنيميشن
        setTimeout(() => { toast.classList.add('show'); }, 50);
        
        // إخفاء الإشعار وحذفه بعد ثانيتين ونصف
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => { toast.remove(); }, 400);
        }, 2500);
    }).catch(err => {
        console.error('فشل نسخ الرقم: ', err);
    });
}








document.addEventListener("DOMContentLoaded", function(){

  const countDisplay = document.getElementById("count");
  const tasbihBtn = document.getElementById("tasbihBtn");
  const resetBtn = document.getElementById("resetBtn");
  const progressCircle = document.getElementById("progressCircle");

  if(!countDisplay) return;

  const adhkar = ["سبحان الله", "الحمد لله", "الله أكبر", "أستغفر الله"];
  const circumference = 2 * Math.PI * 60; // محيط الدايرة

  progressCircle.style.strokeDasharray = circumference;

  let currentIndex = parseInt(localStorage.getItem("dhikrIndex")) || 0;
  let currentCount = parseInt(localStorage.getItem("dhikrCount")) || 0;

  // صوت تك خفيف - اختياري
  const clickSound = new Audio("data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...");
  clickSound.volume = 0.3;

  function updateDisplay(){
    countDisplay.textContent = currentCount;
    tasbihBtn.textContent = adhkar[currentIndex];

    // تحديث الدايرة
    const progress = currentCount / 33;
    const offset = circumference - (progress * circumference);
    progressCircle.style.strokeDashoffset = offset;
  }

  updateDisplay();

  tasbihBtn.onclick = function() {
    currentCount++;

    // صوت مع كل دوسة - لو المتصفح سمح
    clickSound.currentTime = 0;
    clickSound.play().catch(()=>{});

    countDisplay.style.transform = "translate(-50%, -50%) scale(1.2)";
    setTimeout(() => countDisplay.style.transform = "translate(-50%, -50%) scale(1)", 120);

    if(currentCount >= 33){
      currentCount = 0;
      currentIndex++;
      if(currentIndex >= adhkar.length){
        currentIndex = 0;
        alert("أكملت 99 تسبيحة 🎉 تقبل الله");
      }
    }

    localStorage.setItem("dhikrCount", currentCount);
    localStorage.setItem("dhikrIndex", currentIndex);
    updateDisplay();
  }

  resetBtn.onclick = function() {
    if(confirm("تصفير العداد والبداية من سبحان الله؟")){
      currentCount = 0;
      currentIndex = 0;
      localStorage.setItem("dhikrCount", 0);
      localStorage.setItem("dhikrIndex", 0);
      updateDisplay();
    }
  }
});

if (window.gtag) gtag('event', 'purchase_click', { 'event_category': 'CTA' });


document.addEventListener('contextmenu', e => e.preventDefault());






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
  const t = w ? `${w.surah} ${latin[i]}` : `سورة ${surahData[i].name}`;
  if (nowPlaying.textContent !== t) nowPlaying.textContent = t;
}
new MutationObserver(showNow).observe(nowPlaying, { childList: true });

function translateList() {
  const w = getWords();
  surahData.forEach((s, i) => {
    const item = document.getElementById('surah-item-' + s.id);
    const type = item.querySelector('.type-text-desktop');
    const ayahs = item.querySelector('.surah-type-btn').parentElement.previousElementSibling.firstElementChild;
    item.querySelector('#surah-name span').textContent = w ? latin[i] : `سورة ${s.name}`;
    type.textContent = w ? w[s.type] : s.type;
    ayahs.textContent = w ? `${parseInt(s.ayahs)} ${w.verses}` : s.ayahs;
    ayahs.dir = w ? 'ltr' : 'rtl';
  });
  showNow();
}
new MutationObserver(translateList)
  .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
translateList();

// البحث بالعربي أو الإنجليزي
const clean = t => t.toLowerCase().replace(/سورة|[-' ]/g, '').replace(/[أإآ]/g, 'ا');
window.searchSurah = () => {
  const q = clean(document.getElementById('surahSearch').value);
  surahData.forEach((s, i) => {
    const found = clean(s.name).includes(q) || clean(latin[i]).includes(q);
    document.getElementById('surah-item-' + s.id).style.display = found ? 'flex' : 'none';
  });
};




















