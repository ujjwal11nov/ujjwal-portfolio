document.addEventListener('DOMContentLoaded', () => {
    // Advanced Scroll Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Observers only once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.fade-in-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    // Dynamic mouse glow effect for project cards
    const cards = document.querySelectorAll('.project-card, .skill-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Smooth scrolling for navigation links (skip bare "#")
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Toast notification helper
    const toast = document.getElementById('toastNotification');
    let toastTimer = null;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    // Contact Modal logic
    const contactEmail = 'ujjwalsejwal2119@gmail.com';
    const contactModal = document.getElementById('contactModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyMessageBtn = document.getElementById('copyMessageBtn');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    function openContactModal(e) {
        if (e) e.preventDefault();
        if (!contactModal) return;
        contactModal.classList.add('open');
        contactModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeContactModal() {
        if (!contactModal) return;
        contactModal.classList.remove('open');
        contactModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.open-contact-modal').forEach(trigger => {
        trigger.addEventListener('click', openContactModal);
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeContactModal);
    }

    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) closeContactModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal?.classList.contains('open')) {
            closeContactModal();
        }
    });

    async function copyToClipboard(text) {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            try {
                await copyToClipboard(contactEmail);
                const label = copyEmailBtn.querySelector('span');
                if (label) label.textContent = 'Copied!';
                showToast(`Copied ${contactEmail} to clipboard`);
                setTimeout(() => {
                    if (label) label.textContent = 'Copy Email';
                }, 2000);
            } catch {
                showToast(`Email: ${contactEmail}`);
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('senderName').value.trim();
            const subject = document.getElementById('senderSubject').value.trim();
            const message = document.getElementById('senderMessage').value.trim();

            const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Ujjwal,\n\n${message}\n\nBest,\n${name}`)}`;
            window.location.href = mailtoUrl;
            if (formStatus) {
                formStatus.textContent = `Opening your email app for ${contactEmail}...`;
            }
        });
    }

    if (copyMessageBtn) {
        copyMessageBtn.addEventListener('click', async () => {
            const name = document.getElementById('senderName')?.value.trim() || 'Visitor';
            const subject = document.getElementById('senderSubject')?.value.trim() || 'Portfolio Inquiry';
            const message = document.getElementById('senderMessage')?.value.trim() || '';
            const fullText = `To: ${contactEmail}\nSubject: ${subject}\n\nHi Ujjwal,\n\n${message}\n\nBest,\n${name}`;
            try {
                await copyToClipboard(fullText);
                if (formStatus) formStatus.textContent = 'Message & email copied to clipboard!';
                showToast('Copied email & message to clipboard');
            } catch {
                showToast(`Send manually to ${contactEmail}`);
            }
        });
    }

    // LinkedIn buttons: inform visitor until profile URL is added
    document.querySelectorAll('.linkedin-pending').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('LinkedIn profile link coming soon — email ujjwalsejwal2119@gmail.com or open GitHub!');
        });
    });
});
