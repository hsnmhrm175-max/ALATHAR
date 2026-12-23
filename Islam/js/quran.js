
const classTranslationData = {
    // 1. قسم الهيدر والتعريف العلوي المضاف
    ".main-title": { 
        en: "The Holy Quran <span>with Tajweed</span>", 
        fr: "Le Saint Coran <span>avec Tajweed</span>" 
    },
    ".subtitle": { 
        en: "Hafs from Asem • Uthmani Script • King Fahd Complex Edition", 
        fr: "Hafs d'après Asem • Graphie Outhmane • Édition Complexe Roi Fahd" 
    },

    // 2. كارت فيديو القرآن الكريم (أنيس الروح) المضاف
    ".quran-badge": { en: "✨ Soul Comfort", fr: "✨ Confort de l'Âme" },
    ".quran-video-title": { en: "The Holy Quran.. Your Companion", fr: "Le Saint Coran.. Votre Compagnon" },
    ".quran-intro-title": { en: "The Quran.. Key to Your Happiness 🌿", fr: "Le Coran.. Clé de Votre Bonheur 🌿" },
    ".quran-description": { 
        en: "Watch and ponder how the Holy Quran possesses the wondrous ability to restore broken hearts and create true happiness in human consciousness and daily life. It is not just a book you recite, but the most loyal and beautiful companion that never leaves you; it consoles you in your sorrows, guides you when confused, and holds your hand through the lonely paths of this world to fill your soul with tranquility and peace. This blessed companion will light up the darkness of your grave and intercede for you before your Creator, leading you to the highest gardens of Paradise, in confirmation of the Prophet's ﷺ saying: 'Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions.'", 
        fr: "Le Coran possède la merveilleuse capacité de restaurer les cœurs brisés et de créer un véritable bonheur. Ce n'est pas seulement un livre que vous récitez, mais le compagnon le plus fidèle et le plus beau qui ne vous quitte jamais; il vous console, vous guide et vous remplit de tranquillité et de paix. Ce compagnon béni éclairera les ténèbres de votre tombe et intercédera pour vous devant votre Créateur, vous conduisant aux jardins les plus élevés du Paradis." 
    },

    // 3. قسم الهيرو والتعريف الذكي
    ".hero-section h2": { en: "Read and Elevate", fr: "Lisez et Élevez-vous" },
    ".hero-desc": { 
        en: "In your hands is an advanced electronic copy of the Holy Quran, fully controlled with diacritics and innovative colored Tajweed marks to facilitate daily reading and chanting.", 
        fr: "Entre vos mains se trouve une copie électronique avancée du Saint Coran, entièrement contrôlée avec des diacritiques et des marques de Tajweed colorées innovantes." 
    },

    // 4. كروت المميزات الرقمية الأربعة
    ".features-section h3": { en: "Digital Version Features", fr: "Caractéristiques de la Version Numérique" },
    ".feat-card": [
        {
            h4: { en: "Colored Tajweed", fr: "Tajweed Coloré" },
            p: { en: "Smart color coding for each Tajweed rule gives you complete smoothness during recitation and learning.", fr: "Un codage couleur intelligent pour chaque règle de Tajweed vous offre une fluidité totale." }
        },
        {
            h4: { en: "Authentic Uthmani Script", fr: "Graphie Outhmane Authentique" },
            p: { en: "The approved script of the Prophet's City, highly accurate and comfortable for the eyes during long reading sessions.", fr: "La graphie approuvée de la Ville du Prophète, d'une grande précision." }
        },
        {
            h4: { en: "Stopping and Starting", fr: "Arrêt et Commencement" },
            p: { en: "Precise explanatory signs that help you know the correct stopping positions to avoid mistakes.", fr: "Des signes explicatifs précis qui vous aident à connaître les positions d'arrêt correctes." }
        },
        {
            h4: { en: "Smart Search", fr: "Recherche Intelligente" },
            p: { en: "An instant search engine enables you to reach any Surah, part, or verse within fractions of a second.", fr: "Un moteur de recherche instantané vous permet d'atteindre n'importe quelle Sourate." }
        }
    ],

    // 5. قسم معلومات الرواية والاقتباس
    ".info-section h3": { en: "About the Narration of Hafs from Asem", fr: "À Propos de la Narration de Hafs d'après Asem" },
    ".info-glass > p": { 
        en: "It is considered the most widespread and accepted narration in the Islamic world. Transmitted across generations from Hafs bin Suleiman from his teacher Asem bin Abi Al-Najoud with a continuous chain of transmission. It is characterized by facilitation and clarity of articulation, which is why the King Fahd Complex adopted it as a core standard for printing the Holy Quran.", 
        fr: "Elle est considérée comme la narration la plus répandue et la plus acceptée dans le monde islamique. Transmise de génération en génération, elle se caractérise par sa facilité et sa clarté d'articulation." 
    },
    ".quote-box p": { en: "«The one who is proficient in the Quran will be with the noble, righteous scribes»", fr: "«Celui qui maîtrise le Coran sera avec les scribes nobles et pieux»" },
    ".quote-box span": { en: "Prophetic Hadith", fr: "Hadith Prophétique" },



    // 7. قسم التحميل والفوتر السفلي
    ".download-section h3": { en: "Get Your Copy Now", fr: "Obtenez Votre Copie Maintenant" },
    ".warning": { en: "Digital copies are entirely free from their official sources.", fr: "Les copies numériques sont entièrement gratuites depuis leurs sources officielles." },
    "#readBtn": { en: "Download and Read Online for Free", fr: "Télécharger et Lire en Ligne Gratuitement" },
    ".main-footer p:nth-child(1)": { 
        en: "We ask Allah to make the Quran the spring of our hearts and our intercessor on the Day we meet Him", 
        fr: "Nous demandons à Allah de faire du Coran le printemps de nos cœurs" 
    },
    ".copyright": { 
        en: "All Rights Reserved and Available to the King Fahd Complex for Printing the Holy Quran © 2026", 
        fr: "Tous Droits Réservés au Complexe du Roi Fahd pour l'Impression du Saint Coran © 2026" 
    }
};
const langOrder = { ar: "en", en: "fr", fr: "ar" };
const labelTxt = { ar: "English", en: "Français", fr: "العربية" };

