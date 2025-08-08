const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
const navbar = document.querySelector('.navbar');

if (window.innerWidth > 768) {
    menuIcon.style.display = 'none';
    closeIcon.style.display = 'none';
    navbar.classList.remove('active');
} else {
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
}

menuIcon.addEventListener('click', () => {
    navbar.classList.add('active');
    menuIcon.style.display = 'none';
    closeIcon.style.display = 'block';
});
closeIcon.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
});

navbar.addEventListener('click', (event) => {
    if (event.target.tagName === 'A' && window.innerWidth <= 768) {
        navbar.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'none';
        navbar.classList.remove('active');
    } else {
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
});