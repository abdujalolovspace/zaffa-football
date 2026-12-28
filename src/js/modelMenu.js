

/*
|--------------------------------------------------------------------------
| MATCH DETAILS MODAL 
|--------------------------------------------------------------------------
*/
const matchModal = document.getElementById('matchDetailsModal');
const openMatchModalButtons = document.querySelectorAll('.open-match-modal');
const closeMatchModalButtons = document.querySelectorAll('[data-modal-close]');

function openMatchModal() {
    if (!matchModal) return;

    const modalContent = matchModal.querySelector('.modal-content');
    const modalBackdrop = matchModal.querySelector('.modal-backdrop');

    matchModal.classList.remove('invisible', 'opacity-0', 'pointer-events-none');
    matchModal.classList.add('opacity-100');
    matchModal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('overflow-hidden');

    requestAnimationFrame(() => {
        modalBackdrop?.classList.remove('bg-[#020817]/0');
        modalBackdrop?.classList.add('bg-[#020817]/90');

        modalContent?.classList.remove('opacity-0', 'translate-y-5', 'scale-[0.97]');
        modalContent?.classList.add('opacity-100', 'translate-y-0', 'scale-100');
    });
}

function closeMatchModal() {
    if (!matchModal) return;

    const modalContent = matchModal.querySelector('.modal-content');
    const modalBackdrop = matchModal.querySelector('.modal-backdrop');

    modalBackdrop?.classList.remove('bg-[#020817]/90');
    modalBackdrop?.classList.add('bg-[#020817]/0');

    modalContent?.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
    modalContent?.classList.add('opacity-0', 'translate-y-5', 'scale-[0.97]');

    matchModal.classList.remove('opacity-100');
    matchModal.classList.add('opacity-0');

    setTimeout(() => {
        matchModal.classList.add('invisible', 'pointer-events-none');
        matchModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }, 300);
}

openMatchModalButtons.forEach((button) => {
    button.addEventListener('click', openMatchModal);
});

closeMatchModalButtons.forEach((button) => {
    button.addEventListener('click', closeMatchModal);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && matchModal?.getAttribute('aria-hidden') === 'false') {
        closeMatchModal();
    }
});