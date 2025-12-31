// حالة الوصول للصفحات
let canAccessPage2 = false;
let canAccessPage3 = false;

// إنشاء تأثير الثلج واللمعان
function createSeasonalEffects() {
    const seasonalBg = document.getElementById('seasonal-bg');
    const snowCount = 80;
    const glitterCount = 40;

    // إنشاء الثلج
    for (let i = 0; i < snowCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        snowflake.style.left = `${Math.random() * 100}vw`;
        snowflake.style.width = `${Math.random() * 8 + 4}px`;
        snowflake.style.height = snowflake.style.width;
        snowflake.style.animationDuration = `${Math.random() * 12 + 10}s`;
        snowflake.style.animationDelay = `${Math.random() * 10}s`;
        snowflake.style.opacity = Math.random() * 0.7 + 0.2;

        seasonalBg.appendChild(snowflake);
    }

    // إنشاء اللمعان
    for (let i = 0; i < glitterCount; i++) {
        const glitter = document.createElement('div');
        glitter.classList.add('glitter');

        glitter.style.left = `${Math.random() * 100}vw`;
        glitter.style.width = `${Math.random() * 5 + 2}px`;
        glitter.style.height = glitter.style.width;
        glitter.style.animationDuration = `${Math.random() * 15 + 10}s`;
        glitter.style.animationDelay = `${Math.random() * 10}s`;
        glitter.style.opacity = Math.random() * 0.6 + 0.2;

        seasonalBg.appendChild(glitter);
    }
}

// التحكم في الصفحات
const pages = document.querySelectorAll('.page');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');
const loginBtn = document.getElementById('loginBtn');
const goToMediaBtn = document.getElementById('goToMediaBtn');
const errorMessage = document.getElementById('errorMessage');
const progressDots = document.querySelectorAll('.progress-dot');

let currentPageIndex = 0;
totalPagesSpan.textContent = pages.length;

// دالة لتطبيع النص (إزالة المسافات والتحويل لحروف صغيرة)
function normalizeText(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ') // استبدال المسافات المتعددة بمسافة واحدة
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '') // إزالة علامات الترقيم
        .normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // إزالة التشكيل
}

// تحديث مؤشرات التقدم
function updateProgressDots() {
    progressDots.forEach((dot, index) => {
        if (index === currentPageIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// عرض صفحة معينة مع التحكم في الوصول
function showPage(pageIndex) {
    // التحقق من إذن الوصول
    if (pageIndex === 1 && !canAccessPage2) {
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    if (pageIndex === 2 && !canAccessPage3) {
        return;
    }

    // إخفاء جميع الصفحات
    pages.forEach(page => page.classList.remove('active'));

    // إظهار الصفحة المطلوبة
    setTimeout(() => {
        pages[pageIndex].classList.add('active');

        // تحديث المؤشر
        currentPageIndex = pageIndex;
        currentPageSpan.textContent = currentPageIndex + 1;

        // تحديث حالة الأزرار ومؤشرات التقدم
        updateNavButtons();
        updateProgressDots();

        // إعادة تعيين التمرير لأعلى الصفحة
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
}

// تحديث حالة أزرار التنقل
function updateNavButtons() {
    prevBtn.disabled = currentPageIndex === 0;
    nextBtn.disabled = currentPageIndex === pages.length - 1 ||
        (currentPageIndex === 1 && !canAccessPage3);
}

// زر التالي
nextBtn.addEventListener('click', () => {
    if (currentPageIndex === 1 && !canAccessPage3) {
        return;
    }

    if (currentPageIndex < pages.length - 1) {
        showPage(currentPageIndex + 1);
    }
});

// زر السابق
prevBtn.addEventListener('click', () => {
    if (currentPageIndex > 0) {
        showPage(currentPageIndex - 1);
    }
});

// زر تسجيل الدخول
loginBtn.addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // تطبيع النصوص للتحقق
    const normalizedUsername = normalizeText(username);
    const normalizedPassword = normalizeText(password);

    // الإجابات الصحيحة (بمرونة)
    const correctUsername = normalizeText("انا نن عين محمد");
    const correctPassword = normalizeText("بحبك موت");

    // التحقق من الإجابات
    const isUsernameCorrect = normalizedUsername === correctUsername;
    const isPasswordCorrect = normalizedPassword === correctPassword;

    if (isUsernameCorrect && isPasswordCorrect) {
        // إخفاء رسالة الخطأ
        errorMessage.style.display = 'none';

        // تمكين الوصول للصفحة الثانية
        canAccessPage2 = true;

        // تأثير نجاح
        loginBtn.innerHTML = '<i class="fas fa-check"></i> تم الدخول بنجاح!';
        loginBtn.style.background = 'linear-gradient(135deg, #2E7D32, #1B5E20)';

        // الانتقال إلى صفحة الرسالة بعد تأخير قصير
        setTimeout(() => {
            showPage(1);

            // إعادة تعيين الزر بعد الانتقال
            setTimeout(() => {
                loginBtn.innerHTML = '<i class="fas fa-gift"></i> افتحي هديتك';
                loginBtn.style.background = 'linear-gradient(135deg, var(--primary-red), var(--purple))';
            }, 1000);
        }, 800);
    } else {
        // عرض رسالة الخطأ
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ behavior: 'smooth' });

        // تأثير اهتزاز
        const loginBox = document.querySelector('.login-box');
        loginBox.style.animation = 'none';
        setTimeout(() => {
            loginBox.style.animation = 'shake 0.5s ease';
        }, 10);

        // إخفاء الرسالة بعد 3 ثواني
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
});

// زر الانتقال من صفحة الرسالة إلى صفحة الوسائط
goToMediaBtn.addEventListener('click', () => {
    // تمكين الوصول للصفحة الثالثة
    canAccessPage3 = true;

    // تأثير انتقال
    goToMediaBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';

    setTimeout(() => {
        // الانتقال للصفحة الثالثة
        showPage(2);

        // استعادة الزر بعد الانتقال
        setTimeout(() => {
            goToMediaBtn.innerHTML = '<i class="fas fa-music"></i> استمعي لأغنيتنا وشاهدي ذكرياتنا';
        }, 500);
    }, 800);
});

// السماح بالدخول باستخدام زر Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && currentPageIndex === 0) {
        loginBtn.click();
    }
});

// الانتقال السريع بين الصفحات عبر مؤشرات التقدم
progressDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const pageIndex = parseInt(dot.getAttribute('data-page'));

        // التحقق من الوصول للصفحات المحمية
        if (pageIndex === 1 && !canAccessPage2) {
            errorMessage.style.display = 'block';
            errorMessage.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        if (pageIndex === 2 && !canAccessPage3) return;

        showPage(pageIndex);
    });
});

// تهيئة الموقع عند التحميل
window.addEventListener('DOMContentLoaded', () => {
    createSeasonalEffects();
    showPage(0);
    updateNavButtons();
    updateProgressDots();
});
