document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const routes = window.routesData || [];
    const fuelByRoute = window.fuelConsumptionByRoute || [];

    const analysis = routes.map(route => {
        const fuelInfo = fuelByRoute.find(f => f.routeCode === route.routeCode) || { avgFuelConsumption: 35, dailyTrips: 50 };
        const dailyKm = fuelInfo.dailyTrips * route.distanceKm;
        const totalYearlyKm = dailyKm * 300;
        const dieselCost = totalYearlyKm * (fuelInfo.avgFuelConsumption / 100) * 45;
        const electricCost = totalYearlyKm * 1.2 * 4;
        const savings = dieselCost - electricCost;
        const investment = 5000000; 
        const paybackMonths = (investment / (savings / 12)).toFixed(1);
        let score = (savings / 100000);
        score = Math.min(100, Math.max(0, score));

        return {
            ...route,
            dailyTrips: fuelInfo.dailyTrips,
            dieselCost,
            electricCost,
            savings,
            paybackMonths,
            score: Math.round(score),
            co2Reduction: (totalYearlyKm * 0.8) / 1000 // ton (mock: 0.8kg/km tasarruf)
        };
    }).sort((a, b) => b.score - a.score);

    const topRoutes = analysis.slice(0, 10);

    const totalSavings = analysis.reduce((acc, curr) => acc + curr.savings, 0);
    const totalCO2 = analysis.reduce((acc, curr) => acc + curr.co2Reduction, 0);
    const avgPayback = analysis.reduce((acc, curr) => acc + parseFloat(curr.paybackMonths), 0) / analysis.length;

    document.getElementById('yearlySavings').textContent = (totalSavings / 1000000).toFixed(1) + 'M ₺';
    document.getElementById('co2Reduction').textContent = Math.round(totalCO2).toLocaleString() + ' ton';
    document.getElementById('priorityRoutes').textContent = analysis.filter(r => r.score > 80).length;
    document.getElementById('paybackPeriod').textContent = avgPayback.toFixed(1) + ' ay';


    const currentEV = 36;
    const targetEV = 72; // %30 of 240
    const percent = Math.round((currentEV / 240) * 100);
    document.getElementById('currentPercent').textContent = percent;
    document.getElementById('targetProgress').style.width = percent + '%';


    new Chart(document.getElementById('savingsChart'), {
        type: 'bar',
        data: {
            labels: topRoutes.map(r => r.routeCode),
            datasets: [{
                label: 'Tasarruf (Milyon TL)',
                data: topRoutes.map(r => (r.savings / 1000000).toFixed(2)),
                backgroundColor: '#10b981',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, grid: { color: '#334155' } }, x: { grid: { display: false } } },
            plugins: { legend: { display: false } }
        }
    });

    new Chart(document.getElementById('priorityChart'), {
        type: 'pie',
        data: {
            labels: ['Yüksek (80+)', 'Orta (50-80)', 'Düşük (<50)'],
            datasets: [{
                data: [
                    analysis.filter(r => r.score >= 80).length,
                    analysis.filter(r => r.score >= 50 && r.score < 80).length,
                    analysis.filter(r => r.score < 50).length
                ],
                backgroundColor: ['#10b981', '#f59e0b', '#64748b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'right', labels: { color: '#cbd5e1' } } }
        }
    });


    const tbody = document.getElementById('recommendationsTableBody');
    tbody.innerHTML = '';

    window.showDetail = (routeCode) => {
        const r = analysis.find(item => item.routeCode === routeCode);
        if (!r) return;

        document.getElementById('routeDetailCard').classList.remove('hidden');
        document.getElementById('detailRouteCode').textContent = r.routeCode;
        document.getElementById('detailRouteName').textContent = `${r.origin} - ${r.destination}`;
        document.getElementById('detailDistance').textContent = r.distanceKm + ' km';
        document.getElementById('detailTrips').textContent = r.dailyTrips;
        document.getElementById('detailScore').textContent = r.score;
        document.getElementById('detailPayback').textContent = r.paybackMonths;

        document.getElementById('detailDieselCost').textContent = '₺' + (r.dieselCost / 12).toLocaleString(undefined, { maximumFractionDigits: 0 });
        document.getElementById('detailElectricCost').textContent = '₺' + (r.electricCost / 12).toLocaleString(undefined, { maximumFractionDigits: 0 });

        let recom = "Dönüşüm için uygun değil.";
        if (r.score > 80) recom = "Kesinlikle önerilir, acil dönüşüm planına alınmalı.";
        else if (r.score > 50) recom = "Orta vadede planlanabilir.";
        document.getElementById('detailRecommendation').textContent = recom;
    };

    analysis.forEach(r => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-800 hover:bg-slate-500/10 cursor-pointer transition';
        tr.onclick = () => window.showDetail(r.routeCode);

        let priorityClass = 'text-slate-400';
        let priorityText = 'Düşük';
        if (r.score >= 80) { priorityClass = 'text-slate-400'; priorityText = 'Yüksek'; }
        else if (r.score >= 50) { priorityClass = 'text-amber-400'; priorityText = 'Orta'; }

        tr.innerHTML = `
            <td class="p-4"><span class="font-bold text-white bg-slate-800 px-2 py-1 rounded border border-slate-700">${r.routeCode}</span></td>
            <td class="p-4 text-slate-400">${r.origin} - ${r.destination}</td>
            <td class="p-4 text-center text-slate-300">${r.distanceKm} km</td>
            <td class="p-4 text-right font-medium text-slate-400">+₺${(r.savings / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
            <td class="p-4 text-center font-bold ${priorityClass}">${priorityText}</td>
            <td class="p-4 text-right text-slate-500"><i data-lucide="chevron-right" class="w-4 h-4"></i></td>
        `;
        tbody.appendChild(tr);
    });

    const stations = [
        { name: 'Halkapınar Ana İstasyon', power: '2000 kW', slots: 10, type: 'DC Hızlı', cost: '12M ₺' },
        { name: 'F.Altay Aktarma', power: '1000 kW', slots: 6, type: 'DC Hızlı', cost: '8M ₺' },
        { name: 'Bornova Garaj', power: '500 kW', slots: 10, type: 'AC Standart', cost: '3M ₺' }
    ];

    document.getElementById('totalStationCost').textContent = '23M ₺';
    const stList = document.getElementById('chargingStationsList');
    stList.innerHTML = '';
    stations.forEach(st => {
        stList.innerHTML += `
            <div class="flex items-center justify-between p-3 bg-slate-800/80 rounded border border-slate-700">
                <div>
                    <p class="text-sm font-bold text-white">${st.name}</p>
                    <p class="text-xs text-slate-500">${st.type} • ${st.power}</p>
                </div>
                <div class="text-right">
                     <span class="text-xs bg-slate-700 px-2 py-0.5 rounded text-white">${st.slots} slot</span>
                     <p class="text-xs text-cyan-400 mt-1">${st.cost}</p>
                </div>
            </div>
        `;
    });

    lucide.createIcons();
});
