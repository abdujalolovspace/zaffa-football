
document.addEventListener('DOMContentLoaded', function () {
    const activeMainClasses = ['bg-[#0f7cff]', 'text-white', 'shadow-[0_0_24px_rgba(15,124,255,0.35)]'];
    const inactiveMainClasses = ['text-[#d5dbea]'];

    document.querySelectorAll('.stat-tab').forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.dataset.statTab;

            document.querySelectorAll('.stat-tab').forEach((btn) => {
                btn.classList.remove('active', ...activeMainClasses);
                btn.classList.add(...inactiveMainClasses);
            });

            document.querySelectorAll(`[data-stat-tab="${target}"]`).forEach((btn) => {
                btn.classList.add('active', ...activeMainClasses);
                btn.classList.remove(...inactiveMainClasses);
            });

            document.querySelectorAll('.stat-panel').forEach((panel) => panel.classList.add('hidden'));
            const panel = document.getElementById(`stat-${target}`);
            if (panel) panel.classList.remove('hidden');
        });
    });

    document.querySelectorAll('.inner-stat-tab').forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.dataset.innerTab;
            const wrapper = button.closest('.stat-panel') || document;

            wrapper.querySelectorAll('.inner-stat-tab').forEach((btn) => {
                btn.classList.remove('active', 'bg-[#0f7cff]', 'text-white', 'shadow-[0_0_18px_rgba(15,124,255,0.35)]');
                btn.classList.add('border', 'border-white/10', 'bg-white/5', 'text-[#d5dbea]');
            });

            button.classList.add('active', 'bg-[#0f7cff]', 'text-white', 'shadow-[0_0_18px_rgba(15,124,255,0.35)]');
            button.classList.remove('border', 'border-white/10', 'bg-white/5', 'text-[#d5dbea]');

            wrapper.querySelectorAll('.inner-stat-panel').forEach((panel) => panel.classList.add('hidden'));
            const panel = document.getElementById(`inner-${target}`);
            if (panel) panel.classList.remove('hidden');
        });
    });

    if (typeof Chart === 'undefined') return;

    Chart.defaults.color = '#8ea2bf';
    Chart.defaults.font.family = 'Inter, sans-serif';

    const gridColor = 'rgba(255,255,255,0.08)';
    const blueGradient = (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 340);
        gradient.addColorStop(0, 'rgba(15,124,255,0.45)');
        gradient.addColorStop(1, 'rgba(15,124,255,0.02)');
        return gradient;
    };

    const trendCanvas = document.getElementById('seasonTrendChart');
    if (trendCanvas) {
        new Chart(trendCanvas, {
            type: 'line',
            data: {
                labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul'],
                datasets: [
                    {
                        label: 'Gollar',
                        data: [18, 24, 31, 39, 49, 44, 52],
                        borderColor: '#0f7cff',
                        backgroundColor: blueGradient,
                        fill: true,
                        tension: 0.42,
                        borderWidth: 3,
                        pointRadius: 4,
                        pointBackgroundColor: '#0f7cff'
                    },
                    {
                        label: 'Assistlar',
                        data: [9, 13, 17, 22, 28, 25, 31],
                        borderColor: '#a78bfa',
                        backgroundColor: 'rgba(167,139,250,0.08)',
                        fill: true,
                        tension: 0.42,
                        borderWidth: 3,
                        pointRadius: 4,
                        pointBackgroundColor: '#a78bfa'
                    },
                    {
                        label: 'Seyvlar',
                        data: [14, 18, 21, 26, 38, 33, 41],
                        borderColor: '#22d3ee',
                        backgroundColor: 'rgba(34,211,238,0.08)',
                        fill: true,
                        tension: 0.42,
                        borderWidth: 3,
                        pointRadius: 4,
                        pointBackgroundColor: '#22d3ee'
                    }
                ]
            },
            options: {
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#06111f',
                        borderColor: 'rgba(15,124,255,0.35)',
                        borderWidth: 1,
                        padding: 12
                    }
                },
                scales: {
                    x: { grid: { color: gridColor }, ticks: { color: '#8ea2bf' } },
                    y: { grid: { color: gridColor }, ticks: { color: '#8ea2bf' } }
                }
            }
        });
    }

    const donutCanvas = document.getElementById('statsDonutChart');
    if (donutCanvas) {
        new Chart(donutCanvas, {
            type: 'doughnut',
            data: {
                labels: ['Gollar', 'Assistlar', 'Seyvlar'],
                datasets: [{
                    data: [128, 74, 96],
                    backgroundColor: ['#0f7cff', '#a78bfa', '#22d3ee'],
                    borderColor: '#07111f',
                    borderWidth: 6,
                    hoverOffset: 8
                }]
            },
            options: {
                maintainAspectRatio: false,
                cutout: '68%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#cbd5e1',
                            usePointStyle: true,
                            padding: 16
                        }
                    },
                    tooltip: {
                        backgroundColor: '#06111f',
                        borderColor: 'rgba(15,124,255,0.35)',
                        borderWidth: 1,
                        padding: 12
                    }
                }
            }
        });
    }

    const playersCanvas = document.getElementById('topPlayersChart');
    if (playersCanvas) {
        new Chart(playersCanvas, {
            type: 'bar',
            data: {
                labels: ['Azizbek', 'Javohir', 'Sardor', 'Bekzod', 'Akmal'],
                datasets: [{
                    label: 'Gollar',
                    data: [24, 19, 16, 13, 9],
                    backgroundColor: ['#0f7cff', '#2563eb', '#38bdf8', '#60a5fa', '#93c5fd'],
                    borderRadius: 14,
                    borderSkipped: false
                }]
            },
            options: {
                indexAxis: 'y',
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#06111f',
                        borderColor: 'rgba(15,124,255,0.35)',
                        borderWidth: 1,
                        padding: 12
                    }
                },
                scales: {
                    x: { grid: { color: gridColor }, ticks: { color: '#8ea2bf' } },
                    y: { grid: { display: false }, ticks: { color: '#cbd5e1' } }
                }
            }
        });
    }
});
