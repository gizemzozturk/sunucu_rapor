document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    // === DATE ===
    const now = new Date();
    document.getElementById('currentDate').textContent = now.toLocaleDateString('tr-TR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // === DATA ===
    const vehicles = window.vehiclesData || [];
    const routes = window.routesData || [];
    const fuelData = window.fuelConsumptionByRoute || [];
    const hubs = window.transferHubsData || [];
    const recommendations = window.generateRecommendations ? window.generateRecommendations() : [];

    // === CALCULATE METRICS ===
    const activeV = vehicles.filter(v => v.status === "ACTIVE").length;
    const maintV = vehicles.filter(v => v.status === "MAINTENANCE").length;
    const retiredV = vehicles.filter(v => v.status === "RETIRED").length;
    const totalV = vehicles.length;

    const totalPassengers = routes.reduce((sum, r) => sum + r.averagePassengerCount, 0);
    const criticalAlerts = recommendations.filter(r => r.priority === "KRİTİK").length;
    const monthlyCost = 12500000; // Mock
    const currentEV = 36;
    const avgFleetAge = 8.2;

    // === TOP KPIs ===
    const kpis = [
        { icon: 'bus', label: 'Filo', value: totalV, color: 'blue' },
        { icon: 'activity', label: 'Aktif', value: activeV, color: 'emerald' },
        { icon: 'users', label: 'Yolcu', value: (totalPassengers / 1000).toFixed(0) + 'K', color: 'purple' },
        { icon: 'map', label: 'Hatlar', value: routes.length, color: 'cyan' },
        { icon: 'coins', label: 'Maliyet', value: (monthlyCost / 1000000).toFixed(1) + 'M', color: 'amber' },
        { icon: 'alert-triangle', label: 'Uyarı', value: criticalAlerts, color: 'red' },
        { icon: 'zap', label: 'EV', value: currentEV, color: 'indigo' },
        { icon: 'percent', label: 'Verim', value: '87%', color: 'indigo' }
    ];

    const colorClasses = {
        blue: 'from-blue-500 to-cyan-400',
        emerald: 'frombg-slate-500/10 to-green-400',
        purple: 'from-purple-500 to-pink-400',
        cyan: 'from-cyan-500 to-blue-400',
        amber: 'from-amber-500 to-orange-400',
        red: 'from-red-500 to-rose-400',
        green: 'frombg-slate-500/10 to-emerald-400',
        indigo: 'from-indigo-500 to-purple-400'
    };

    const topKPIsContainer = document.getElementById('topKPIs');
    kpis.forEach(kpi => {
        const card = document.createElement('div');
        card.className = 'metric-card bg-slate-900 border border-slate-800 rounded-lg p-3';
        card.innerHTML = `
            <div class="flex items-center justify-between mb-2">
                <i data-lucide="${kpi.icon}" class="w-4 h-4 text-${kpi.color}-400"></i>
            </div>
            <p class="text-xs text-slate-500 mb-1">${kpi.label}</p>
            <div class="flex items-baseline gap-1">
                <p class="text-xl font-bold text-white">${kpi.value}</p>
            </div>
        `;
        topKPIsContainer.appendChild(card);
    });

    // === SUMMARY TABLES ===
    // FILO ÖZET
    document.getElementById('sumFleetActive').textContent = activeV;
    document.getElementById('sumFleetMaint').textContent = maintV;
    document.getElementById('sumFleetRetired').textContent = retiredV;
    document.getElementById('sumFleetTotal').textContent = totalV;
    document.getElementById('sumFleetAge').textContent = avgFleetAge + ' yıl';

    // SEFER ÖZET (Mock data)
    const dailyTrips = 1450;
    const weekdayAvg = 1820;
    const weekendAvg = 980;
    const tripIncrease = Math.floor(routes.length * 0.25); // 25% needs more trips
    const tripDecrease = Math.floor(routes.length * 0.15); // 15% can reduce

    document.getElementById('sumTripDaily').textContent = dailyTrips;
    document.getElementById('sumTripWeekday').textContent = weekdayAvg;
    document.getElementById('sumTripWeekend').textContent = weekendAvg;
    document.getElementById('sumTripIncrease').textContent = tripIncrease + ' hat';
    document.getElementById('sumTripDecrease').textContent = tripDecrease + ' hat';

    // HAT ÖZET
    const avgFuelAll = fuelData.length > 0
        ? (fuelData.reduce((sum, r) => sum + r.avgFuelConsumption, 0) / fuelData.length).toFixed(1)
        : 0;
    const efficientRoutes = Math.floor(routes.length * 0.6); // 60% efficient
    const needsOptimization = Math.floor(routes.length * 0.3); // 30% needs work

    document.getElementById('sumRouteTotal').textContent = routes.length;
    document.getElementById('sumRoutePassengers').textContent = (totalPassengers / 1000).toFixed(0) + 'K';
    document.getElementById('sumRouteFuel').textContent = avgFuelAll + ' L/100km';
    document.getElementById('sumRouteEfficient').textContent = efficientRoutes + ' hat';
    document.getElementById('sumRouteOptimize').textContent = needsOptimization + ' hat';

    // === FILO CHART ===
    document.getElementById('fleetTotal').textContent = totalV;
    document.getElementById('fleetActive').textContent = activeV;
    document.getElementById('fleetMaint').textContent = maintV;
    document.getElementById('fleetRetired').textContent = retiredV;

    new Chart(document.getElementById('fleetChart'), {
        type: 'doughnut',
        data: {
            labels: ['Aktif', 'Bakım', 'Emekli'],
            datasets: [{
                data: [activeV, maintV, retiredV],
                backgroundColor: ['#10b981', '#f59e0b', '#64748b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: { legend: { display: false } }
        }
    });

    // === TOP ROUTES CHART ===
    const topRoutes = routes.sort((a, b) => b.averagePassengerCount - a.averagePassengerCount).slice(0, 5);
    new Chart(document.getElementById('topRoutesChart'), {
        type: 'bar',
        data: {
            labels: topRoutes.map(r => r.routeCode),
            datasets: [{
                label: 'Yolcu',
                data: topRoutes.map(r => r.averagePassengerCount),
                backgroundColor: '#a855f7',
                borderRadius: 6
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                y: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    // === COST CHART ===
    new Chart(document.getElementById('costChart'), {
        type: 'line',
        data: {
            labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
            datasets: [{
                label: 'Maliyet (M ₺)',
                data: [11.2, 11.8, 12.1, 11.9, 12.3, 12.5],
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245,158,11,0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    // === ELECTRIC VEHICLE ===
    const targetEVPercent = 30;
    const targetEVCount = Math.round(totalV * (targetEVPercent / 100));
    const evPercent = Math.round((currentEV / totalV) * 100);
    const progressToTarget = Math.round((currentEV / targetEVCount) * 100);

    document.getElementById('evCurrent').textContent = `${currentEV} / ${totalV} araç`;
    document.getElementById('evPercent').textContent = `${evPercent}%`;
    document.getElementById('evProgress').style.width = `${evPercent}%`;
    document.getElementById('evSavings').textContent = '5.0M ₺';
    document.getElementById('evCO2').textContent = '1,260 ton';
    document.getElementById('evTarget').textContent = `%${targetEVPercent} (${targetEVCount} araç)`;
    document.getElementById('evTargetProgress').style.width = `${progressToTarget}%`;

    // === MAINTENANCE LIST ===
    const maintList = document.getElementById('maintenanceList');
    const criticalVehicles = vehicles
        .filter(v => v.status === 'MAINTENANCE' || v.totalKm > 400000)
        .sort((a, b) => b.totalKm - a.totalKm)
        .slice(0, 6);

    criticalVehicles.forEach(v => {
        const isCritical = v.status === "MAINTENANCE";
        maintList.innerHTML += `
            <div class="flex items-center justify-between p-2 bg-slate-800/30 rounded hover:bg-slate-800/50 transition">
                <div class="flex-1 min-w-0">
                    <p class="text-xs font-medium text-white">${v.plateNumber}</p>
                    <p class="text-xs text-slate-500">${v.totalKm.toLocaleString()} km</p>
                </div>
                <span class="px-2 py-0.5 rounded text-xs font-bold ${isCritical ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}">
                    ${isCritical ? 'ACİL' : 'YAKIN'}
                </span>
            </div>
        `;
    });

    // === HUBS ===
    const hubList = document.getElementById('hubList');
    hubs.sort((a, b) => b.dailyPassengers - a.dailyPassengers).slice(0, 5).forEach(h => {
        const color = h.utilizationRate > 90 ? 'text-red-400' : h.utilizationRate > 70 ? 'text-amber-400' : 'text-slate-400';
        hubList.innerHTML += `
            <div class="flex items-center justify-between p-2 bg-slate-800/30 rounded">
                <div class="flex-1 min-w-0">
                    <p class="text-xs font-medium text-white truncate">${h.name}</p>
                    <p class="text-xs text-slate-500">${h.dailyPassengers.toLocaleString()} yolcu</p>
                </div>
                <span class="text-sm font-bold ${color}">%${h.utilizationRate}</span>
            </div>
        `;
    });

    // === DSS RECOMMENDATIONS ===
    document.getElementById('dssCount').textContent = recommendations.length;
    const dssList = document.getElementById('dssList');
    const priorityColors = {
        'KRİTİK': 'bg-red-500/10 border-red-500/30 text-red-400',
        'YÜKSEK': 'bg-amber-500/10 border-amber-500/30 text-amber-400',
        'ORTA': 'bg-blue-500/10 border-blue-500/30 text-blue-400',
        'DÜŞÜK': 'bg-slate-500/10 border-slate-500/30 text-slate-400'
    };

    recommendations.slice(0, 6).forEach(rec => {
        const style = priorityColors[rec.priority] || priorityColors['DÜŞÜK'];
        dssList.innerHTML += `
            <div class="flex items-start gap-2 p-2 rounded border ${style} hover:bg-opacity-20 transition cursor-pointer">
                <i data-lucide="alert-circle" class="w-3.5 h-3.5 mt-0.5 shrink-0"></i>
                <div class="flex-1 min-w-0">
                    <p class="text-xs font-bold mb-0.5">${rec.target}</p>
                    <p class="text-xs opacity-90 leading-tight truncate">${rec.description}</p>
                </div>
                <span class="text-xs font-bold shrink-0">${rec.priority}</span>
            </div>
        `;
    });

    // === PERFORMANCE SCORES ===
    document.getElementById('scoreFleet').textContent = '87/100';
    document.getElementById('scoreRoute').textContent = '82/100';
    document.getElementById('scoreCost').textContent = '74/100';
    document.getElementById('scoreMaint').textContent = '91/100';
    document.getElementById('scoreTotal').textContent = '84/100';

    lucide.createIcons();
});
