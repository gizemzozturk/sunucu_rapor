document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const routes = window.routesData || [];
    const fuelByRoute = window.fuelConsumptionByRoute || [];

    const totalPassengers = routes.reduce((sum, r) => sum + r.averagePassengerCount, 0);
    const avgFuel = fuelByRoute.length > 0
        ? (fuelByRoute.reduce((sum, r) => sum + r.avgFuelConsumption, 0) / fuelByRoute.length).toFixed(1)
        : 38.5; 
    const mockPotentialSavings = '1.2M';

    const totalRoutesEl = document.getElementById('totalRoutes');
    if (totalRoutesEl) totalRoutesEl.textContent = routes.length;

    const totalPassEl = document.getElementById('totalPassengers');
    if (totalPassEl) totalPassEl.textContent = totalPassengers.toLocaleString();

    const avgFuelEl = document.getElementById('avgFuel');
    if (avgFuelEl) avgFuelEl.textContent = avgFuel + ' L';

    const savingsEl = document.getElementById('potentialSavings');
    if (savingsEl) savingsEl.textContent = '₺' + mockPotentialSavings;

    const badgeEl = document.getElementById('optimizationBadge');
    if (badgeEl) badgeEl.textContent = Math.floor(routes.length * 0.3) + ' optimizasyon önerisi';


    const tbody = document.getElementById('routesTable');
    if (tbody) {
        tbody.innerHTML = '';
        routes.forEach(route => {
            const fuelData = fuelByRoute.find(f => f.routeCode === route.routeCode);
            const efficiencyScore = fuelData
                ? (route.averagePassengerCount / fuelData.avgFuelConsumption).toFixed(1)
                : (Math.random() * (25 - 10) + 10).toFixed(1);

            const isEfficient = parseFloat(efficiencyScore) >= 15;
            const needsOptimization = !isEfficient;

            const recs = [
                'Sefer sıklığı artırılmalı',
                'Optimizasyon gerekli',
                'Kapasite artırımı',
                'Güzergah revizyonu',
                'Durak düzenlemesi'
            ];
            const randomRec = needsOptimization ? recs[Math.floor(Math.random() * recs.length)] : 'Optimal';

            const row = document.createElement('tr');
            row.className = 'border-slate-800 hover:bg-slate-800/30 cursor-pointer group transition-colors';
            row.innerHTML = `
                <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-white font-bold text-sm border border-slate-700">
                            ${route.routeCode}
                        </div>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                        <i data-lucide="map-pin" class="w-4 h-4 text-slate-500"></i>
                        <span class="text-slate-300">${route.origin} → ${route.destination}</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <span class="text-slate-300">${route.distanceKm} km</span>
                </td>
                <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                        <i data-lucide="users" class="w-4 h-4 text-slate-500"></i>
                        <span class="text-slate-300">${route.averagePassengerCount.toLocaleString()}</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <span class="inline-flex px-2 py-1 rounded border text-xs font-medium ${isEfficient ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}">
                        ${efficiencyScore} y/L
                    </span>
                </td>
                <td class="px-4 py-3">
                    ${needsOptimization
                    ? `<span class="text-amber-400 text-sm flex items-center gap-1"><i data-lucide="alert-circle" class="w-3 h-3"></i> ${randomRec}</span>`
                    : '<span class="text-slate-400 text-sm flex items-center gap-1"><i data-lucide="check-circle" class="w-3 h-3"></i> Optimal</span>'
                }
                </td>
                <td class="px-4 py-3">
                    <button class="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-white p-1">
                        <i data-lucide="chevron-right" class="w-4 h-4"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
        lucide.createIcons();
    }
});
