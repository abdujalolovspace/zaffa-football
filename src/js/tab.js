

/*
|--------------------------------------------------------------------------
| STATISTICS TABS
|--------------------------------------------------------------------------
*/
document.addEventListener('DOMContentLoaded', function () {
    const activeMainClasses = ['active', 'bg-blue-600', 'text-white', 'shadow-[0_0_24px_rgba(15,124,255,0.45)]'];
    const inactiveMainClasses = ['text-[#d5dbea]'];

    document.querySelectorAll('.stat-tab').forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.dataset.statTab;

            document.querySelectorAll('.stat-tab').forEach((tab) => {
                tab.classList.remove(...activeMainClasses);
                tab.classList.add(...inactiveMainClasses);
            });

            button.classList.add(...activeMainClasses);
            button.classList.remove(...inactiveMainClasses);

            document.querySelectorAll('.stat-panel').forEach((panel) => {
                panel.classList.toggle('hidden', panel.id !== `stat-${target}`);
            });
        });
    });

    const setInnerButtonActive = (button, isActive) => {
        button.classList.toggle('active', isActive);
        button.classList.toggle('bg-blue-600', isActive);
        button.classList.toggle('text-white', isActive);
        button.classList.toggle('shadow-[0_0_18px_rgba(15,124,255,0.35)]', isActive);

        button.classList.toggle('border', !isActive);
        button.classList.toggle('border-white/10', !isActive);
        button.classList.toggle('bg-white/5', !isActive);
        button.classList.toggle('text-[#d5dbea]', !isActive);
    };

    document.querySelectorAll('.inner-stat-tab').forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.dataset.innerTab;
            const group = target.split('-')[0];
            const wrapper = button.closest('.stat-panel');

            wrapper.querySelectorAll('.inner-stat-tab').forEach((tab) => {
                const tabGroup = tab.dataset.innerTab.split('-')[0];
                if (tabGroup === group) setInnerButtonActive(tab, tab === button);
            });

            wrapper.querySelectorAll('.inner-stat-panel').forEach((panel) => {
                panel.classList.toggle('hidden', panel.id !== `inner-${target}`);
            });
        });
    });
});