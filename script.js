document.addEventListener('DOMContentLoaded', () => {

    // انتخاب تمام دکمه‌های ناوبری و بخش‌های منو
    const navLinks = document.querySelectorAll('.menu-nav a');
    const menuCategories = document.querySelectorAll('.menu-category');

    // تابعی برای نمایش یک تب خاص
    function showTab(tabId) {
        // مخفی کردن تمام بخش‌های منو
        menuCategories.forEach(category => {
            category.classList.remove('active-category');
        });

        // حذف کلاس active از تمام لینک‌های ناوبری
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // نمایش بخش مورد نظر
        const targetCategory = document.querySelector(tabId);
        if (targetCategory) {
            targetCategory.classList.add('active-category');
        }

        // فعال کردن لینک ناوبری متناظر
        const targetLink = document.querySelector(`.menu-nav a[href="${tabId}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }
    }

    // اضافه کردن رویداد کلیک به هر لینک ناوبری
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // جلوگیری از رفتار پیش‌فرض لینک (پرش به بالا یا رفرش)
            event.preventDefault();
            
            const targetId = link.getAttribute('href');
            showTab(targetId);
        });
    });

    // به طور پیش‌فرض، تب اول را هنگام بارگذاری صفحه نمایش بده
    if (navLinks.length > 0) {
        const firstTabId = navLinks[0].getAttribute('href');
        showTab(firstTabId);
    }
});
// ... کدهای قبلی شما برای مدیریت تب‌ها ...

// ======== کد جدید برای پنهان کردن نوار آدرس ========
window.addEventListener("load", () => {
    // برای جلوگیری از پرش صفحه، این کار را با کمی تاخیر انجام می‌دهیم
    setTimeout(() => {
        // با اسکرول کردن به اندازه 1 پیکسل، بسیاری از مرورگرها نوار آدرس را پنهان می‌کنند
        window.scrollTo(0, 1);
    }, 100);
});