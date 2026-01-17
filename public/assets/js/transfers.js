document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const hubs = window.transferHubsData || [];
    const connections = window.hubConnections || [];

    const existingCount = hubs.filter(h => h.type === "EXISTING").length;
    const proposedCount = hubs.filter(h => h.type === "PROPOSED").length;

    document.getElementById('existingCount').textContent = existingCount;
    document.getElementById('proposedCount').textContent = proposedCount;

    const totalPassengers = hubs.reduce((acc, curr) => acc + curr.dailyPassengers, 0);
    document.getElementById('totalPassengers').textContent = (totalPassengers / 1000).toFixed(1) + 'K';

    const existingHubs = hubs.filter(h => h.type === "EXISTING");
    const avgUtil = existingHubs.length ? (existingHubs.reduce((acc, curr) => acc + curr.utilizationRate, 0) / existingHubs.length).toFixed(0) : 0;
    document.getElementById('avgUtilization').textContent = '%' + avgUtil;

    const expandList = hubs.filter(h => h.recommendation === "EXPAND");
    document.getElementById('expandCount').textContent = expandList.length;

    const totalConns = hubs.reduce((acc, curr) => acc + curr.connectedRoutes.length, 0);
    document.getElementById('totalConnections').textContent = totalConns;

    const avgTime = connections.length ? (connections.reduce((acc, curr) => acc + curr.avgTransferTime, 0) / connections.length).toFixed(1) : 0;
    document.getElementById('avgTransferTime').textContent = avgTime + ' dk';


    const ctxUtil = document.getElementById('utilizationChart');
    if (ctxUtil) {
        new Chart(ctxUtil, {
            type: 'bar',
            data: {
                labels: existingHubs.map(h => h.name.replace(' Aktarma', '').replace(' Merkezi', '')),
                datasets: [{
                    label: 'Kullanım Oranı (%)',
                    data: existingHubs.map(h => h.utilizationRate),
                    backgroundColor: existingHubs.map(h => h.utilizationRate > 90 ? '#ef4444' : h.utilizationRate > 75 ? '#f59e0b' : '#10b981'),
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: '#334155' }
                    },
                    x: { grid: { display: false } }
                },
                plugins: { legend: { display: false } }
            }
        });
    }

    const ctxType = document.getElementById('typeChart');
    if (ctxType) {
        new Chart(ctxType, {
            type: 'doughnut',
            data: {
                labels: ['Mevcut', 'Önerilen'],
                datasets: [{
                    data: [existingCount, proposedCount],
                    backgroundColor: ['#06b6d4', '#8b5cf6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'right', labels: { color: '#cbd5e1' } } }
            }
        });
    }


    const tbody = document.getElementById('hubsTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        hubs.forEach(h => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-500/20 hover:bg-slate-500/10 transition';

            let recClass = 'text-white';
            if (h.recommendation === 'EXPAND' || h.recommendation === 'NEW') recClass = 'text-slate-400 font-bold';

            let recText = h.recommendation === 'EXPAND' ? 'Genişletilmeli' : (h.recommendation === 'NEW' ? 'Yeni Merkez' : 'Mevcut - Yeterli');

            tr.innerHTML = `
                <td class="p-4"><span class="font-medium text-white">${h.name}</span> <span class="text-xs text-slate-500 block">${h.location}</span></td>
                <td class="p-4 text-center text-slate-300"><span class="bg-slate-800 px-2 py-1 rounded text-xs">${h.connectedRoutes.length}</span></td>
                <td class="p-4 text-center text-slate-300">${h.dailyPassengers.toLocaleString()}</td>
                <td class="p-4 text-center"><span class="text-cyan-400 font-bold">${h.score}</span></td>
                <td class="p-4 ${recClass}">${recText}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    const connList = document.getElementById('connectionsList');
    if (connList) {
        connList.innerHTML = '';
            connections.sort((a, b) => b.dailyTransfers - a.dailyTransfers).slice(0, 5).forEach(c => {
            connList.innerHTML += `
                <div class="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-slate-700">
                    <div class="flex items-center gap-3">
                        <div class="flex flex-col items-center">
                            <span class="text-xs text-slate-500">Kaynak</span>
                            <span class="text-sm font-bold text-white">${c.fromHub}</span>
                        </div>
                        <i data-lucide="arrow-right" class="w-4 h-4 text-slate-500"></i>
                        <div class="flex flex-col items-center">
                            <span class="text-xs text-slate-500">Hedef</span>
                            <span class="text-sm font-bold text-white">${c.toHub}</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="text-sm font-bold text-slate-400">${c.dailyTransfers.toLocaleString()} yolcu</p>
                        <p class="text-xs text-slate-500">${c.avgTransferTime} dk aktarma</p>
                    </div>
                </div>
            `;
        });
    }

    lucide.createIcons();
});
