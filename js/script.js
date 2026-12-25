document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile Menu
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-xmark');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.add('fa-bars');
            menuIcon.classList.remove('fa-xmark');
        });
    });

    // Modal
    const bookingModal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const closeModalBtn = document.getElementById('closeModal');
    const bService = document.getElementById('bService');
    const bDate = document.getElementById('bDate');

    const today = new Date().toISOString().split('T')[0];
    bDate.setAttribute('min', today);
    bDate.value = today;

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.package) {
                const optionExists = Array.from(bService.options).some(opt => opt.value === btn.dataset.package);
                if (optionExists) bService.value = btn.dataset.package;
            }
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeModalBtn.addEventListener('click', closeModal);
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeModal();
    });

    // WhatsApp Quote Submit
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('bName').value.trim();
        const phone = document.getElementById('bPhone').value.trim();
        const service = bService.value;
        const size = document.getElementById('bSize').value.trim() || 'Belirtilmedi';
        const date = bDate.value;
        const district = document.getElementById('bDistrict').value.trim();
        const note = document.getElementById('bNote').value.trim() || 'Yok';

        // Kendi WhatsApp numaranızı buraya yazın (90 ile başlayarak)
        const whatsappNumber = '905551234567';

        const message = `✨ *TEMİZLİK TEKLİF TALEBİ*%0A%0A` +
            `👤 *Ad Soyad:* ${name}%0A` +
            `📞 *Telefon:* ${phone}%0A` +
            `🧹 *Hizmet/Paket:* ${service}%0A` +
            `📐 *Alan:* ${size}%0A` +
            `📅 *Tarih:* ${date}%0A` +
            `📍 *Semt/İlçe:* ${district}%0A` +
            `📝 *Not:* ${note}`;

        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        closeModal();
        showToast('Teklif talebiniz WhatsApp için hazırlandı!');
        bookingForm.reset();
        bDate.value = today;
    });

    // Toast
    const toast = document.getElementById('toast');
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }
});
