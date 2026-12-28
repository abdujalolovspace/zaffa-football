
/*
|--------------------------------------------------------------------------
| MOBILE MENU
|--------------------------------------------------------------------------
*/
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const burgerLines = menuBtn ? menuBtn.querySelectorAll('.burger-line') : [];

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        const isClosed = mobileMenu.classList.contains('hidden');

        if (isClosed) {
            mobileMenu.classList.remove('hidden');

            requestAnimationFrame(() => {
                mobileMenu.classList.remove('translate-y-[-10px]', 'opacity-0');
                mobileMenu.classList.add('translate-y-0', 'opacity-100');

                burgerLines[0]?.classList.remove('-translate-y-1.5');
                burgerLines[0]?.classList.add('rotate-45');

                burgerLines[1]?.classList.add('opacity-0');

                burgerLines[2]?.classList.remove('translate-y-1.5');
                burgerLines[2]?.classList.add('-rotate-45');
            });
        } else {
            mobileMenu.classList.remove('translate-y-0', 'opacity-100');
            mobileMenu.classList.add('translate-y-[-10px]', 'opacity-0');

            burgerLines[0]?.classList.add('-translate-y-1.5');
            burgerLines[0]?.classList.remove('rotate-45');

            burgerLines[1]?.classList.remove('opacity-0');

            burgerLines[2]?.classList.add('translate-y-1.5');
            burgerLines[2]?.classList.remove('-rotate-45');

            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300);
        }
    });
}

/*
|--------------------------------------------------------------------------
| LIGHT REVEAL ANIMATION
|--------------------------------------------------------------------------
*/
const revealItems = [
    ...document.querySelectorAll('main > section'),
    ...document.querySelectorAll('[data-reveal], article, aside > div')
].filter((item) => !item.closest('#matchDetailsModal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-7');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach((item, index) => {
    item.classList.add(
        'opacity-0',
        'translate-y-7',
        'transition-all',
        'duration-500',
        'ease-out'
    );

    item.style.transitionDelay = `${Math.min(index % 4, 3) * 35}ms`;
    revealObserver.observe(item);
});