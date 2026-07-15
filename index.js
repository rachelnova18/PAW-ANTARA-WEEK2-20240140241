// Script sederhana untuk menambahkan efek transisi pada navbar saat di-scroll
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(15, 15, 17, 0.95)';
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
            nav.style.padding = '15px 50px';
        } else {
            nav.style.backgroundColor = 'transparent';
            nav.style.boxShadow = 'none';
            nav.style.padding = '20px 50px';
        }
    });
});