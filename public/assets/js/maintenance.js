document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();

    const vehicles = window.vehiclesData || [];
    const currentYear = new Date().getFullYear();

    const analysis = vehicles.map(v => {
        const vehicleAge = currentYear - v.modelYear;
        const kmSinceLast = v.totalKm - v.lastMaintenanceKm;
        const daysSinceLast = Math.floor((new Date() - new Date(v.lastMaintenanceDate)) / (1000 * 60 * 60 * 24));

        let risk = "NORMAL";
        let reasons = [];
        let action = "Periyodik Kontrol";

        if (v.status === "MAINTENANCE") {
            risk = "HIGH";
            reasons.push("Şu an bakımda");
            action = "Tamamlanması bekleniyor";
        } else {
            if (kmSinceLast > 15000) {
                reasons.push(`+${(kmSinceLast - 15000).toLocaleString()} km aşıldı`);
                risk = "HIGH";
                action = "Acil Bakım";
            } else if (kmSinceLast > 10000) {
                reasons.push("Bakım yaklaşıyor");
                risk = risk === "HIGH" ? "HIGH" : "MEDIUM";
                if (action !== "Acil Bakım") action = "Planlı Bakım";
            }

            if (daysSinceLast > 180) {
                reasons.push("6 aydır bakım yapılmadı");
                risk = "HIGH";
                action = "Acil Bakım";
            } else if (daysSinceLast > 150) {
                reasons.push("Süre doluyor");
                risk = risk === "HIGH" ? "HIGH" : "MEDIUM";
            }

            if (vehicleAge > 15 && risk !== "HIGH") {
                reasons.push("Yaşlı Araç");
                risk = risk === "HIGH" ? "HIGH" : "MEDIUM";
            }
        }

        return {
            ...v,
            vehicleAge,
            kmSinceLast,
            daysSinceLast,
            risk,
            reasons: reasons.join(", "),
            action
        };
    }).sort((a, b) => {
        const riskOrder = { "HIGH": 3, "MEDIUM": 2, "NORMAL": 1 };
        return riskOrder[b.risk] - riskOrder[a.risk];
    });

    const highRiskCount = analysis.filter(x => x.risk === "HIGH").length;
    const mediumRiskCount = analysis.filter(x => x.risk === "MEDIUM").length;
    const normalCount = analysis.filter(x => x.risk === "NORMAL").length;

    document.getElementById('highRiskCount').textContent = highRiskCount;
    document.getElementById('mediumRiskCount').textContent = mediumRiskCount;
    document.getElementById('normalCount').textContent = normalCount;

    if (highRiskCount > 0) {
        document.getElementById('highRiskBadge').style.display = 'inline-flex';
        document.getElementById('headerHighCount').textContent = highRiskCount;
    }
    if (mediumRiskCount > 0) {
        document.getElementById('mediumRiskBadge').style.display = 'inline-flex';
        document.getElementById('headerMediumCount').textContent = mediumRiskCount;
    }

    const tbody = document.getElementById('maintenanceTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        analysis.filter(x => x.risk !== "NORMAL").forEach(item => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-800 hover:bg-slate-800/30 transition';

            let riskBadge = '';
            if (item.risk === "HIGH") {
                riskBadge = '<span class="bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-1 rounded text-xs font-bold">YÜKSEK</span>';
            } else {
                riskBadge = '<span class="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-1 rounded text-xs font-bold">ORTA</span>';
            }

            tr.innerHTML = `
                <td class="p-4">${riskBadge}</td>
                <td class="p-4"><span class="font-bold text-white">${item.plateNumber}</span></td>
                <td class="p-4 text-slate-400">${item.vehicleAge} yıl</td>
                <td class="p-4 text-slate-300 font-mono">${item.kmSinceLast.toLocaleString()} km</td>
                <td class="p-4 text-slate-400 text-xs">${item.reasons}</td>
                <td class="p-4 text-white font-medium">${item.action}</td>
                <td class="p-4 text-right text-slate-500"><i data-lucide="chevron-right" class="w-4 h-4"></i></td>
            `;
            tbody.appendChild(tr);
        });
    }

    lucide.createIcons();
});
