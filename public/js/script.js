///Projects scroll
const container = document.getElementById('projects');
const btnLeft = document.querySelector('.nav.left');
const btnRight = document.querySelector('.nav.right');

const step = 500;

if (container && btnLeft && btnRight) {
    btnRight.onclick = () => {
        container.scrollLeft += step;
    };

    btnLeft.onclick = () => {
        container.scrollLeft -= step;
    };
}
///Back to top button
const backToTopButton = document.getElementById("backToTop");

window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
//Change theme
const themeButton = document.getElementById('theme-button');
const themeIcon = themeButton.querySelector('.theme-icon');

function updateIcons(theme) {
    const suffix = theme === 'dark' ? '-d.png' : '-w.png';
    const oldSuffix = theme === 'dark' ? '-w.png' : '-d.png';

    document.querySelectorAll('.footer-icon').forEach(img => {
        if (img.src.includes(oldSuffix)) {
            img.src = img.src.replace(oldSuffix, suffix);
        }
    });
}

themeButton.addEventListener('click', () => {
    let currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    themeIcon.textContent = newTheme === 'light' ? '☀️' : '🌙';
    
    // Запускаем смену иконок
    updateIcons(newTheme);
});

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'light' ? '☀️' : '🌙';
updateIcons(savedTheme);

