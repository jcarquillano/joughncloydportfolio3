// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ─── EDUCATION THEME ANIMATION ───
const eduItems = document.querySelectorAll('.edu-item');
let currentTheme = '';

function applyTheme(themeName) {
    if (currentTheme === themeName) return;
    currentTheme = themeName;
    document.body.className = '';
    if (themeName) {
        document.body.classList.add('theme-' + themeName);
    }
}

eduItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        const theme = this.dataset.theme;
        if (theme) {
            applyTheme(theme);
        }
    });

    item.addEventListener('mouseleave', function() {
        applyTheme('');
    });
});

// ─── DRAG/HOVER PHOTO EFFECT ───
const avatar = document.querySelector('.hero-avatar');
let isDragging = false;
let startX = 0;
let currentX = 0;
let isSwiped = false;

// Mouse events for drag
avatar.addEventListener('mousedown', function(e) {
    isDragging = true;
    startX = e.clientX;
    currentX = e.clientX;
    this.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    currentX = e.clientX;
    const diff = currentX - startX;

    if (Math.abs(diff) > 30 && !isSwiped) {
        isSwiped = true;
        const avatarEl = document.querySelector('.hero-avatar');
        const defaultImg = avatarEl.querySelector('.avatar-default');
        const hoverImg = avatarEl.querySelector('.avatar-hover');

        defaultImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        hoverImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        if (diff > 0) {
            defaultImg.style.opacity = '0';
            defaultImg.style.transform = 'scale(0.9) translateX(-20px)';
            hoverImg.style.opacity = '1';
            hoverImg.style.transform = 'scale(1) translateX(0)';
        } else {
            defaultImg.style.opacity = '1';
            defaultImg.style.transform = 'scale(1) translateX(0)';
            hoverImg.style.opacity = '0';
            hoverImg.style.transform = 'scale(1.1) translateX(20px)';
        }

        setTimeout(() => {
            defaultImg.style.transition = '';
            hoverImg.style.transition = '';
            defaultImg.style.transform = '';
            hoverImg.style.transform = '';
            if (diff > 0) {
                hoverImg.style.opacity = '1';
                defaultImg.style.opacity = '0';
                defaultImg.style.transform = 'scale(0.95)';
                hoverImg.style.transform = 'scale(1)';
            } else {
                defaultImg.style.opacity = '1';
                hoverImg.style.opacity = '0';
                defaultImg.style.transform = 'scale(1)';
                hoverImg.style.transform = 'scale(1.1)';
            }
        }, 400);

        setTimeout(() => {
            isSwiped = false;
        }, 500);
    }
});

document.addEventListener('mouseup', function() {
    if (isDragging) {
        isDragging = false;
        const avatarEl = document.querySelector('.hero-avatar');
        avatarEl.style.cursor = 'pointer';
    }
});

// Touch events for mobile
avatar.addEventListener('touchstart', function(e) {
    const touch = e.touches[0];
    startX = touch.clientX;
    currentX = touch.clientX;
    isSwiped = false;
}, { passive: true });

avatar.addEventListener('touchmove', function(e) {
    const touch = e.touches[0];
    currentX = touch.clientX;
    const diff = currentX - startX;

    if (Math.abs(diff) > 30 && !isSwiped) {
        isSwiped = true;
        const defaultImg = document.querySelector('.avatar-default');
        const hoverImg = document.querySelector('.avatar-hover');

        defaultImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        hoverImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        if (diff > 0) {
            defaultImg.style.opacity = '0';
            defaultImg.style.transform = 'scale(0.9) translateX(-20px)';
            hoverImg.style.opacity = '1';
            hoverImg.style.transform = 'scale(1) translateX(0)';
        } else {
            defaultImg.style.opacity = '1';
            defaultImg.style.transform = 'scale(1) translateX(0)';
            hoverImg.style.opacity = '0';
            hoverImg.style.transform = 'scale(1.1) translateX(20px)';
        }

        setTimeout(() => {
            defaultImg.style.transition = '';
            hoverImg.style.transition = '';
            defaultImg.style.transform = '';
            hoverImg.style.transform = '';
            if (diff > 0) {
                hoverImg.style.opacity = '1';
                defaultImg.style.opacity = '0';
                defaultImg.style.transform = 'scale(0.95)';
                hoverImg.style.transform = 'scale(1)';
            } else {
                defaultImg.style.opacity = '1';
                hoverImg.style.opacity = '0';
                defaultImg.style.transform = 'scale(1)';
                hoverImg.style.transform = 'scale(1.1)';
            }
        }, 400);

        setTimeout(() => {
            isSwiped = false;
        }, 500);
    }
}, { passive: true });

// ─── ZOOM MODAL ───
const modal = document.getElementById('zoomModal');
const modalImg = document.getElementById('zoomImage');
const modalTitle = document.getElementById('zoomTitle');
const closeBtn = document.getElementById('zoomClose');

// Click handler for certificates
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (e.target.closest('a')) return;
        const img = this.querySelector('img');
        const title = this.getAttribute('data-title') || this.querySelector('.cert-title')?.textContent || 'Certificate';
        if (img) {
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Certificate';
            modalTitle.textContent = title;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Click handler for design items (graphics & photography)
document.querySelectorAll('.design-item').forEach(item => {
    item.addEventListener('click', function(e) {
        if (e.target.closest('a')) return;
        const img = this.querySelector('img');
        const title = this.getAttribute('data-title') || 'Project';
        if (img) {
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Project';
            modalTitle.textContent = title;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Click handler for project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (e.target.closest('a') || e.target.closest('.btn')) return;
        const img = this.querySelector('.project-preview img');
        const title = this.querySelector('.project-body h3')?.textContent || 'Project';
        if (img) {
            modalImg.src = img.src;
            modalImg.alt = img.alt || 'Project';
            modalTitle.textContent = title;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    const content = document.getElementById('zoomContent');
    content.style.animation = 'none';
    setTimeout(() => { content.style.animation = ''; }, 10);
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
});