

/*
|--------------------------------------------------------------------------
| SCROLL PROGRESS
|--------------------------------------------------------------------------
*/
const scrollProgress = document.getElementById('scrollProgress');

const updateScrollProgress = () => {
    if (!scrollProgress) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    scrollProgress.style.width = `${progress}%`;
};

window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();