// ==========================================================================
//           محرك رحلة التعافي المطور - حماية الحساب الواحد لكل فئة
//                       [ الجزء 1 من 3 ]
// ==========================================================================
// كود الجافا سكريبت المطور لإحداث انقلاب الشاشة بالكامل
function handleAuth() {
    const usernameInput = document.getElementById('username').value.trim();
    const passwordInput = document.getElementById('password').value;
    const authError = document.getElementById('authError');
    
    // التحقق البدائي من الحقول (يمكنك تركه كما هو في كودك الأصلي تماماً)
    if (usernameInput === "" || passwordInput === "") {
        authError.innerText = "برجاء إدخال اسم المستخدم وكلمة المرور لتأمين رحلتك.";
        return;
    }

    // تنظيف رسائل الخطأ القديمة إن وجدت
    authError.innerText = "";

    // 1. استهداف الحاوية الأب لتطبيق تأثير الانقلاب العالمي
    const container = document.querySelector('.container');
    
    // 2. تفعيل الشاشتين معاً في نفس الوقت لتجهيز مسار الدوران ثلاثي الأبعاد
    const authScreen = document.getElementById('authScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    
    // إظهار لوحة المتابعة في الخلفية تمهيداً لقلبها
    dashboardScreen.classList.add('active');

    // 3. بدء حركة الانقلاب الكاملة للشاشة كالألعاب
    container.classList.add('flipped-layout');

    // 4. بعد انتهاء أنيميشن الدوران (800 مللي ثانية) نقوم بإخفاء الشاشة القديمة تماماً لسلامة الكود
    setTimeout(() => {
        authScreen.classList.remove('active');
        
        // هنا يتم استدعاء دالة بناء الجدول وعرض اسم المستخدم الخاصة بك
        document.getElementById('welcomeUser').innerText = `أهلاً بك يا رفيق الرحلة: ${usernameInput}`;
        
        // إذا كان لديك دالة تقوم بتوليد مهام الجدول (مثال: buildTreatmentTable()) ضعها هنا:
        // buildTreatmentTable(); 
        
    }, 800); // 800ms مطابقة تماماً لوقت الترانزيشن في الـ CSS
}

// دالة تسجيل الخروج لإعادة قلب الشاشة لوضعها الطبيعي عند الخروج الآمن
function logout() {
    const container = document.querySelector('.container');
    const authScreen = document.getElementById('authScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    
    authScreen.classList.add('active');
    container.classList.remove('flipped-layout');
    
    setTimeout(() => {
        dashboardScreen.classList.remove('active');
        document.getElementById('username').value = "";
        document.getElementById('password').value = "";
    }, 800);
}

let currentUser = null;
let selectedAgeGroup = null;
let userProgressData = {};
let activeViewingWeek = 1;
const days = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];

document.addEventListener("DOMContentLoaded", () => {
    const storedData = localStorage.getItem("treatment_app_users");
    if (storedData) {
        userProgressData = JSON.parse(storedData);
    }
    localStorage.removeItem("treatment_app_session"); 
    currentUser = null;
    selectedAgeGroup = null;
    activeViewingWeek = 1; 
});

function getActualUserWeek(registrationDateStr) {
    if (!registrationDateStr) return 1;
    const regDate = new Date(registrationDateStr);
    const nowDate = new Date();
    const diffTime = Math.abs(nowDate - regDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const currentWeek = Math.ceil(diffDays / 7);
    return currentWeek > 0 ? currentWeek : 1;
}

function generateTasksForUser(ageGroup, week) {
    let effectiveWeek = week > 4 ? 4 : week;
    let tasks = [];

    // ====================================================
    // [ الفئة الأولى: الشباب واليافعين 10-30 سنة ]
    // ====================================================
    if (ageGroup === '10-30') {
        if (effectiveWeek === 1) {
            tasks = [
                { id: "fajr", text: "الاستيقاظ الفوري لشهود الفجر بالمسجد للتغلب على كسل النوم الصباحي" },
                { id: "prayers", text: "الالتزام التام بالصلوات الخمس فور الأذان لقطع الاسترسال مع المشتتات الرقمية" },
                { id: "quran", text: "تلاوة صفحتين من المصحف الشريف بتركيز كامل لبناء بيئة عقلية هادئة" },
                { id: "dhikr", text: "قراءة أذكار الصباح والمساء لحماية التفكير والوعي من الأفكار العشوائية الخاطئة" },
                { id: "sport", text: "تفرغ طاقة الجسد بتمارين منزلية سريعة (ضغط وبطن) لمدة 15 دقيقة فوراً" },
                { id: "phone_bed", text: "حظر دخول الهاتف لغرفة النوم نهائياً قبل موعد النوم بـ 30 دقيقة كاملة" },
                { id: "eye_guard", text: "تثبيت برامج الحظر، وإلغاء متابعة أي حساب تافه أو مثير على جميع المنصات" },
                { id: "pmo_free", text: "تحقيق نصر يومي نقي، والالتزام بعهد النقاء التام وصفر انتكاس" }
            ];
        } else if (effectiveWeek === 2) {
            tasks = [
                { id: "fajr", text: "التبكير لصلاة الفجر في المسجد مع صلاة ركعتي السنة القبلية لتعزيز قوة الإرادة" },
                { id: "prayers", text: "الحفاظ على السنن الرواتب التابعة للصلوات المفروضة لبناء عادات انضباط قوية" },
                { id: "quran", text: "تلاوة ربع حزب من القرآن الكريم بترتيل هادئ للمساعدة على تصفية الذهن" },
                { id: "dhikr", text: "ترديد أذكار الصباح والمساء كاملة مع التزام الاستغفار 100 مرة لزيادة الطمأنينة" },
                { id: "sport", text: "الخروج لممارسة رياضة الجري السريع أو الكارديو لمدة 30 دقيقة لرفع هرمونات السعادة الطبيعية" },
                { id: "phone_bed", text: "إبعاد الهاتف تماماً عن يدك واستبداله بكتاب ورقي تقرأ منه قبل النوم مباشرة" },
                { id: "edu_video", text: "مشاهدة فيديو توعوي واحد من منصات التعافي المعتمدة لفهم ألاعيب الدوبامين" },
                { id: "social_clean", text: "تنظيف السوشيال ميديا تماماً وتفعيل وضع اللون الرمادي للهاتف لتقليل جاذبيته" },
                { id: "water_flush", text: "شرب 3 لتر مياه يومياً وتنظيم الوجبات لرفع حيوية الجسد وكسر الخمول والكسل" },
                { id: "parents", text: "التقرب من الوالدين بتقديم مساعدة فعلية لهما لكسب دعاء صادق يدعم رحلتك" },
                { id: "eye_guard", text: "تطبيق قواعد غض البصر الرقمي الصارم وحظر أي محتوى مفاجئ فوراً دون نقاش نفسي" },
                { id: "pmo_free", text: "تثبيت الانتصار لليوم الثاني على التوالي والعيش بحرية ونقاء حقيقيين" }
            ];
        }
// ==========================================================================
//           محرك رحلة التعافي المطور - حماية الحساب الواحد لكل فئة
//                       [ الجزء 2 - القسم الأول من 2 ]
// ==========================================================================
        else if (effectiveWeek === 3) {
            tasks = [
                { id: "fajr", text: "الاستيقاظ قبل الفجر بـ 20 دقيقة للدعاء المستجاب في السحر ثم الذهاب للمسجد" },
                { id: "prayers", text: "شهود الصلوات الخمس في المسجد جماعة من تكبيرة الإحرام لكسر عادات التسويف" },
                { id: "quran", text: "تلاوة نصف حزب كامل من القرآن الكريم مع كتابة آية واحدة أثرت في قلبك" },
                { id: "dhikr", text: "جلسة تفكر بعد أذكار الصباح والمساء والتهليل 100 مرة لتعزيز الحصانة الفكرية" },
                { id: "sport", text: "التدريب الشاق في الجيم أو تمارين حديد ومقاومة مكثفة لمدة 45 دقيقة لإخراج الطاقة المكبوتة" },
                { id: "phone_bed", text: "إيقاف تشغيل الهاتف تماماً وتركه في صالة المنزل قبل النوم بـ 45 دقيقة كاملة" },
                { id: "shower_cold", text: "استخدام الماء البارد القاسي فوراً لقطع أي استرسال مع الأفكار أو الإلحاحات الفجائية" },
                { id: "book_read", text: "استثمار ساعة كاملة في تدوين ملخص لـ 10 صفحات قرأتها من كتاب ثقافي أو فكري" },
                { id: "skill_learn", text: "بناء تطبيق عملي أو إنجاز درس مكثف في مهارة تقنية تنفعك في بناء مستقبلك المهني" },
                { id: "istighfar", text: "المداومة على الاستغفار باللسان والقلب 200 مرة بنية نيل عون الله وتثبيت الهداية" },
                { id: "night_pray", text: "صلاة ركعتين قيام ليل بتلاوة متأنية خاشعة ومناجاة الله بالثبات والنجاة التامة" },
                { id: "digital_detox", text: "تطبيق الصيام الرقمي الصارم بترك كل الشاشات والإنترنت لـ 4 ساعات متواصلة نهاراً" },
                { id: "charity", text: "إخراج جزء من مصروفك الشخصي كصدقة سرية أو مساعدة رفيق محتاج لتطهير نفسك" },
                { id: "no_solitude", text: "الرفض التام للجلوس وحيداً في الغرفة وإجبار نفسك على التواجد بين الناس ومحيطك" },
                { id: "eye_guard", text: "غض البصر الرقمي والواقعي المطلق والانسحاب فوراً من أي نقاش أو تجمع يثير الفتن" },
                { id: "pmo_free", text: "سحق تام لكل رغبات الهروب والانتصار بعهد نقي وصفر انتكاس في التحدي المكثف" }
            ];
        } else if (effectiveWeek === 4) {
            tasks = [
                { id: "fajr", text: "الانضباط الحديدي بوجوب الصف الأول في الفجر مع المكث لقراءة أذكار الصباح كاملة" },
                { id: "prayers", text: "الحفاظ الصارم على الصلوات الخمس في المسجد وربط كل مواعيد ومخططات يومك بالصلاة" },
                { id: "quran", text: "تلاوة جزء كامل من القرآن الكريم بترتيل متأنٍ واستشعار عظمة الرسائل الإلهية" },
                { id: "dhikr", text: "جعل اللسان رطباً بالذكر والتسبيح أثناء الحركة والسير والقيام بالمهام طوال اليوم" },
                { id: "sport", text: "تحدي رياضي خارق ينهك طاقة الجسد السلبية بالكامل ويعزز البناء العضلي والتحمل الصارم" },
                { id: "phone_bed", text: "عزل غرفة النوم تماماً عن أي جهاز إلكتروني أو شاشات ذكية وجعلها للنوم فقط" },
                { id: "shower_cold", text: "الاستحمام بالماء البارد كعادة صباحية ثابتة لتنشيط الجهاز العصبي ورفع قوة المقاومة" },
                { id: "book_read", text: "إنهاء فصل كامل من كتاب دسم ومناقشة أفكاره أو كتابة مراجعة نقدية له" },
                { id: "skill_learn", text: "العمل على مشروع عملي خاص بالمهارة التي تتعلمها وصناعة نموذج تجريبي مستقل لك" },
                { id: "night_pray", text: "قيام الليل بـ 4 ركعات خاشعة مع طول القراءة ومناجاة باكية وصادقة بطلب حسن الخاتمة" },
                { id: "fasting", text: "الصيام التطوعي الشرعي الحقيقي لتهذيب الغرائز وتدريب النفس على الحرمان الاختياري الصارم" },
                { id: "tongue_guard", text: "صمت الانضباط: حفظ اللسان تماماً عن الألفاظ البذيئة، الجدال، الغيبة، والنميمة طوال النهار" },
                { id: "witr_pray", text: "المواظبة على صلاة الوتر في آخر الليل مع الدعاء المخلص لرفاق الرحلة بظهر الغيب" },
                { id: "ruqyah", text: "تخصيص وقت للاستماع الواعي للرقية الشرعية المطولة والجلوس في سكينة ونقاء مع الذات" },
                { id: "sleep_order", text: "النظام الاستراتيجي للنوم: النوم فوراً بعد العشاء والاستيقاظ المبكر جداً بنشاط عالي" },
                { id: "dhikr_tongue", text: "قول: (سبحان الله وبحمده، سبحان الله العظيم) 100 مرة بيقين تام لتطهير الوجدان" },
                { id: "clean_heart", text: "مسامحة كل من أخطأ في حقك وتطهير الصدر تماماً من أي غل أو حقد قبل النوم" },
                { id: "prod_day", text: "استثمار كل دقيقة في اليوم في إنتاجية دراسية أو مهنية صارمة وقطع التسويف نهائياً" },
                { id: "eye_guard", text: "المستوى الأقصى لغض البصر وحظر تام وتلقائي لأي منصة أو جروب يثير الشهوات" },
                { id: "pmo_free", text: "النصر النهائي المطلق، وبلوغ القمة بنقاء يومي ناصع وصفر انتكاس واستمرار القوة" }
            ];
        }
    }
// ==========================================================================
//           محرك رحلة التعافي المطور - حماية الحساب الواحد لكل فئة
//                       [ الجزء 2 - القسم الثاني من 2 ]
// ==========================================================================
    // ====================================================
    // [ الفئة الثانية: النضج والمسؤولية 30-50 سنة ]
    // ====================================================
    else if (ageGroup === '30-50') {
        if (effectiveWeek === 1) {
            tasks = [
                { id: "fajr_mid", text: "صلاة الفجر حاضرة في وقتها لنيل بركة الرزق والسكينة في بداية اليوم المهني والأسري" },
                { id: "prayers_mid", text: "الالتزام بالصلوات الخمس فور الأذان لتخفيف حدة القلق وتفريغ تراكمات وتوتر الأيام" },
                { id: "quran_mid", text: "قراءة صفحتين من القرآن الكريم لتسكين الروح وتطهير الأفكار بعد العودة من وظيفتك" },
                { id: "dhikr_mid", text: "الحفاظ على أذكار الصباح والمساء كاملة لحفظ الاتزان العاطفي أثناء المعاملات اليومية" },
                { id: "breathe_mid", text: "تمرين التنفس العميق 5 دقائق عند مواجهة ضغط أسرى أو مهني بدل الهروب للهاتف" },
                { id: "family_mid", text: "الجلوس مع الأبناء أو شريك الحياة بنية القرب العائلي وملء الفراغ العاطفي في المنزل" },
                { id: "eye_guard_mid", text: "غض البصر الرقمي التام ومنع التصفح العشوائي السري أثناء التعب أو فترات الراحة بالعمل" },
                { id: "pmo_free_mid", text: "نصر يومي نقي، وحماية استقرارك النفسي والأسري من أي اهتزاز أو تشتت" }
            ];
        } else if (effectiveWeek === 2) {
            tasks = [
                { id: "fajr_mid", text: "التبكير لصلاة الفجر في المسجد جماعة لنيل السكينة والبدء في الرزق بنية صافية" },
                { id: "prayers_mid", text: "المحافظة على الصلوات الخمس في المسجد مع الحفاظ على السنن الرواتب التابعة لها" },
                { id: "quran_mid", text: "تلاوة ربع حزب من القرآن الكريم بتدبر عميق لفهم المواعظ وتسكين ضغوط العقل" },
                { id: "dhikr_mid", text: "الاستغفار 100 مرة عقب أذكار الصباح والمساء لتخفيف ثقل المسؤوليات وأعباء الحياة" },
                { id: "walk_mid", text: "رياضة المشي السريع أو الهرولة لنصف ساعة لتفريغ الاحتقان العصبى وطرد الكسل" },
                { id: "family_mid", text: "قضاء حاجة أساسية أو مساعدة ملموسة في المنزل بوجه بشوش وسعيد بنية العبادة والود" },
                { id: "work_focus", text: "التركيز الكامل في إنتاجيتك بالوظيفة ومنع تصفح الإنترنت الشخصي في ساعات الدوام" },
                { id: "salawat_mid", text: "الصلاة على النبي 100 مرة لتفريج الكروب والهموم وتخفيف الأعباء النفسية" },
                { id: "mosque_mid", text: "أداء صلاتين مفروضتين على الأقل داخل المسجد جماعة لكسر العزلة والروتين" },
                { id: "food_clean", text: "تنظيم وجبات الطعام والامتناع عن السكريات المصنعة لرفع جودة الطاقة العقلية والبدنية" },
                { id: "eye_guard_mid", text: "منع الهروب الرقمي الخفي أثناء الخلافات أو المسؤوليات والتحلي بالشجاعة لمواجهة الواقع" },
                { id: "pmo_free_mid", text: "حماية عهد النقاء لليوم الثاني وتأمين بيتك ونفسك من فوضى الانتكاس" }
            ];
        } else if (effectiveWeek === 3) {
            tasks = [
                { id: "fajr_mid", text: "الاستيقاظ قبل الفجر بـ 15 دقيقة للدعاء الصادق بالثبات وصلاح الذرية والبيت" },
                { id: "prayers_mid", text: "شهود أربع صلوات مفروضة على الأقل في المسجد جماعة لتثبيت ركائز العادات الصالحة" },
                { id: "quran_mid", text: "تلاوة نصف حزب من القرآن الكريم مع السماع لتدبر الآيات لفصل عقلك عن هموم الرزق" },
                { id: "dhikr_mid", text: "قول سبحان الله وبحمده 100 مرة مع تلاوة الأذكار اليومية بيقين وهدوء تام" },
                { id: "walk_mid", text: "نشاط بدني أو تمرين مقاومة مكثف لمدة 40 دقيقة للتخلص التام من سموم التوتر اليومي" },
                { id: "family_mid", text: "جلسة استماع واحتواء كاملة لأبنائك أو شريك حياتك مع إغلاق الهواتف والشاشات" },
                { id: "mosque_mid_3", text: "التدريب الصارم على كظم الغيظ والتحكم التام في الانفعالات وردود الأفعال العصبية بالمنزل" },
                { id: "istighfar_mid", text: "الاستغفار 150 مرة والتهليل 100 مرة بنية فتح الأرزاق الحلال وتطهير الوجدان" },
                { id: "night_mid", text: "صلاة ركعتين قيام ليل بخشوع تام بنية طلب المعونة الإلهية لتيسير أمور عائلتك" },
                { id: "sirah_listen", text: "سماع 15 دقيقة من مادة صوتية في السيرة النبوية أو التربية الإيجابية لرفع وعيك الفكري" },
                { id: "anger_control", text: "تطبيق الصيام الرقمي في المساء لثلاث ساعات متواصلة لتقليل مشتتات العقل والذهن" },
                { id: "digital_detox", text: "إخراج صدقة خفية جارية أو رعاية حاجة أسرة متعففة بنية التوفيق والبركة في صحتك" },
                { id: "charity_mid", text: "أداء صلاة الضحى أربع ركعات متتالية كشكر يومي لله عز وجل على نعم العافية والمفاصل" },
                { id: "duha_mid", text: "حظر كامل لكافة المجموعات والمنصات غير الهادفة التي تستهلك طاقتك الذهنية وصحتك" },
                { id: "eye_guard_mid", text: "غض البصر التام في طريق العمل والأسواق والحفاظ على وقار السن والنضج والمسؤولية" },
                { id: "pmo_free_mid", text: "الانتصار في معركة الصمود النفسي، وصفر انتكاس، والعيش باتزان عاطفي وعقلي حقيقي" }
            ];
        } else if (effectiveWeek === 4) {
            tasks = [
                { id: "fajr_mid", text: "المواظبة التامة على تكبيرة الإحرام في صلاة الفجر بالمسجد لبناء بداية يوم قوية" },
                { id: "prayers_mid", text: "الالتزام الصارم بجميع الصلوات الخمس في جماعة بالمسجد وربط كل مواعيد عملك بالصلاة" },
                { id: "quran_mid", text: "تلاوة جزء كامل من القرآن الكريم بتدبر متأنٍ يضمن تصفية الروح من صخب الحياة" },
                { id: "dhikr_mid", text: "المحافظة الشاملة على أذكار اليوم كاملة مع جعل اللسان رطباً بالتسبيح أثناء تنقلاتك" },
                { id: "walk_mid", text: "تمرين رياضي متكامل وشاق ينهك طاقة الجسد السلبية ويعزز القوة واللياقة والتحمل" },
                { id: "family_mid", text: "التخطيط والقيادة لحلقة عائلية أسبوعية لمدارسة خلق طيب والسماع لهموم الأبناء واحتوائهم" },
                { id: "mosque_mid_4", text: "إغلاق جميع الأجهزة الإلكترونية والإنترنت تماماً من الساعة 9 مساءً لإعادة التوازن العقلي" },
                { id: "witr_mid", text: "المواظبة على ركعة الوتر الختامية بخشوع مع الدعاء الصادق لنفسك ولمحيطك بالهداية" },
                { id: "ruqyah_mid", text: "الاستماع للرقية الشرعية كاملة بيقين بنية تحصين بيتك ونفسك ونشر الهدوء الداخلي" },
                { id: "no_solitude_mid", text: "المنع البات للانفراد بالهاتف في الغرف المغلقة ليلاً وتحت أي مبرر لحماية عهد النقاء" },
                { id: "tongue_mid", text: "حفظ اللسان تماماً عن الغيبة والنميمة والمشاحنات اللفظية في العمل والمنزل طوال النهار" },
                { id: "parent_honor", text: "بر الوالدين أو صلة أرحامك المقربين بالزيارة أو بهدية تفقدية لنيل رضا الله والتوفيق" },
                { id: "fast_mid", text: "تحدي الصيام الرقمي عن جميع منصات التواصل طوال نهار العطلة إلا لضرورة العمل القصوى" },
                { id: "book_mid", text: "قراءة 15 صفحة من كتاب رصين في التربية الأسرية، الإدارة أو الفكر الإسلامي النافع" },
                { id: "sleep_order_mid", text: "النظام الاستراتيجي للنوم: النوم مبكراً فور العشاء والاستيقاظ للفجر بنشاط وبكور تام" },
                { id: "sujood_shukr", text: "سجدة شكر لله يومية على نعمة النضج وعافية الجسد والنجاة من فخاخ الانتكاس والضياع" },
                { id: "clean_heart_mid", text: "تطهير الصدر تماماً ومسامحة الجميع والعيش بسلام نقّي داخلي قبل وضع رأسك على الفراش" },
                { id: "prod_day_mid", text: "كتابة وتنظيم الأولويات المهنية والأسرية لليوم التالي بدقة لمنع العشوائية والتسويف" },
                { id: "eye_guard_mid", text: "المستوى الأقصى لغض البصر، وحماية الاتزان الوجداني من المثيرات البصرية والسمعية" },
                { id: "pmo_free_mid", text: "الحرية الكاملة والنقاء المطلق، وبلوغ قمة التعافي والنضج الإيجابي المستدام بنسبة 100%" }
            ];
        }
    }
// ==========================================
// محرك رحلة التعافي المطور - [الرسالة 4 - الجزء 1 من 2]
// ==========================================
    // ====================================================
    // [ الفئة الثالثة: الحكمة والسلام الروحي 50 سنة فما فوق ]
    // ====================================================
    else if (ageGroup === '50+' || ageGroup === '50') {
        if (effectiveWeek === 1) {
            tasks = [
                { id: "fajr_senior", text: "شهود صلاة الفجر في المسجد ونيل نورها التام والبركة الصباحية لفتح أبواب السكينة الأولى" },
                { id: "prayers_senior", text: "الحفاظ الكامل على جميع الصلوات الخمس المفروضة في أول وقتها بوقار وطمأنينة قلبية" },
                { id: "quran_senior", text: "قراءة صفحتين بتأمل خاشع وتدبر بطيء من المصحف الشريف لتهدئة النفس وتنوير البصيرة" },
                { id: "dhikr_senior", text: "المواظبة الكاملة على أذكار الصباح والمساء والتحصينات اليومية لراحة البال والقلب تماماً" },
                { id: "walk_senior", text: "رياضة المشي الخفيف والمريح لمدة 15 دقيقة للحفاظ على مرونة العظام والمفاصل وتنشيط البدن" },
                { id: "kin_senior", text: "السؤال والاطمئنان على الأبناء أو الأحفاد بنية المحبة وإدخال السرور وتوثيق الروابط العائلية" },
                { id: "eye_guard_senior", text: "حفظ البصر والسمع عما يخدش الروح والوقار والسكينة الحكيمة والبعد عن صخب الأخبار والشاشات" },
                { id: "pmo_free_senior", text: "يوم طاهر نقي، وتصفية كاملة للخواطر والعيش بقلب سليم مستشعر بنعمة الهداية والتوبة" }
            ];
        } else if (effectiveWeek === 2) {
            tasks = [
                { id: "fajr_senior", text: "شهود صلاة الفجر في المسجد جماعة مع التزام التبكير والجلوس للدعاء والذكر قبل الإقامة" },
                { id: "prayers_senior", text: "الحفاظ على السنن الرواتب اثنتي عشرة ركعة التابعة لفرائض اليوم لبناء حصن روحي عظيم" },
                { id: "quran_senior", text: "تلاوة ربع حزب من القرآن الكريم بترتيل وتؤدة وهدوء مع تدبر معاني الآيات بدقة وعمق" },
                { id: "dhikr_senior", text: "قول لا إله إلا الله وحده لا شريك له مئة مرة بيقين وسكينة لتطهير الفكر وتهذيب النفس" },
                { id: "walk_senior", text: "رياضة المشي المعتدل لنصف ساعة في الهواء الطلق لتنشيط الدورة الدموية وتفريغ طاقة الفراغ" },
                { id: "kin_senior", text: "زيارة أو اتصال لصلة الرحم مع الأقارب بنية الطاعة ونشر الود والرحمة والبر" },
                { id: "tahlil_senior", text: "الإنصات الواعي والمحب للمصحف المرتل بصوت قارئك المفضل لمدة نصف ساعة بعيداً عن الهواتف" },
                { id: "quran_listen", text: "تقديم صدقة خفية بسيطة تترك بركة مباركة في أهلك وصحتك ويومك وتجلب السلام الداخلي" },
                { id: "sunnah_senior", text: "تطهير الهاتف تماماً من مجموعات الواتساب أو منصات الأخبار المزعجة التي تسبب القلق وضغط الدم" },
                { id: "charity_senior", text: "استبدال المنبهات والكافيين الزائد بمشروبات عشبية طبيعية مهدئة للمساعدة على النوم العميق باكراً" },
                { id: "eye_guard_senior", text: "حفظ البصر والسمع عما يخدش الروح والوقار والسكينة الحكيمة والبعد عن المشتتات الرقمية" },
                { id: "pmo_free_senior", text: "يوم طاهر نقي، وتصفية كاملة للخواطر والعيش بقلب سليم مستشعر بنعمة الهداية والتوبة" }
            ];
        } else if (effectiveWeek === 3) {
            tasks = [
                { id: "fajr_senior", text: "الذهاب للمسجد قبل أذان الفجر بـ 10 دقائق والتبتل والدعاء في وقت السحر المبارك" },
                { id: "prayers_senior", text: "الحفاظ على جميع الصلوات الخمس كاملة داخل المسجد جماعة في الصف الأول لنيل عظيم الأجر" },
                { id: "quran_senior", text: "تلاوة نصف حزب من القرآن الكريم مع الاطلاع على كتاب تفسير ميسر لزيادة الفهم والوعي" },
                { id: "dhikr_senior", text: "أداء صلاة الضحى أربع ركعات بخشوع تام كشكر وتعبد يومي على عافية الجسد وسلامة مفاصل البدن" },
                { id: "walk_senior", text: "مشي معتدل متواصل لـ 40 دقيقة مع جعل اللسان رطباً بالاستغفار والذكر والتحميد طوال الطريق" },
                { id: "mosque_senior_all", text: "صيام يوم الخميس أو الإثنين تطوعاً وشكراً لتهذيب الجسد ورفع معدلات الروحانيات والنقاء الشامل" },
                { id: "salawat_senior", text: "الصلاة على النبي مئة مرة بتدبر لتفريج الهموم ونيل مرتبة الشفاعة وتنوير دروب الحياة" },
                { id: "istighfar_senior", text: "الاستغفار الصادق لجميع المؤمنين والمؤمنات الأحياء منهم والأموات لتوسيع مدارك الصدر والسلام" },
                { id: "duha_senior", text: "صلاة ركعتين خاشعتين قبل الفجر في السحر ومناجاة الله بالإخلاص والثبات التام وحسن الختام" },
                { id: "night_senior", text: "قراءة حديثين من كتاب رياض الصالحين وفهم أحكامهما وتدبرهما لتغذية العقل والفكر النافع" },
                { id: "reconciliation", text: "السعي الفعلي للإصلاح وتقريب وجهات النظر بين متخاصمين في عائلتك أو محيطك بحكمة وقار الشيوخ" },
                { id: "contentment_senior", text: "الرضا التام بقضاء الله والابتعاد عن الشكوى أو كثرة التذمر في محيطك ونشر الكلمة الطيبة دائماً" },
                { id: "hadith_senior", text: "تفريغ القلب من أي شحناء أو حسد تجاه أي مسلم والعيش بنقاء تام واحتضان العائلة بحب" },
                { id: "heart_clean_senior", text: "منع استخدام الهاتف تماماً في ساعات المساء المتأخرة والتحول التام للهدوء العائلي والذاتي" },
                { id: "eye_guard_senior", text: "حفظ البصر والسمع عما يخدش الروح والوقار والسكينة الحكيمة والبعد عن المشتتات الرقمية" },
                { id: "pmo_free_senior", text: "يوم طاهر نقي، وتصفية كاملة للخواطر والعيش بقلب سليم مستشعر بنعمة الهداية والتوبة" }
            ];
        } else if (effectiveWeek === 4) {
            tasks = [
                { id: "fajr_senior", text: "شهود صلاة الفجر في المسجد جماعة والجلوس في المصلى بخشوع حتى شروق الشمس لقراءة أذكارك كاملة" },
                { id: "prayers_senior", text: "أداء الصلوات الخمس في جماعة المسجد مع التزام الصف الأول خلف الإمام مباشرة في كل الفرائض" },
                { id: "quran_senior", text: "تلاوة جزء كامل من القرآن الكريم بتدبر وخشوع تام وانفصال كامل عن ضجيج ومشاغل الدنيا" },
                { id: "dhikr_senior", text: "المواظبة على قيام الليل بأربع ركعات على الأقل في السحر والدعاء بيقين لحفظ الدين والنفس والأهل" },
                { id: "walk_senior", text: "رياضة المشي السريع المتزن لنصف ساعة كاملة للمحافظة على اللياقة الحركية والصحة العامة بكفاءة" },
                { id: "mosque_senior_all_4", text: "الالتزام التام بالصلوات الخمس في جماعة بالمسجد مع الصف الأول من تكبيرة الإحرام دون أي تكاسل" },
                { id: "tasbih_senior", text: "المداومة على قول سبحان الله وبحمده مئة مرة لتساقط جميع الخطايا ونيل نقاء روحي شامل وعميق" },
                { id: "charity_continuous", text: "المساهمة في صدقة جارية ممتدة (كسقيا ماء أو كفالة) تترك أثراً مباركاً وصلاحاً لذريتك ونفعاً للمجتمع" },
                { id: "night_prayer_4", text: "سجدة شكر لله يومية في جوف الليل على نعمة الوقار والصحة والعافية الروحية والبدنية المتجددة" },
                { id: "sujood_shukr_senior", text: "منع استخدام الهاتف منفرداً في الغرف المغلقة أوقات متأخرة للحفاظ على صفاء بصيرة القلب تماماً" },
                { id: "no_phone_senior", text: "جمع شمل العائلة ونشر البهجة والمحبة والتوجيه التربوي الحكيم لهم ونقل خبراتك وتجاربك بحب" },
                { id: "family_gathering", text: "مراجعة الحقوق المادية والمعنوية لأصحابها وتنظيم الأوراق بعدل وإنصاف والعيش بضمير ونفس مستريحة" },
                { id: "rights_check", text: "حفظ اللسان تماماً عن لغو الحديث، اللوم، المشاحنات، والغيبة طوال النهار والاتصاف بالصمت والهدوء" },
                { id: "tongue_senior", text: "نقل نصيحة حكيمة مفصلة أو تجربة ملهمة لشاب من العائلة أو الجيران لإنارة طريقه ومساعدته" },
                { id: "wisdom_share", text: "ختام اليوم بركعة الوتر الخاشعة والدعاء لجميع المتعافين بظهر الغيب بالثبات والنقاء المستمر" },
                { id: "witr_senior_4", text: "الاستماع للرقية الشرعية كاملة بيقين بنية التحصين الشامل من وساوس وألاعيب الشيطان وهدوء المنزل" },
                { id: "ruqyah_senior_4", text: "مسامحة كل البشر دون استثناء والعيش بسلام ونقاء وتفريغ الصدر من أي ضيق أو زعل قبل النوم" },
                { id: "clean_soul_bed", text: "استغلال كل دقيقة في اليوم في عمل صالح، ذكر، إنتاجية هادئة أو قضاء حوائج الناس بحب" },
                { id: "eye_guard_senior", text: "حفظ البصر والسمع عما يخدش الروح والوقار والسكينة الحكيمة والبعد عن المشتتات الرقمية" },
                { id: "pmo_free_senior", text: "يوم طاهر نقي، وتصفية كاملة للخواطر والعيش بقلب سليم مستشعر بنعمة الهداية والتوبة" }
            ];
        }
    }
    else {
        return generateTasksForUser('50+', week);
    }
    return tasks;
}
// ==========================================
// محرك رحلة التعافي المطور - [الرسالة 4 - الجزء 2 من 2]
// ==========================================
function selectAge(age) {
    selectedAgeGroup = age;
    document.getElementById("ageScreen").classList.remove("active");
    document.getElementById("authScreen").classList.add("active");
    document.getElementById("authTitle").innerText = `تأمين بروتوكول الفئة (${age})`;
}

function handleAuth() {
    const userInp = document.getElementById("username").value.trim();
    const passInp = document.getElementById("password").value.trim();
    const errorEl = document.getElementById("authError");

    if (!userInp || !passInp) {
        errorEl.innerText = "برجاء كتابة الاسم وكلمة المرور لتأمين رحلتك العلاجية.";
        return;
    }

    errorEl.innerText = "";

    // 1. التحقق إذا كان المستخدم مسجلاً مسبقاً (تسجيل دخول عادي)
    if (userProgressData[userInp]) {
        if (userProgressData[userInp].password !== passInp) {
            errorEl.innerText = "⚠️ كلمة المرور غير صحيحة! هذا الاسم محجوز لرفيق آخر.";
            return;
        }
        currentUser = userInp;
        selectedAgeGroup = userProgressData[currentUser].ageGroup;
        activeViewingWeek = getActualUserWeek(userProgressData[currentUser].registrationDate); 
    } 
    // 2. محاولة إنشاء حساب جديد (تسجيل لأول مرة) مع حظر الحسابات المتكررة في نفس الفئة
    else {


     

        // إذا كانت الفئة شاغرة، يتم إتمام التسجيل بنجاح
        currentUser = userInp;
        userProgressData[currentUser] = {
            password: passInp,
            ageGroup: selectedAgeGroup,
            registrationDate: new Date().toISOString(),
            weeksData: {}
        };
        saveToLocalStorage();
        activeViewingWeek = 1; 
    }

    showDashboard();
}

function showDashboard() {
    document.getElementById("ageScreen").classList.remove("active");
    document.getElementById("authScreen").classList.remove("active");
    document.getElementById("dashboardScreen").classList.add("active");
    document.getElementById("welcomeUser").innerText = `مرحباً بك في فضائك الآمن يا رفيق: ${currentUser} 🌟`;
    
    addNavigationButtons();
    buildTreatmentTable();
}

function addNavigationButtons() {
    let navBox = document.getElementById("weekNavBox");
    if (!navBox) {
        navBox = document.createElement("div");
        navBox.id = "weekNavBox";
        navBox.style.cssText = "display:flex; justify-content:center; gap:15px; margin: 20px 0; align-items:center;";
        
        const prevBtn = document.createElement("button");
        prevBtn.className = "btn";
        prevBtn.style.cssText = "padding:8px 20px; font-size:0.9rem; background:#1e293b; color:#fff;";
        prevBtn.innerText = "➡ الأسبوع السابق"; 
        prevBtn.onclick = () => changeWeek(-1);

        const weekLabel = document.createElement("span");
        weekLabel.id = "weekLabelDisplay";
        weekLabel.style.cssText = "font-size:1.2rem; font-weight:700; color:#D4AF37; font-family:'Amiri', serif;";

        const nextBtn = document.createElement("button");
        nextBtn.className = "btn btn-gold";
        nextBtn.style.cssText = "padding:8px 20px; font-size:0.9rem;";
        nextBtn.innerText = "الأسبوع التالي ⬅";
        nextBtn.onclick = () => changeWeek(1);

        navBox.appendChild(prevBtn);
        navBox.appendChild(weekLabel);
        navBox.appendChild(nextBtn);

        const tableResponsive = document.querySelector(".table-responsive");
        if (tableResponsive && tableResponsive.parentNode) {
            tableResponsive.parentNode.insertBefore(navBox, tableResponsive);
        } else {
            const dashboard = document.getElementById("dashboardScreen");
            if (dashboard) dashboard.appendChild(navBox);
        }
    }
}

function changeWeek(direction) {
    const targetWeek = activeViewingWeek + direction;
    if (targetWeek < 1) return; 
    activeViewingWeek = targetWeek; 
    buildTreatmentTable();
}

function buildTreatmentTable() {
    const userData = userProgressData[currentUser];
    const tableBody = document.getElementById("tableBody");
    
    if (!tableBody) return; 
    
    const labelDisplay = document.getElementById("weekLabelDisplay");
    const infoDisplay = document.getElementById("currentWeekInfo");
    
    if (labelDisplay) labelDisplay.innerText = `الأسبوع  [ ${activeViewingWeek} ]`;
    if (infoDisplay) infoDisplay.innerText = `أنت الان في مهام الأسبوع  رقم ( ${activeViewingWeek} )`;

    const tasks = generateTasksForUser(userData.ageGroup, activeViewingWeek);
    tableBody.innerHTML = ""; 

    if (!userData.weeksData[activeViewingWeek]) {
        userData.weeksData[activeViewingWeek] = {};
    }

    tasks.forEach((task) => {
        const row = document.createElement("tr");
        row.className = "task-row";

        const taskCell = document.createElement("td");
        taskCell.className = "task-cell";
        taskCell.innerText = task.text; 
        row.appendChild(taskCell);

        days.forEach((day) => {
            const dayCell = document.createElement("td"); 
            const checkKey = `${task.id}_${day}`;
            const currentStatus = userData.weeksData[activeViewingWeek][checkKey] || "";

            const checkDiv = document.createElement("div");
            checkDiv.className = `day-check ${currentStatus}`;
            if (currentStatus === "success") checkDiv.innerText = "✓";
            if (currentStatus === "fail") checkDiv.innerText = "✕";

            checkDiv.onclick = () => {
                if (!checkDiv.classList.contains("success") && !checkDiv.classList.contains("fail")) {
                    checkDiv.classList.add("success"); checkDiv.innerText = "✓";
                    userData.weeksData[activeViewingWeek][checkKey] = "success";
                } else if (checkDiv.classList.contains("success")) {
                    checkDiv.classList.remove("success"); checkDiv.classList.add("fail"); checkDiv.innerText = "✕";
                    userData.weeksData[activeViewingWeek][checkKey] = "fail";
                } else {
                    checkDiv.classList.remove("fail"); checkDiv.innerText = "";
                    delete userData.weeksData[activeViewingWeek][checkKey];
                }
                
                saveToLocalStorage();
                updateProgressUI(tasks, activeViewingWeek);
            };

            dayCell.appendChild(checkDiv);
            row.appendChild(dayCell);
        });

        tableBody.appendChild(row);
    });

    updateProgressUI(tasks, activeViewingWeek);
}

function getPercentageValue(tasks, week) {
    const userData = userProgressData[currentUser];
    if (!userData) return 0;
    const weekData = userData.weeksData[week] || {};
    const totalPossibleChecks = tasks.length * days.length;
    let successCount = 0;

    tasks.forEach((task) => {
        days.forEach((day) => {
            const checkKey = `${task.id}_${day}`;
            if (weekData[checkKey] === "success") { successCount++; }
        });
    });

    return totalPossibleChecks > 0 ? Math.round((successCount / totalPossibleChecks) * 100) : 0;
}

function updateProgressUI(tasks, week) {
    const percentage = getPercentageValue(tasks, week);
    const progressEl = document.getElementById("progressPercent");
    if (progressEl) progressEl.innerText = `${percentage}%`;
}

function saveToLocalStorage() {
    localStorage.setItem("treatment_app_users", JSON.stringify(userProgressData));
}

function resetUserData() {
    if (confirm("⚠️ هل أنت متأكد تماماً أنك تريد تصفير وحذف كل جداولك وبياناتك المسجلة لهذه الرحلة والبدء من جديد؟")) {
        if (userProgressData[currentUser]) {
            userProgressData[currentUser].weeksData = {}; 
            saveToLocalStorage();
            buildTreatmentTable(); 
            alert("🔄 تم تصفير كافة بياناتك بنجاح، يمكنك البدء من جديد الآن بكامل القوة!");
        }
    }
}

function logout() {
    currentUser = null;
    selectedAgeGroup = null;
    localStorage.removeItem("treatment_app_session");
    
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    const errorEl = document.getElementById("authError");
    if (errorEl) errorEl.innerText = "";

    const navBox = document.getElementById("weekNavBox");
    if (navBox) navBox.remove();

    document.getElementById("dashboardScreen").classList.remove("active");
    document.getElementById("ageScreen").classList.add("active");
}

const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('togglePassword');
const eyeOpenIcon = document.getElementById('eyeOpenIcon');
const eyeClosedIcon = document.getElementById('eyeClosedIcon');

togglePasswordButton.addEventListener('click', function () {
    // التحقق من نوع الحقل وتبديله
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // تبديل ظهور الأيقونات بناءً على الحالة
    if (type === 'password') {
        eyeOpenIcon.style.display = 'block';
        eyeClosedIcon.style.display = 'none';
        this.setAttribute('aria-label', 'إظهار كلمة المرور');
    } else {
        eyeOpenIcon.style.display = 'none';
        eyeClosedIcon.style.display = 'block';
        this.setAttribute('aria-label', 'إخفاء كلمة المرور');
    }
});

// الجزء الأول: تشغيل الصوت ومؤثرات التسبيح وقاعدة بيانات أذكار الصباح

// إنتاج تأثير صوتي إلكتروني يحاكي الخاتم الذكي بدون الحاجة لملفات خارجية
function playClickSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1200, audioCtx.currentTime); // تردد النقرة
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // درجة الصوت خفيفة ومريحة
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.08); // تلاشي سريع
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
        console.log("Audio not supported or blocked by browser yet");
    }
}