function updateLanguage(lang) {
    // تفعيل القلب الهيكلي الكامل: إجبار المتصفح على قلب محاذاة الصفحة لتبدأ من اليسار (LTR) للغات الأجنبية
    if (lang === 'ar') {
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "ar";
    } else {
        document.documentElement.dir = "ltr";
        document.documentElement.lang = lang;
    }

    // 1. ترجمة العناصر الفردية المباشرة بناءً على الفئات والـ IDs
    Object.keys(classTranslationData).forEach(selector => {
        const data = classTranslationData[selector];
        if (Array.isArray(data)) return; 

        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (element) {
                if (!element.getAttribute('data-ar-content')) {
                    element.setAttribute('data-ar-content', element.innerHTML);
                }
                
                if (lang === 'ar') {
                    element.innerHTML = element.getAttribute('data-ar-content');
                } else if (data[lang]) {
                    if (selector === ".main-title") {
                        // معالجة خاصة لعنوان الهيدر للحفاظ على تصميم الـ span الفريد لـ "بالتجويد"
                        if (lang === 'en') {
                            element.innerHTML = "The Holy Quran " + "<span>with Tajweed</span>";
                        } else {
                            element.innerHTML = "Le Saint Coran " + "<span>avec Tajweed</span>";
                        }
                    } else if (element.children.length > 0) {
                        for (let node of element.childNodes) {
                            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
                                node.textContent = data[lang];
                                break;
                            }
                        }
                    } else {
                        element.textContent = data[lang];
                    }
                }
            }
        });
    });

    // 2. ترجمة كروت المميزات الأربعة تلقائياً حسب ترتيب ظهورها في الـ HTML
    const featCards = document.querySelectorAll(".features-grid .feat-card");
    featCards.forEach((card, index) => {
        const cardData = classTranslationData[".feat-card"][index];
        if (card && cardData) {
            const h4 = card.querySelector("h4");
            const p = card.querySelector("p");
            if (h4 && p) {
                if (!h4.getAttribute('data-ar-content')) h4.setAttribute('data-ar-content', h4.textContent);
                if (!p.getAttribute('data-ar-content')) p.setAttribute('data-ar-content', p.textContent);

                if (lang === 'ar') {
                    h4.textContent = h4.getAttribute('data-ar-content');
                    p.textContent = p.getAttribute('data-ar-content');
                } else {
                    h4.textContent = cardData.h4[lang];
                    p.textContent = cardData.p[lang];
                }
            }
        }
    });

    localStorage.setItem("appCurrentLang", lang);
    const btnText = document.getElementById("customLangText");
    if (btnText) btnText.textContent = labelTxt[lang];
}

function rotateLanguage() {
    let current = localStorage.getItem("appCurrentLang") || "ar";
    updateLanguage(langOrder[current]);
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













