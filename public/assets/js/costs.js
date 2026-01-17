document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const routes = window.routesData || [];
    const fuelByRoute = window.fuelConsumptionByRoute || [];

    const analysis = routes.map(route => {
        const fuelInfo = fuelByRoute.find(f => f.routeCode === route.routeCode) || { avgFuelConsumption: 35, dailyTrips: 50 };

            const dailyRevenue = route.averagePassengerCount * 15;

            // Fuel: Distance * Trips * (Consumption/100) * FuelPrice(45)
        const dailyFuelCost = route.distanceKm * fuelInfo.dailyTrips * (fuelInfo.avgFuelConsumption / 100) * 45;

        // Maintenance & Personnel (Mock: 40% of fuel cost)
        const otherCost = dailyFuelCost * 0.4;

        const totalDailyCost = dailyFuelCost + otherCost;
        const dailyProfit = dailyRevenue - totalDailyCost;
        const profitMargin = ((dailyProfit / dailyRevenue) * 100).toFixed(1);

        let status = 'KARLI';
        if (dailyProfit < 0) status = 'ZARAR';
        else if (profitMargin < 10) status = 'KRİTİK';

        return {
            ...route,
            dailyRevenue,
            totalDailyCost,
            dailyFuelCost,
            dailyProfit,
            profitMargin,
            status
        };
    }).sort((a, b) => b.dailyProfit - a.dailyProfit);

    // Monthly (x30)
    const totalMonthlyRevenue = analysis.reduce((acc, curr) => acc + curr.dailyRevenue, 0) * 30;
    const totalMonthlyFuel = analysis.reduce((acc, curr) => acc + curr.dailyFuelCost, 0) * 30;
    const totalMonthlyProfit = analysis.reduce((acc, curr) => acc + curr.dailyProfit, 0) * 30;

    const totalMaintenanceYTD = 450000 + (Math.random() * 50000);

    const cards = document.querySelectorAll('.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-4 .rounded-xl .text-2xl');
    if (cards.length >= 4) {
        cards[0].textContent = '₺' + (totalMonthlyRevenue / 1000000).toFixed(1) + 'M'; 
        cards[1].textContent = '₺' + (totalMonthlyFuel / 1000).toFixed(0) + 'K'; 
        cards[2].textContent = '₺' + (totalMaintenanceYTD / 1000).toFixed(0) + 'K'; 
        cards[3].textContent = '₺' + (totalMonthlyProfit / 1000000).toFixed(1) + 'M'; 
        cards[2].textContent = '₺' + (totalMaintenanceYTD / 1000).toFixed(0) + 'K'; // Maintenance
        cards[3].textContent = '₺' + (totalMonthlyProfit / 1000000).toFixed(1) + 'M'; // Profit
    }


    const ctxTrend = document.getElementById('costTrendChart');
    if (ctxTrend) {
        new Chart(ctxTrend, {
            type: 'line',
            data: {
                labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
                datasets: [{
                    label: 'Toplam Maliyet',
                    data: [1200, 1150, 1300, 1250, 1400, 1350], // Mock
                    borderColor: '#06b6d4',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { grid: { color: '#334155' } }, x: { grid: { display: false } } },
                plugins: { legend: { display: false } }
            }
        });
    }

    const ctxRev = document.getElementById('revenueChart');
    if (ctxRev) {
        new Chart(ctxRev, {
            type: 'bar',
            data: {
                labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
                datasets: [
                    { label: 'Gelir', data: [1500, 1600, 1550, 1700, 1800, 1750], backgroundColor: '#10b981' },
                    { label: 'Maliyet', data: [1200, 1150, 1300, 1250, 1400, 1350], backgroundColor: '#ef4444' }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { grid: { color: '#334155' } }, x: { grid: { display: false } } },
                plugins: { legend: { labels: { color: '#cbd5e1' } } }
            }
        });
    }


    const tbody = document.getElementById('profitTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        analysis.forEach(r => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-800 hover:bg-slate-800/30 transition';

            let statusBadge = '';
            let profitClass = 'text-white';

            if (r.status === 'KARLI') {
                statusBadge = '<span class="bg-slate-500/10 text-slate-400 border border-emerald-500/20 px-2 py-1 rounded text-xs font-bold">KARLI</span>';
                profitClass = 'text-slate-400';
            } else if (r.status === 'ZARAR') {
                statusBadge = '<span class="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-1 rounded text-xs font-bold">ZARAR</span>';
                profitClass = 'text-red-400';
            } else {
                statusBadge = '<span class="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-1 rounded text-xs font-bold">KRİTİK</span>';
                profitClass = 'text-amber-400';
            }

            tr.innerHTML = `
                <td class="p-4"><span class="font-bold text-white bg-slate-800 px-2 py-1 rounded border border-slate-700">${r.routeCode}</span></td>
                <td class="p-4 text-slate-400">${r.origin} - ${r.destination}</td>
                <td class="p-4 text-right text-slate-300">₺${r.dailyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                <td class="p-4 text-right text-slate-300">₺${r.dailyFuelCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                <td class="p-4 text-right font-medium ${profitClass}">₺${r.dailyProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                <td class="p-4 text-right text-slate-300">%${r.profitMargin}</td>
                <td class="p-4">${statusBadge}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    lucide.createIcons();
});
