document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const vehicles = window.vehiclesData || [];
    const routes = window.routesData || [];

    document.getElementById('totalVehicles').textContent = vehicles.length || 240;

    const activeCount = vehicles.filter(v => v.status === 'ACTIVE').length || 192;
    document.getElementById('activeVehicles').textContent = activeCount;

    const totalPassengers = routes.reduce((sum, r) => sum + r.averagePassengerCount, 0) || 285400;
    document.getElementById('dailyPassengers').textContent = (totalPassengers / 1000).toFixed(0) + 'K';

    const totalCost = 38500000;
    document.getElementById('monthlyCost').textContent = '₺' + (totalCost / 1000000).toFixed(1) + 'M';

    const electricCount = vehicles.filter(v => v.fuelType === 'ELECTRIC').length || 36;
    document.getElementById('electricVehicles').textContent = electricCount;

    const criticalCount = vehicles.filter(v => v.status === 'MAINTENANCE').length || 3;
    document.getElementById('criticalAlerts').textContent = criticalCount;

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = '#1e293b';
    Chart.defaults.font.family = "'Inter', sans-serif";

    const statusCtx = document.getElementById('fleetStatusChart').getContext('2d');
    new Chart(statusCtx, {
        type: 'doughnut',
        data: {
            labels: ['Aktif', 'Bakımda', 'Emekli'],
            datasets: [{
                data: [192, 24, 24],
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 8 } }
            }
        }
    });

    const costCtx = document.getElementById('costDistributionChart').getContext('2d');
    new Chart(costCtx, {
        type: 'doughnut',
        data: {
            labels: ['Yakıt', 'Personel', 'Bakım', 'Diğer'],
            datasets: [{
                data: [24.5, 8.5, 3.2, 1.8],
                backgroundColor: ['#ef4444', '#3b82f6', '#f59e0b', '#94a3b8'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 8 } }
            }
        }
    });

    const ageCtx = document.getElementById('ageDistributionChart').getContext('2d');
    new Chart(ageCtx, {
        type: 'bar',
        data: {
            labels: ['0-3', '4-7', '8-11', '12-15', '15+'],
            datasets: [{
                label: 'Araç Sayısı',
                data: [45, 80, 110, 60, 20],
                backgroundColor: ['#10b981', '#10b981', '#f59e0b', '#ef4444', '#ef4444'],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { display: false },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    const trendCtx = document.getElementById('performanceTrendChart').getContext('2d');
    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
            datasets: [
                {
                    label: 'Gelir (₺M)',
                    data: [35, 33, 38, 40, 42, 36, 34, 34, 41, 44, 43, 41],
                    borderColor: '#10b981',
                    backgroundColor: '#10b981',
                    tension: 0.4,
                    pointRadius: 3
                },
                {
                    label: 'Maliyet (₺M)',
                    data: [32, 31, 33, 34, 35, 32, 31, 30, 33, 35, 36, 36],
                    borderColor: '#ef4444',
                    backgroundColor: '#ef4444',
                    tension: 0.4,
                    pointRadius: 3
                },
                {
                    label: 'Yolcu (M)',
                    data: [5, 6, 8, 9, 10, 8, 7, 7, 9, 10, 9, 8],
                    borderColor: '#06b6d4',
                    backgroundColor: '#06b6d4',
                    tension: 0.4,
                    pointRadius: 3,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                y: { display: true, grid: { color: '#1e293b' } },
                y1: { display: false, position: 'right', grid: { display: false } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { position: 'bottom', labels: { usePointStyle: true } } }
        }
    });

    const hourlyCtx = document.getElementById('hourlyDemandChart').getContext('2d');

    const gradient = hourlyCtx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 0.5)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');

    new Chart(hourlyCtx, {
        type: 'line',
        data: {
            labels: ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21'],
            datasets: [{
                label: 'Yolcu',
                data: [15, 35, 78, 60, 30, 25, 35, 30, 28, 32, 55, 75, 82, 60, 30, 15],
                borderColor: '#06b6d4',
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { display: true, beginAtZero: true, grid: { color: '#1e293b' } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });

    const topRoutesList = document.getElementById('topRoutesList');
    const topRoutesData = [
        { code: '604', val: 285400, color: '#10b981' },
        { code: '285', val: 245000, color: '#10b981' },
        { code: '35', val: 198000, color: '#10b981' },
        { code: '168', val: 175000, color: '#10b981' },
        { code: '505', val: 154000, color: '#10b981' },
        { code: '892', val: 132000, color: '#10b981' },
        { code: '19', val: 110000, color: '#10b981' },
    ];
    const maxValTop = Math.max(...topRoutesData.map(d => d.val));

    topRoutesList.innerHTML = topRoutesData.map(d => `
        <div class="flex items-center gap-3 text-sm">
            <span class="w-8 font-mono text-slate-400 text-right">${d.code}</span>
            <div class="flex-1 h-6 bg-slate-800 rounded-sm overflow-hidden relative">
                <div class="h-full bg-emerald-500 rounded-sm" style="width: ${(d.val / maxValTop) * 100}%"></div>
            </div>
        </div>
    `).join('');

    const lowRoutesList = document.getElementById('lowRoutesList');
    const lowRoutesData = [
        { code: '978', val: 450, color: '#f59e0b' },
        { code: '845', val: 620, color: '#f59e0b' },
        { code: '712', val: 780, color: '#f59e0b' },
        { code: '553', val: 950, color: '#f59e0b' },
        { code: '429', val: 1100, color: '#f59e0b' },
    ];
    const maxValLow = Math.max(...lowRoutesData.map(d => d.val));

    lowRoutesList.innerHTML = lowRoutesData.map(d => `
        <div class="flex items-center gap-3 text-sm">
            <span class="w-8 font-mono text-slate-400 text-right">${d.code}</span>
            <div class="flex-1 h-6 bg-slate-800 rounded-sm overflow-hidden relative">
                <div class="h-full bg-amber-500 rounded-sm" style="width: ${(d.val / maxValLow) * 100}%"></div>
            </div>
        </div>
    `).join('');

    const regionList = document.getElementById('regionPerformanceList');
    const regionData = [
        { name: 'Konak', val: 95 },
        { name: 'Bornova', val: 92 },
        { name: 'Karşıyaka', val: 88 },
        { name: 'Buca', val: 85 },
        { name: 'Çiğli', val: 82 },
        { name: 'Bayraklı', val: 78 },
    ];

    regionList.innerHTML = regionData.map(d => `
        <div class="flex items-center gap-3 text-sm">
            <span class="w-16 text-slate-400 text-right text-xs">${d.name}</span>
            <div class="flex-1 h-6 bg-slate-800 rounded-sm overflow-hidden relative">
                <div class="h-full bg-blue-500 rounded-sm" style="width: ${d.val}%"></div>
            </div>
        </div>
    `).join('');
});
