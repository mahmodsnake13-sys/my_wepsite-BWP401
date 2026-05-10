// =====================================================
// دليل فعاليات الجامعة الافتراضية - main.js
// =====================================================


// ============================================================
// 1. فلترة الفعاليات (events.html)
// ============================================================
function initFilter() {
    const filterForm = document.getElementById('filter-form');
    if (!filterForm) return;

    const eventCols   = document.querySelectorAll('.event-col');
    const noResultMsg = document.getElementById('no-results-msg');

    // قراءة التصنيف المحفوظ من localStorage (Bonus)
    const savedCat = localStorage.getItem('selectedCategory');
    if (savedCat && savedCat !== 'all') {
        const catSelect = document.getElementById('filter-category');
        if (catSelect) {
            catSelect.value = savedCat;
            applyFilter();
        }
    }

    filterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        applyFilter();
    });

    filterForm.addEventListener('reset', function () {
        setTimeout(function () {
            eventCols.forEach(col => col.style.display = '');
            noResultMsg.style.display = 'none';
            localStorage.removeItem('selectedCategory');
        }, 0);
    });

    function applyFilter() {
        const selCat  = document.getElementById('filter-category').value;
        const selDate = document.getElementById('filter-date').value;
        const selLoc  = document.getElementById('filter-location').value.trim().toLowerCase();

        localStorage.setItem('selectedCategory', selCat);

        let visible = 0;

        eventCols.forEach(function (col) {
            const cat  = col.getAttribute('data-category') || '';
            const date = col.getAttribute('data-date')     || '';
            const loc  = (col.getAttribute('data-location') || '').toLowerCase();

            const matchCat  = (selCat  === 'all' || selCat === '' || cat === selCat);
            const matchDate = (selDate === '' || date === selDate);
            const matchLoc  = (selLoc  === '' || loc.includes(selLoc));

            if (matchCat && matchDate && matchLoc) {
                col.style.display = '';
                visible++;
            } else {
                col.style.display = 'none';
            }
        });

        if (noResultMsg) {
            noResultMsg.style.display = (visible === 0) ? 'block' : 'none';
        }
    }
}


// ============================================================
// 2. تحقق نموذج الاتصال (contact.html)
// ============================================================
function initContactForm() {
    const form = document.getElementById('contact-form-el');
    if (!form) return;

    const alertDiv  = document.getElementById('form-alert');
    const alertText = document.getElementById('alert-text');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name    = document.getElementById('user-name').value.trim();
        const email   = document.getElementById('user-email').value.trim();
        const message = document.getElementById('user-message').value.trim();

        if (name === '' || email === '' || message === '') {
            showFormAlert('يرجى تعبئة جميع الحقول المطلوبة.', 'danger');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormAlert('يرجى إدخال بريد إلكتروني صحيح بالصيغة: example@domain.com', 'danger');
            return;
        }

        showFormAlert('✅ تم إرسال رسالتك بنجاح! سنتواصل معك في أقرب وقت.', 'success');
        form.reset();
    });

    function showFormAlert(text, type) {
        alertDiv.style.display = 'block';
        alertText.textContent  = text;
        alertDiv.style.background = (type === 'success') ? '#d4edda' : '#f8d7da';
        alertDiv.style.color      = (type === 'success') ? '#155724' : '#721c24';
        alertDiv.style.border     = (type === 'success') ? '1px solid #c3e6cb' : '1px solid #f5c6cb';
        alertDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}


// ============================================================
// 3. Dark Mode (Bonus)
// ============================================================
function initDarkMode() {
    const btn      = document.getElementById('dark-mode-btn');
    const htmlRoot = document.getElementById('html-root');
    if (!btn || !htmlRoot) return;

    // تطبيق التفضيل المحفوظ
    if (localStorage.getItem('darkMode') === 'true') {
        htmlRoot.classList.add('dark-mode');
        btn.textContent = '☀️';
    }

    btn.addEventListener('click', function () {
        if (htmlRoot.classList.contains('dark-mode')) {
            htmlRoot.classList.remove('dark-mode');
            btn.textContent = '🌙';
            localStorage.setItem('darkMode', 'false');
        } else {
            htmlRoot.classList.add('dark-mode');
            btn.textContent = '☀️';
            localStorage.setItem('darkMode', 'true');
        }
    });
}


// ============================================================
// 4. Scroll-to-top (Bonus)
// ============================================================
function initScrollTop() {
    const btn = document.getElementById('scroll-top-btn');
    if (!btn) return;

    window.addEventListener('scroll', function () {
        btn.style.display = (window.scrollY > 300) ? 'block' : 'none';
    });

    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


// ============================================================
// 5. أزرار التصنيف السريع (index.html) - Bonus
// ============================================================
function initCategoryButtons() {
    const catBtns = document.querySelectorAll('.cat-btn');
    catBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            localStorage.setItem('selectedCategory', btn.getAttribute('data-cat') || 'all');
        });
    });
}


// ============================================================
// 6. أضف للتقويم وشارك (event.html)
// ============================================================
function addToCalendar(eventName, date) {
    const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='
        + encodeURIComponent(eventName)
        + '&dates=' + date.replace(/-/g, '')
        + '&details=' + encodeURIComponent('فعالية من دليل SVU');
    window.open(url, '_blank');
}

function shareEvent(eventName) {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({ title: eventName, url: url });
    } else {
        navigator.clipboard.writeText(url).then(function () {
            alert('تم نسخ رابط الفعالية!');
        });
    }
}


// ============================================================
// تشغيل كل شي
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    initFilter();
    initContactForm();
    initDarkMode();
    initScrollTop();
    initCategoryButtons();
});
