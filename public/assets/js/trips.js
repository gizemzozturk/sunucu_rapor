document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const tripData = window.tripAnalysisData || [];
    const routes = window.routesData || [];

    const increaseCount = tripData.filter(t => t.recommendation === "INCREASE").length;
    const decreaseCount = tripData.filter(t => t.recommendation === "DECREASE").length;
    const optimalCount = tripData.filter(t => t.recommendation === "OPTIMAL").length;

    const totalSavingsObserved = tripData
        .filter(t => t.recommendation === "DECREASE")
        .reduce((acc, curr) => acc + Math.abs(curr.costImpact), 0);

    document.getElementById('increaseSummary').textContent = increaseCount;
    document.getElementById('decreaseSummary').textContent = decreaseCount;

    document.getElementById('cardIncrease').textContent = increaseCount;
    document.getElementById('cardDecrease').textContent = decreaseCount;
    document.getElementById('cardOptimal').textContent = optimalCount;
    document.getElementById('cardSavings').textContent = '₺' + (totalSavingsObserved / 1000).toFixed(1) + 'K';

    const tbody = document.getElementById('tripsTableBody');
    const routeSelect = document.getElementById('routeSelect');

    if (routeSelect) {
        routeSelect.innerHTML = '';
        routes.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.routeCode;
            opt.textContent = `Hat ${r.routeCode}`;
            routeSelect.appendChild(opt);
        });
    }

    if (tbody) {
        tbody.innerHTML = '';
        tripData.forEach(t => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-800 hover:bg-slate-800/30 transition';

            let recBadge = '';
            let changeText = '0';
            let costText = '-';
            let changeClass = 'text-slate-400';
            let costClass = 'text-slate-400';

            if (t.recommendation === "INCREASE") {
                recBadge = '<span class="px-2 py-1 bg-slate-500/10 text-slate-400 border border-slate-500/20 rounded text-xs font-bold">ARTIR</span>';
                changeText = `+${t.tripChange}`;
                changeClass = 'text-slate-400';
                costText = `+₺${t.costImpact.toLocaleString()}`;
                costClass = 'text-red-400'; // Cost increases
            } else if (t.recommendation === "DECREASE") {
                recBadge = '<span class="px-2 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded text-xs font-bold">AZALT</span>';
                changeText = `${t.tripChange}`;
                changeClass = 'text-amber-400';
                costText = `-₺${Math.abs(t.costImpact).toLocaleString()}`;
                costClass = 'text-slate-400'; // Cost decreases (saving)
            } else {
                recBadge = '<span class="px-2 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded text-xs font-bold">SABİT</span>';
            }

            let priorityBadge = '';
            if (t.priority === "HIGH") priorityBadge = '<span class="text-red-400 font-bold text-xs">YÜKSEK</span>';
            else if (t.priority === "MEDIUM") priorityBadge = '<span class="text-amber-400 font-bold text-xs">ORTA</span>';
            else priorityBadge = '<span class="text-slate-500 text-xs">DÜŞÜK</span>';

            tr.innerHTML = `
                <td class="p-4"><span class="font-bold text-white bg-slate-800 px-2 py-1 rounded border border-slate-700">${t.routeCode}</span></td>
                <td class="p-4 text-slate-400">${t.routeName}</td>
                <td class="p-4 text-center text-slate-300 font-mono">${t.currentTrips}</td>
                <td class="p-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <div class="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div class="h-full ${t.loadFactor > 85 ? 'bg-red-500' : t.loadFactor < 40 ? 'bg-amber-500' : 'bg-green-500'}" style="width: ${t.loadFactor}%"></div>
                        </div>
                        <span class="text-xs text-slate-400">%${t.loadFactor}</span>
                    </div>
                </td>
                <td class="p-4 text-center">${recBadge}</td>
                <td class="p-4 text-center text-white font-bold">${t.suggestedTrips}</td>
                <td class="p-4 text-center font-medium ${changeClass}">${changeText}</td>
                <td class="p-4 text-right font-medium ${costClass}">${costText}</td>
                <td class="p-4">${priorityBadge}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    const hourlyCtx = document.getElementById('hourlyChart');
    if (hourlyCtx) {
        new Chart(hourlyCtx, {
            type: 'line',
            data: {
                labels: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '00:00'],
                datasets: [{
                    label: 'Yolcu Yoğunluğu',
                    data: [15, 95, 60, 45, 50, 65, 90, 40, 20, 5],
                    borderColor: '#06b6d4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    fill: true,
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

    const compCtx = document.getElementById('comparisonChart');
    if (compCtx) {
        new Chart(compCtx, {
            type: 'bar',
            data: {
                labels: ['Sabah (07-10)', 'Öğle (12-14)', 'Akşam (17-20)', 'Gece (21-00)'],
                datasets: [
                    { label: 'Hafta İçi', data: [8500, 4200, 9100, 2100], backgroundColor: '#3b82f6', borderRadius: 4 },
                    { label: 'Hafta Sonu', data: [3200, 5500, 4800, 3500], backgroundColor: '#64748b', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { grid: { color: '#334155' } }, x: { grid: { display: false } } },
                plugins: { legend: { position: 'top', labels: { color: '#cbd5e1' } } }
            }
        });
    }

    const yearlyCtx = document.getElementById('yearlyChart');
    if (yearlyCtx) {
        new Chart(yearlyCtx, {
            type: 'line',
            data: {
                labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
                datasets: [{
                    label: 'Aylık Toplam Yolcu (x1000)',
                    data: [320, 310, 350, 380, 410, 390, 450, 460, 420, 370, 340, 330],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    fill: true,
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

            document.getElementById('seasonalVariation').textContent = '28';
        document.getElementById('statTotalPassengers').textContent = '4.5M';
        document.getElementById('statTotalTrips').textContent = '96K';
        document.getElementById('statPeakMonth').textContent = 'Ağustos';
        document.getElementById('statPeakValue').textContent = '460K';
        document.getElementById('statLowMonth').textContent = 'Şubat';
        document.getElementById('statLowValue').textContent = '310K';
    }

    lucide.createIcons();
});
