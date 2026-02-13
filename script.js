const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const rows = document.querySelectorAll('.row');

rows.forEach(row => {
    const postersContainer = row.querySelector('.row-posters');
    const leftBtn = row.querySelector('.row-nav.left');
    const rightBtn = row.querySelector('.row-nav.right');
    
    let scrollAmount = 0;
    const scrollStep = 600;

    rightBtn.addEventListener('click', () => {
        postersContainer.scrollBy({
            left: scrollStep,
            behavior: 'smooth'
        });
    });

    leftBtn.addEventListener('click', () => {
        postersContainer.scrollBy({
            left: -scrollStep,
            behavior: 'smooth'
        });
    });

    postersContainer.addEventListener('scroll', () => {
        scrollAmount = postersContainer.scrollLeft;
        
        if (scrollAmount <= 0) {
            leftBtn.style.display = 'none';
        } else {
            leftBtn.style.display = 'block';
        }

        if (scrollAmount >= postersContainer.scrollWidth - postersContainer.clientWidth - 10) {
            rightBtn.style.display = 'none';
        } else {
            rightBtn.style.display = 'block';
        }
    });

    if (postersContainer.scrollLeft === 0) {
        leftBtn.style.display = 'none';
    }
});

const posters = document.querySelectorAll('.poster');

posters.forEach(poster => {
    poster.addEventListener('mouseenter', () => {
        const video = poster.querySelector('.poster-video');
        if (video) {
            video.play().catch(err => console.log('Video play failed:', err));
        }
    });

    poster.addEventListener('mouseleave', () => {
        const video = poster.querySelector('.poster-video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    });
});

const playButtons = document.querySelectorAll('.control-btn:first-child');

playButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('Playing content...');
    });
});

const addButtons = document.querySelectorAll('.control-btn:nth-child(2)');

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const icon = button.querySelector('i');
        if (icon.classList.contains('fa-plus')) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-check');
            button.style.borderColor = '#fff';
        } else {
            icon.classList.remove('fa-check');
            icon.classList.add('fa-plus');
            button.style.borderColor = 'rgba(255, 255, 255, 0.5)';
        }
    });
});

const likeButtons = document.querySelectorAll('.control-btn:nth-child(3)');

likeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const icon = button.querySelector('i');
        if (icon.classList.contains('fa-thumbs-up')) {
            icon.style.color = '#46d369';
        } else {
            icon.style.color = '#fff';
        }
    });
});

const infoButtons = document.querySelectorAll('.control-btn:nth-child(4)');

infoButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('More info requested...');
    });
});

const searchIcon = document.querySelector('.fa-search');
let searchOpen = false;

searchIcon.addEventListener('click', () => {
    if (!searchOpen) {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Titles, people, genres';
        searchInput.style.cssText = `
            padding: 5px 10px;
            background-color: rgba(0, 0, 0, 0.75);
            border: 1px solid #fff;
            color: #fff;
            outline: none;
            margin-left: 10px;
            font-size: 14px;
        `;
        searchIcon.parentElement.insertBefore(searchInput, searchIcon.nextSibling);
        searchInput.focus();
        searchOpen = true;

        searchInput.addEventListener('blur', () => {
            setTimeout(() => {
                searchInput.remove();
                searchOpen = false;
            }, 200);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    const heroImages = [
        'https://images.unsplash.com/photo-1574267432644-f86e8c6fd5b5?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop'
    ];
    
    let currentImageIndex = 0;
    
    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${heroImages[currentImageIndex]}')`;
    }, 8000);
});

const profileDropdown = document.querySelector('.profile-dropdown');

profileDropdown.addEventListener('click', () => {
    console.log('Profile dropdown clicked');
});

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const target = link.getAttribute('href');
        if (target.startsWith('#')) {
            const targetElement = document.querySelector(target);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

const videoModal = document.getElementById('videoModal');
const previewVideo = document.getElementById('previewVideo');
const videoClose = document.querySelector('.video-close');
const heroPlayBtn = document.querySelector('.hero .btn-play');

if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', () => {
        videoModal.classList.add('active');
        previewVideo.play();
    });
}

if (videoClose) {
    videoClose.addEventListener('click', () => {
        videoModal.classList.remove('active');
        previewVideo.pause();
        previewVideo.currentTime = 0;
    });
}

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        previewVideo.pause();
        previewVideo.currentTime = 0;
    }
});