// قاعدة بيانات الورد اليومي الكبرى
const azkarData = {
 

   
        morning: [
            { text: "أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.", count: 1, guide: "فضل الذكر: من قالها حين يصبح أجير من الجن حتى يمسي.", source: "سورة البقرة - آية الكرسي" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الإخلاص" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الفلق" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الناس" },
            { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", count: 1, guide: "الدليل: كان نبي الله ﷺ يقولها إذا أصبح.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ بكَ أصْبَحْنَا، وبكَ أمْسَيْنَا، وبكَ نَحْيَا، وبكَ نَمُوتُ، وإلَيْكَ النُّشُورُ.", count: 1, guide: "الدليل: من السنن الثابتة لافتتاح اليوم بعبودية تامة لله.", source: "سنن الترمذي" },
            { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1, guide: "فضل الذكر: (سيد الاستغفار) من قالها موقناً بها ومات من يومه دخل الجنة.", source: "صحيح البخاري" },
            { text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. (أربع مرات)", count: 4, guide: "فضل الذكر: من قالها أربعاً أعتقه الله من النار.", source: "سنن أبي داود" },
            { text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَهُ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", count: 1, guide: "فضل الذكر: من قالها حين يصبح فقد أدى شكر يومه.", source: "سنن أبي داود" },
            { text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ. (ثلاثاً)", count: 3, guide: "الدليل: دعوات كان يكررها النبي ﷺ ثلاثاً في الصباح.", source: "سنن أبي داود" },
            { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ. (سبع مرات)", count: 7, guide: "فضل الذكر: كفاه الله ما أهمه من أمر الدنيا والآخرة.", source: "سنن أبي داود وصححه الألباني" },
            { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالُ مِنْ تَحْتِي.", count: 1, guide: "الدليل: لم يكن رسول الله ﷺ يدع هؤلاء الدعوات حين يصبح.", source: "صحيح ابن ماجه" },
            { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", count: 1, guide: "الدليل: علمها النبي ﷺ لأبي بكر الصديق ليقولها صباحاً.", source: "صحيح الترمذي" },
            { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ. (ثلاثاً)", count: 3, guide: "فضل الذكر: لم يضره شيء قط.", source: "سنن الترمذي" },
            { text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيَّاً. (ثلاثاً)", count: 3, guide: "فضل الذكر: كان حقاً على الله أن يرضيه يوم القيامة.", source: "مسند أحمد" },
            { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ. (ثلاثاً)", count: 3, guide: "الدليل: وصية النبي ﷺ لفاطمة رضي الله عنها أن تقولها صباحاً.", source: "صحيح الترغيب" },
            { text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", count: 1, guide: "الدليل: كان النبي ﷺ يعلمها لأاصحابه ليقولوها مع إشراقة كل يوم.", source: "مسند أحمد" },
            { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. (مائة مرة)", count: 100, guide: "فضل الذكر: حُطت خطاياه وإن كانت مثل زبد البحر.", source: "صحيح مسلم" },
            { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. (مائة مرة)", count: 100, guide: "فضل الذكر: كانت له عدل عشر رقاب، وكُتبت له مائة حسنة، ومُحيت عنه مائة سيئة.", source: "صحيح البخاري" },
            { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. (عشر مرات)", count: 10, guide: "فضل الذكر: كانت كعتق رقبة من ولد إسماعيل.", source: "مسند أحمد" },
            { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ. (ثلاثاً)", count: 3, guide: "فضل الذكر: كلمات تعدل العبادة الطويلة.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", count: 1, guide: "الدليل: كان النبي ﷺ يقولها بعد أن يسلم من صلاة الصبح.", source: "صحيح ابن ماجه" },
            { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ. (مائة مرة)", count: 100, guide: "الدليل: امتثالاً لهدي النبي ﷺ الذي كان يستغفر في اليوم مائة مرة.", source: "صحيح مسلم" }
        ],



// الجزء الثاني: قاعدة بيانات أذكار المساء والأدعية المأثورة

            evening: [
            { text: "أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ.", count: 1, guide: "فضل الذكر: من قالها حين يمسي أجير من الجن حتى يصبح.", source: "سورة البقرة - آية الكرسي" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الإخلاص" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُل| أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الفلق" },
            { text: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تكفيه من كل شيء.", source: "سورة الناس" },
            { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", count: 1, guide: "الدليل: كان نبي الله ﷺ يقولها إذا أمسى.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ بكَ أمْسَيْنَا، وبكَ أصْبَحْنَا، وبكَ نَحْيَا، وبكَ نَمُوتُ، وإلَيْكَ الْمَصِيرُ.", count: 1, guide: "الدليل: من السنن الثابتة لافتتاح المساء بعبودية تامة لله.", source: "سنن الترمذي" },
            { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1, guide: "فضل الذكر: (سيد الاستغفار) من قالها موقناً بها ومات من ليلته دخل الجنة.", source: "صحيح البخاري" },
            { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَوَحْدَكَ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ. (أربع مرات)", count: 4, guide: "فضل الذكر: من قالها أربعاً أعتقه الله من النار.", source: "سنن أبي داود" },
            { text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَهُ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", count: 1, guide: "فضل الذكر: من قالها حين يمسي فقد أدى شكر ليلته.", source: "سنن أبي داود" },
            { text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ. (ثلاثاً)", count: 3, guide: "الدليل: دعوات كان يكررها النبي ﷺ ثلاثاً في المساء.", source: "سنن أبي داود" },
            { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ. (سبع مرات)", count: 7, guide: "فضل الذكر: كفاه الله ما أهمه من أمر الدنيا والآخرة.", source: "سنن أبي داود وصححه الألباني" },
            { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالُ مِنْ تَحْتِي.", count: 1, guide: "الدليل: لم يكن رسول الله ﷺ يدع هؤلاء الدعوات حين يمسي.", source: "صحيح ابن ماجه" },
            { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", count: 1, guide: "الدليل: علمها النبي ﷺ لأبي بكر الصديق ليقولها مساءً.", source: "صحيح الترمذي" },
            { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ. (ثلاثاً)", count: 3, guide: "فضل الذكر: لم يضره شيء قط.", source: "سنن الترمذي" },
            { text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيَّاً. (ثلاثاً)", count: 3, guide: "فضل الذكر: كان حقاً على الله أن يرضيه يوم القيامة.", source: "مسند أحمد" },
            { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ. (ثلاثاً)", count: 3, guide: "الدليل: وصية النبي ﷺ لفاطمة رضي الله عنها أن تقولها مساءً.", source: "صحيح الترغيب" },
            { text: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", count: 1, guide: "الدليل: كان النبي ﷺ يعلمها لأاصحابه ليقولوها مع إشراقة كل مساء.", source: "مسند أحمد" },
            { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ. (مائة مرة)", count: 100, guide: "فضل الذكر: حُطت خطاياه وإن كانت مثل زبد البحر.", source: "صحيح مسلم" },
            { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. (مائة مرة)", count: 100, guide: "فضل الذكر: كانت له حرزاً من الشيطان حتى يصبح.", source: "صحيح البخاري" },
            { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. (عشر مرات)", count: 10, guide: "فضل الذكر: كانت كعتق رقبة من ولد إسماعيل.", source: "مسند أحمد" },
            { text: "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ. (ثلاثاً)", count: 3, guide: "فضل الذكر: تحمي من لدغات العقارب والسموم والشرور في الليل.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ. (عشر مرات)", count: 10, guide: "فضل الذكر: من صلى عليّ حين يمسي أدركته شفاعتي يوم القيامة.", source: "صحيح الجامع" },
            { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ. (مائة مرة)", count: 100, guide: "الدليل: هدي النبي ﷺ في الاستغفار والتوبة اليومية.", source: "صحيح مسلم" }
        ],
        duas: [
            { text: "اللَّهُمَّ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.", count: 1, guide: "فضل الدعاء: كان أكثر دعاء النبي ﷺ لما يجمعه من خير الدارين.", source: "متفق عليه" },
            { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ.", count: 1, guide: "فضل الدعاء: دعاء عظيم للتحصين وطلب دوام الصحة والنعمة.", source: "صحيح مسلم" },
            { text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ.", count: 1, guide: "فضل الدعاء: كان النبي ﷺ يكثر من هذا الدعاء تضرعاً لله بالثبات.", source: "سنن الترمذي" },
            { text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.", count: 1, guide: "فضل الدعاء: علمه النبي ﷺ لعائشة رضي الله عنها وهو دعاء شامل للغفران والرحمة.", source: "سنن الترمذي" },
            { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.", count: 1, guide: "فضل الدعاء: من الأدعية الجامعة لخير الدين والدنيا والنفس الباطنة.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ.", count: 1, guide: "فضل الدعاء: دعاء نبوي شامل لمغفرة كافة الذنوب والخطايا.", source: "صحيح مسلم" },
            { text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.", count: 1, guide: "فضل الدعاء: وصية النبي ﷺ لمعاذ بن جبل أن يقولها دبر كل صلاة مكتوبة.", source: "صحيح سنن أبي داود" },
            { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.", count: 1, guide: "فضل الدعاء: من دعاء النبي ﷺ لفك الكروب وإبعاد الهموم وحمايتك من الديون.", source: "صحيح البخاري" }
        ]
    };

   
   



// الجزء الثالث المعدل: إلغاء الحفظ التلقائي، وتشغيل محرك العداد والأنيميشن السلس

let currentCategoryName = '';
let currentCategory = [];
let currentIndex = 0;
let userClickCount = 0;  // العداد التصاعدي الذي يبدأ من الصفر ويصعد لأعلى
let targetCount = 0;     // المستهدف المطلوب للذكر الحالي

// دالة الانتقال إلى شاشة الأذكار المحددة
function showAzkar(category) {
    currentCategoryName = category;
    currentCategory = JSON.parse(JSON.stringify(azkarData[category])); // نسخ البيانات للحفاظ عليها
    
    // تم إلغاء الحفظ التلقائي: البداية دائماً من الذكر الأول
    currentIndex = 0;
    
    // تحديد العنوان بناء على القسم
    if(category === 'morning') {
        document.getElementById('azkar-title').innerText = 'أذكار الصباح';
    } else if(category === 'evening') {
        document.getElementById('azkar-title').innerText = 'أذكار المساء';
    } else {
        document.getElementById('azkar-title').innerText = 'أدعية مأثورة';
    }
    
    // حركة أنيميشن انتقال الشاشات الفخمة
    document.getElementById('main-view').classList.remove('active');
    setTimeout(() => {
        document.getElementById('main-view').style.display = 'none';
        document.getElementById('azkar-view').style.display = 'block';
        setTimeout(() => {
            document.getElementById('azkar-view').classList.add('active');
            updateZekrDisplay();
        }, 50);
    }, 400);
}

// دالة العودة للشاشة الرئيسية
function showMainView() {
    document.getElementById('azkar-view').classList.remove('active');
    setTimeout(() => {
        document.getElementById('azkar-view').style.display = 'none';
        document.getElementById('main-view').style.display = 'block';
        setTimeout(() => {
            document.getElementById('main-view').classList.add('active');
        }, 50);
    }, 400);
}

// دالة تحديث وعرض البيانات الحالية على الشاشة مع حركة سلسة مريحة للعين
function updateZekrDisplay(direction = '') {
    const slider = document.getElementById('zekr-slider');
    
    // تطبيق أنيميشن التلاشي والانزلاق السلس بناءً على الاتجاه لمنع تشتت النظر
    if (direction === 'next') {
        slider.classList.add('fade-out');
    } else if (direction === 'prev') {
        slider.classList.add('fade-out-prev');
    }

    setTimeout(() => {
        const item = currentCategory[currentIndex];
        
        // تصفير العداد لتبدأ الحسبة من الصفر تصاعدياً
        userClickCount = 0;
        targetCount = item.count;
        
        // حقن النصوص داخل الواجهة
        document.getElementById('zekr-text').innerText = item.text;
        document.getElementById('zekr-source').innerText = item.source || "";
        document.getElementById('zekr-guide').innerText = item.guide || "دليل الذكر: فضل عظيم وثواب مضاعف في السنة النبوية.";
        
        // تحديث أرقام العداد والمستهدف والمؤشر السفلي
        document.getElementById('counter-number').innerText = userClickCount;
        document.getElementById('target-number').innerText = targetCount;
        document.getElementById('progress-text').innerText = `${currentIndex + 1} / ${currentCategory.length}`;
        
        // إزالة التلوين الأخضر عند الانتقال لذكر جديد لم يكتمل بعد
        document.getElementById('counter-btn').classList.remove('completed');
        
        // إزالة تأثير التلاشي لتظهر الأذكار بانسيابية فائقة
        slider.classList.remove('fade-out', 'fade-out-prev');
    }, direction ? 250 : 0); // إذا لم يكن هناك اتجاه يتم التحديث فوراً
}

// دالة الضغط على العداد (تصاعدية لأعلى)
function countPress() {
    if (userClickCount < targetCount) {
        userClickCount++;
        document.getElementById('counter-number').innerText = userClickCount;
        
        // تشغيل المؤثر الصوتي الإلكتروني الفخم المدمج
        playClickSound();
        
        // تفعيل اهتزاز الهاتف الذكي لإحساس بالتسبيح الواقعي (35 ملي ثانية)
        if (navigator.vibrate) {
            navigator.vibrate(35);
        }
        
        // عند مطابقة الرقم التصاعدي للمستهدف المطلوب
        if (userClickCount === targetCount) {
            document.getElementById('counter-btn').classList.add('completed');
            
            // انتقال تلقائي فخم للذكر التالي بعد نصف ثانية فقط لراحة المستخدم
            setTimeout(() => {
                if (currentIndex < currentCategory.length - 1) {
                    nextZekr();
                }
            }, 550);
        }
    }
}

// دالة الانتقال للذكر التالي
function nextZekr() {
    if (currentIndex < currentCategory.length - 1) {
        currentIndex++;
        updateZekrDisplay('next');
    }
}

// دالة العودة للذكر السابق
function prevZekr() {
    if (currentIndex > 0) {
        currentIndex--;
        updateZekrDisplay('prev');
    }
}



const translationData = {
    // شاشات رحلة التوبة ومتابعة الطاعات
    "elag-main-title": {
        en: "The Journey of Repentance and Self-Improvement",
        fr: "Le Voyage du Repentir et du Développement Personnel"
    },
    "elag-main-desc": {
        en: "Welcome to your personal journey back to Allah. Select your age group to begin your journey of repentance and righteousness:",
        fr: "Bienvenue dans votre parcours personnel de retour vers Allah. Choisissez votre tranche d'âge pour commencer votre cheminement vers le repentir et la droiture :"
    },
    "elag-age-1": {
        en: "From 10 to 30 Years Old",
        fr: "De 10 à 30 ans"
    },
    "elag-age-2": {
        en: "From 30 to 50 Years Old",
        fr: "De 30 à 50 ans"
    },
    "elag-age-3": {
        en: "From 50 Years Onward",
        fr: "À partir de 50 ans"
    },
    "authTitle": {
        en: "Begin Your Journey Back to Allah",
        fr: "Commencez votre retour vers Allah"
    },
    "elag-auth-desc": {
        en: "Enter your username and password to save your progress and continue your journey at any time.",
        fr: "Saisissez votre nom d'utilisateur et votre mot de passe pour sauvegarder votre progression et poursuivre votre parcours à tout moment."
    },
    "elag-label-user": {
        en: "Username:",
        fr: "Nom d'utilisateur :"
    },
    "elag-label-pass": {
        en: "Password:",
        fr: "Mot de passe :"
    },
    "elag-auth-btn": {
        en: "Begin the Journey of Repentance",
        fr: "Commencer le parcours du repentir"
    },
    "elag-dash-title": {
        en: "Repentance and Daily Worship Tracker",
        fr: "Suivi du repentir et des actes d'adoration quotidiens"
    },
    "elag-mobile-hint": {
        en: "👉 Rotate your phone or swipe the table left and right to view all days",
        fr: "👉 Faites pivoter votre téléphone ou faites glisser le tableau pour voir tous les jours"
    },
    "elag-th-tasks": {
        en: "Steps of Repentance and Worship",
        fr: "Étapes du repentir et de l'adoration"
    },
    "elag-th-sat": {
        en: "Saturday",
        fr: "Samedi"
    },
    "elag-th-sun": {
        en: "Sunday",
        fr: "Dimanche"
    },
    "elag-th-mon": {
        en: "Monday",
        fr: "Lundi"
    },
    "elag-th-tue": {
        en: "Tuesday",
        fr: "Mardi"
    },
    "elag-th-wed": {
        en: "Wednesday",
        fr: "Mercredi"
    },
    "elag-th-thu": {
        en: "Thursday",
        fr: "Jeudi"
    },
    "elag-th-fri": {
        en: "Friday",
        fr: "Vendredi"
    },
    "elag-progress-box": {
        en: "Your repentance journey progress this week: ",
        fr: "Votre progression dans le parcours du repentir cette semaine : "
    },
    "elag-logout-btn": {
        en: "Close Dashboard and Exit",
        fr: "Fermer le tableau de bord et quitter"
    },
    "elag-reset-btn": {
        en: "🔄 Reset My Data",
        fr: "🔄 Réinitialiser mes données"
    },

    // الأذكار والورد اليومي
    "azkar-main-title": {
        en: "THE DAILY WIRD",
        fr: "LE WIRD QUOTIDIEN"
    },
    "azkar-main-desc": {
        en: "Choose your daily Wird to begin remembrance of Allah and draw closer to Him",
        fr: "Choisissez votre wird quotidien pour vous souvenir d'Allah et vous rapprocher de Lui"
    },
    "azkar-btn-morning": {
        en: "Morning Adhkar",
        fr: "Invocations du matin"
    },
    "azkar-btn-evening": {
        en: "Evening Adhkar",
        fr: "Invocations du soir"
    },
    "azkar-btn-duas": {
        en: "Prophetic Supplications",
        fr: "Invocations prophétiques"
    },
    "azkar-btn-back": {
        en: "✕ Back",
        fr: "✕ Retour"
    },
    "azkar-title": {
        en: "Adhkar and Supplications",
        fr: "Invocations et supplications"
    },
    "azkar-target-box": {
        en: "Target: ",
        fr: "Objectif : "
    },
    "azkar-counter-click": {
        en: "Tap to Count",
        fr: "Appuyez pour compter"
    },
    "azkar-btn-prev": {
        en: "Previous",
        fr: "Précédent"
    },
    "azkar-btn-next": {
        en: "Next",
        fr: "Suivant"
    }
};

const langOrder = { ar: "en", en: "fr", fr: "ar" };
const labelTxt = { ar: "English", en: "Français", fr: "العربية" };

function updateLanguage(lang) {
    document.documentElement.dir = "rtl";
    document.documentElement.lang = lang;

    Object.keys(translationData).forEach(id => {
        const element = document.getElementById(id);

        if (!element) return;

        if (!element.hasAttribute("data-ar-content")) {
            element.setAttribute("data-ar-content", element.innerHTML);
        }

        if (lang === "ar") {
            element.innerHTML = element.getAttribute("data-ar-content");
            element.style.direction = "rtl";
            return;
        }

        const translatedText = translationData[id][lang];
        if (!translatedText) return;

        element.style.direction = "ltr";

        // الحفاظ على عداد الإنجاز
        if (id === "elag-progress-box") {
            const percentSpan = document.getElementById("progressPercent");
            const spanHtml = percentSpan
                ? percentSpan.outerHTML
                : '<span id="progressPercent">0%</span>';

            element.innerHTML = translatedText + spanHtml;
        }

        // الحفاظ على العدد المستهدف للأذكار
        else if (id === "azkar-target-box") {
            const targetSpan = document.getElementById("target-number");
            const spanHtml = targetSpan
                ? targetSpan.outerHTML
                : '<span id="target-number">0</span>';

            element.innerHTML = translatedText + spanHtml;
        }

        // الحفاظ على الأيقونات داخل الأزرار
        else if (element.children.length > 0) {
            for (const node of element.childNodes) {
                if (
                    node.nodeType === Node.TEXT_NODE &&
                    node.textContent.trim() !== ""
                ) {
                    node.textContent = translatedText;
                    break;
                }
            }
        }

        else {
            element.textContent = translatedText;
        }
    });

    localStorage.setItem("appCurrentLang", lang);

    const btnText = document.getElementById("customLangText");
    if (btnText) {
        btnText.textContent = labelTxt[lang];
    }
}

function rotateLanguage() {
    const current = localStorage.getItem("appCurrentLang") || "ar";
    updateLanguage(langOrder[current] || "ar");
}

document.addEventListener("DOMContentLoaded", () => {
    updateLanguage(localStorage.getItem("appCurrentLang") || "ar");
});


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

