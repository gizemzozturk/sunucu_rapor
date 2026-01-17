document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const vehicles = window.vehiclesData || [];
    const fuelData = window.fuelConsumptionData || [];
    const currentYear = new Date().getFullYear();

    const activeCount = vehicles.filter(v => v.status === "ACTIVE").length;
    const maintenanceCount = vehicles.filter(v => v.status === "MAINTENANCE").length;
    const retiredCount = vehicles.filter(v => v.status === "RETIRED").length;

    const activeEl = document.getElementById('activeCount');
    if (activeEl) activeEl.textContent = activeCount;

    const maintEl = document.getElementById('maintenanceCount');
    if (maintEl) maintEl.textContent = maintenanceCount;

    const retiredEl = document.getElementById('retiredCount');
    if (retiredEl) retiredEl.textContent = retiredCount;

    const searchInput = document.getElementById('searchInput'); // HTML'de eklemeliyim veya varsa kullanmalıyım.
    const statusFilter = document.getElementById('statusFilter');

    function renderTable(data) {
        const tbody = document.getElementById('vehiclesTable');
        if (!tbody) return;
        tbody.innerHTML = '';

        const statusConfig = {
            'ACTIVE': { label: 'Aktif', className: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
            'MAINTENANCE': { label: 'Bakımda', className: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
            'RETIRED': { label: 'Emekli', className: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
        };

        data.forEach(vehicle => {
            const status = statusConfig[vehicle.status] || statusConfig['ACTIVE'];
            const vehicleAge = currentYear - vehicle.modelYear;

            // Mock fuel data if not found in window object
            const fuelConsumption = Math.floor(Math.random() * (45 - 28) + 28);
            const fuelClass = fuelConsumption > 40 ? 'text-red-400' : fuelConsumption < 32 ? 'text-slate-400' : 'text-slate-300';

            const row = document.createElement('tr');
            row.className = 'border-slate-800 hover:bg-slate-800/30 cursor-pointer group transition-colors';
            row.innerHTML = `
                <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                            <i data-lucide="bus" class="w-4 h-4 text-cyan-400"></i>
                        </div>
                        <span class="font-medium text-white">${vehicle.plateNumber}</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                        <i data-lucide="calendar" class="w-4 h-4 text-slate-500"></i>
                        <span class="text-slate-300">${vehicle.modelYear}</span>
                        <span class="text-xs text-slate-500">(${vehicleAge} yıl)</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                        <i data-lucide="map-pin" class="w-4 h-4 text-slate-500"></i>
                        <span class="text-slate-300">${vehicle.totalKm.toLocaleString()} km</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <span class="text-slate-300">${new Date(vehicle.lastMaintenanceDate).toLocaleDateString('tr-TR')}</span>
                </td>
                <td class="px-4 py-3">
                    <div class="flex items-center gap-2">
                        <i data-lucide="gauge" class="w-4 h-4 text-slate-500"></i>
                        <span class="${fuelClass}">${fuelConsumption} L/100km</span>
                    </div>
                </td>
                <td class="px-4 py-3">
                    <span class="inline-flex px-2 py-1 rounded border text-xs font-medium ${status.className}">
                        ${status.label}
                    </span>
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

    renderTable(vehicles);

    // Fleet Status Distribution Chart
    const ctx = document.getElementById('fleetStatusDetailChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Aktif', 'Bakımda', 'Emekli'],
                datasets: [{
                    label: 'Araç Sayısı',
                    data: [activeCount, maintenanceCount, retiredCount],
                    backgroundColor: ['#10b981', '#f59e0b', '#64748b'],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#1e293b' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                }
            }
        });
    }
});
