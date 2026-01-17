
function daysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
}

window.vehiclesData = [
    { id: "v1", plateNumber: "35 IZM 001", modelYear: 2018, totalKm: 245000, lastMaintenanceDate: daysAgo(45), lastMaintenanceKm: 235000, status: "ACTIVE" },
    { id: "v2", plateNumber: "35 IZM 002", modelYear: 2015, totalKm: 380000, lastMaintenanceDate: daysAgo(120), lastMaintenanceKm: 365000, status: "ACTIVE" },
    { id: "v3", plateNumber: "35 IZM 003", modelYear: 2020, totalKm: 125000, lastMaintenanceDate: daysAgo(30), lastMaintenanceKm: 120000, status: "ACTIVE" },
    { id: "v4", plateNumber: "35 IZM 004", modelYear: 2008, totalKm: 520000, lastMaintenanceDate: daysAgo(90), lastMaintenanceKm: 505000, status: "MAINTENANCE" },
    { id: "v5", plateNumber: "35 IZM 005", modelYear: 2019, totalKm: 180000, lastMaintenanceDate: daysAgo(60), lastMaintenanceKm: 172000, status: "ACTIVE" },
    { id: "v6", plateNumber: "35 IZM 006", modelYear: 2012, totalKm: 450000, lastMaintenanceDate: daysAgo(150), lastMaintenanceKm: 435000, status: "ACTIVE" },
    { id: "v7", plateNumber: "35 IZM 007", modelYear: 2021, totalKm: 85000, lastMaintenanceDate: daysAgo(20), lastMaintenanceKm: 80000, status: "ACTIVE" },
    { id: "v8", plateNumber: "35 IZM 008", modelYear: 2007, totalKm: 580000, lastMaintenanceDate: daysAgo(200), lastMaintenanceKm: 560000, status: "RETIRED" },
    { id: "v9", plateNumber: "35 IZM 009", modelYear: 2016, totalKm: 320000, lastMaintenanceDate: daysAgo(75), lastMaintenanceKm: 308000, status: "ACTIVE" },
    { id: "v10", plateNumber: "35 IZM 010", modelYear: 2022, totalKm: 55000, lastMaintenanceDate: daysAgo(15), lastMaintenanceKm: 50000, status: "ACTIVE" },
    { id: "v11", plateNumber: "35 IZM 011", modelYear: 2014, totalKm: 395000, lastMaintenanceDate: daysAgo(180), lastMaintenanceKm: 375000, status: "ACTIVE" },
    { id: "v12", plateNumber: "35 IZM 012", modelYear: 2017, totalKm: 275000, lastMaintenanceDate: daysAgo(55), lastMaintenanceKm: 268000, status: "ACTIVE" },
    { id: "v13", plateNumber: "35 IZM 013", modelYear: 2009, totalKm: 495000, lastMaintenanceDate: daysAgo(100), lastMaintenanceKm: 480000, status: "MAINTENANCE" },
    { id: "v14", plateNumber: "35 IZM 014", modelYear: 2023, totalKm: 28000, lastMaintenanceDate: daysAgo(10), lastMaintenanceKm: 25000, status: "ACTIVE" },
    { id: "v15", plateNumber: "35 IZM 015", modelYear: 2011, totalKm: 420000, lastMaintenanceDate: daysAgo(85), lastMaintenanceKm: 405000, status: "ACTIVE" },
    { id: "v16", plateNumber: "35 IZM 016", modelYear: 2019, totalKm: 165000, lastMaintenanceDate: daysAgo(40), lastMaintenanceKm: 158000, status: "ACTIVE" },
    { id: "v17", plateNumber: "35 IZM 017", modelYear: 2006, totalKm: 620000, lastMaintenanceDate: daysAgo(250), lastMaintenanceKm: 590000, status: "RETIRED" },
    { id: "v18", plateNumber: "35 IZM 018", modelYear: 2020, totalKm: 110000, lastMaintenanceDate: daysAgo(25), lastMaintenanceKm: 105000, status: "ACTIVE" },
    { id: "v19", plateNumber: "35 IZM 019", modelYear: 2013, totalKm: 365000, lastMaintenanceDate: daysAgo(95), lastMaintenanceKm: 350000, status: "ACTIVE" },
    { id: "v20", plateNumber: "35 IZM 020", modelYear: 2021, totalKm: 72000, lastMaintenanceDate: daysAgo(18), lastMaintenanceKm: 68000, status: "ACTIVE" },
    { id: "v21", plateNumber: "35 IZM 021", modelYear: 2022, totalKm: 48000, lastMaintenanceDate: daysAgo(12), lastMaintenanceKm: 45000, status: "ACTIVE" },
    { id: "v22", plateNumber: "35 IZM 022", modelYear: 2023, totalKm: 22000, lastMaintenanceDate: daysAgo(8), lastMaintenanceKm: 20000, status: "ACTIVE" },
    { id: "v23", plateNumber: "35 IZM 023", modelYear: 2010, totalKm: 485000, lastMaintenanceDate: daysAgo(110), lastMaintenanceKm: 470000, status: "MAINTENANCE" },
    { id: "v24", plateNumber: "35 IZM 024", modelYear: 2018, totalKm: 198000, lastMaintenanceDate: daysAgo(35), lastMaintenanceKm: 190000, status: "ACTIVE" },
    { id: "v25", plateNumber: "35 IZM 025", modelYear: 2016, totalKm: 342000, lastMaintenanceDate: daysAgo(68), lastMaintenanceKm: 330000, status: "ACTIVE" },
    { id: "v26", plateNumber: "35 IZM 026", modelYear: 2005, totalKm: 680000, lastMaintenanceDate: daysAgo(280), lastMaintenanceKm: 650000, status: "RETIRED" },
    { id: "v27", plateNumber: "35 IZM 027", modelYear: 2021, totalKm: 62000, lastMaintenanceDate: daysAgo(22), lastMaintenanceKm: 58000, status: "ACTIVE" },
    { id: "v28", plateNumber: "35 IZM 028", modelYear: 2019, totalKm: 145000, lastMaintenanceDate: daysAgo(48), lastMaintenanceKm: 140000, status: "ACTIVE" },
    { id: "v29", plateNumber: "35 IZM 029", modelYear: 2014, totalKm: 412000, lastMaintenanceDate: daysAgo(92), lastMaintenanceKm: 400000, status: "ACTIVE" },
    { id: "v30", plateNumber: "35 IZM 030", modelYear: 2020, totalKm: 98000, lastMaintenanceDate: daysAgo(28), lastMaintenanceKm: 92000, status: "ACTIVE" },
];

window.routesData = [
    { id: "r1", routeCode: "35", origin: "Konak", destination: "Alsancak", distanceKm: 4.5, averagePassengerCount: 12500 },
    { id: "r2", routeCode: "550", origin: "Konak", destination: "Dokuz Eylül Üniv.", distanceKm: 8.2, averagePassengerCount: 11500 },
    { id: "r3", routeCode: "102", origin: "Konak", destination: "Üçyol", distanceKm: 6.2, averagePassengerCount: 11000 },
    { id: "r4", routeCode: "220", origin: "Alsancak Gar", destination: "Hatay", distanceKm: 14.5, averagePassengerCount: 10200 },
    { id: "r5", routeCode: "168", origin: "Buca", destination: "Konak", distanceKm: 11.0, averagePassengerCount: 9800 },
    { id: "r6", routeCode: "248", origin: "Bornova", destination: "Ege Üniversitesi", distanceKm: 5.5, averagePassengerCount: 9500 },
    { id: "r7", routeCode: "342", origin: "Üçyol", destination: "Buca Koop", distanceKm: 7.8, averagePassengerCount: 8900 },
    { id: "r8", routeCode: "604", origin: "Konak", destination: "Bornova Metro", distanceKm: 12.5, averagePassengerCount: 8500 },
    { id: "r9", routeCode: "315", origin: "Alsancak", destination: "Karşıyaka İskele", distanceKm: 8.0, averagePassengerCount: 8200 },
    { id: "r10", routeCode: "421", origin: "Bostanlı", destination: "Çiğli Ataşehir", distanceKm: 9.5, averagePassengerCount: 7800 },
    { id: "r11", routeCode: "285", origin: "Üçkuyular", destination: "Bostanlı", distanceKm: 18.2, averagePassengerCount: 7200 },
    { id: "r12", routeCode: "505", origin: "Fahrettin Altay", destination: "Karşıyaka", distanceKm: 22.0, averagePassengerCount: 6800 },
    { id: "r13", routeCode: "612", origin: "Bornova", destination: "Evka-3", distanceKm: 6.8, averagePassengerCount: 6200 },
    { id: "r14", routeCode: "892", origin: "Bornova", destination: "Bayraklı", distanceKm: 9.2, averagePassengerCount: 5800 },
    { id: "r15", routeCode: "155", origin: "Göztepe", destination: "Konak", distanceKm: 10.2, averagePassengerCount: 5500 },
];

window.fuelConsumptionData = [
    { id: "f1", vehicleId: "v1", litersPer100Km: 32.5, date: daysAgo(7) },
    { id: "f2", vehicleId: "v2", litersPer100Km: 42.0, date: daysAgo(7) },
    { id: "f3", vehicleId: "v3", litersPer100Km: 28.0, date: daysAgo(7) },
    { id: "f4", vehicleId: "v4", litersPer100Km: 52.0, date: daysAgo(7) },
    { id: "f5", vehicleId: "v5", litersPer100Km: 30.5, date: daysAgo(7) },
    { id: "f6", vehicleId: "v6", litersPer100Km: 45.0, date: daysAgo(7) },
    { id: "f7", vehicleId: "v7", litersPer100Km: 26.0, date: daysAgo(7) },
    { id: "f8", vehicleId: "v8", litersPer100Km: 55.0, date: daysAgo(7) },
    { id: "f9", vehicleId: "v9", litersPer100Km: 38.0, date: daysAgo(7) },
    { id: "f10", vehicleId: "v10", litersPer100Km: 25.0, date: daysAgo(7) },
    { id: "f11", vehicleId: "v11", litersPer100Km: 44.0, date: daysAgo(7) },
    { id: "f12", vehicleId: "v12", litersPer100Km: 35.0, date: daysAgo(7) },
    { id: "f13", vehicleId: "v13", litersPer100Km: 48.0, date: daysAgo(7) },
    { id: "f14", vehicleId: "v14", litersPer100Km: 24.0, date: daysAgo(7) },
    { id: "f15", vehicleId: "v15", litersPer100Km: 43.0, date: daysAgo(7) },
    { id: "f16", vehicleId: "v16", litersPer100Km: 29.0, date: daysAgo(7) },
    { id: "f17", vehicleId: "v17", litersPer100Km: 58.0, date: daysAgo(7) },
    { id: "f18", vehicleId: "v18", litersPer100Km: 27.0, date: daysAgo(7) },
    { id: "f19", vehicleId: "v19", litersPer100Km: 40.0, date: daysAgo(7) },
    { id: "f20", vehicleId: "v20", litersPer100Km: 25.5, date: daysAgo(7) },
];

window.fuelConsumptionByRoute = [
    { routeCode: "35", routeName: "Konak - Alsancak", avgFuelConsumption: 25.0, dailyTrips: 95 },
    { routeCode: "550", routeName: "Konak - DEÜ", avgFuelConsumption: 29.0, dailyTrips: 68 },
    { routeCode: "102", routeName: "Konak - Üçyol", avgFuelConsumption: 28.0, dailyTrips: 72 },
    { routeCode: "220", routeName: "Alsancak Gar - Hatay", avgFuelConsumption: 34.0, dailyTrips: 62 },
    { routeCode: "168", routeName: "Buca - Konak", avgFuelConsumption: 35.0, dailyTrips: 75 },
    { routeCode: "248", routeName: "Bornova - Ege Üniv.", avgFuelConsumption: 26.0, dailyTrips: 58 },
    { routeCode: "342", routeName: "Üçyol - Buca Koop", avgFuelConsumption: 28.0, dailyTrips: 55 },
    { routeCode: "604", routeName: "Konak - Bornova", avgFuelConsumption: 32.5, dailyTrips: 82 },
    { routeCode: "315", routeName: "Alsancak - K.yaka İskele", avgFuelConsumption: 30.0, dailyTrips: 65 },
    { routeCode: "421", routeName: "Bostanlı - Çiğli Ataşehir", avgFuelConsumption: 30.0, dailyTrips: 72 },
    { routeCode: "285", routeName: "Üçkuyular - Bostanlı", avgFuelConsumption: 31.0, dailyTrips: 60 },
    { routeCode: "505", routeName: "F.Altay - Karşıyaka", avgFuelConsumption: 33.0, dailyTrips: 50 },
    { routeCode: "612", routeName: "Bornova - Evka-3", avgFuelConsumption: 24.5, dailyTrips: 90 },
    { routeCode: "892", routeName: "Bornova - Bayraklı", avgFuelConsumption: 27.5, dailyTrips: 78 },
    { routeCode: "155", routeName: "Göztepe - Konak", avgFuelConsumption: 26.5, dailyTrips: 85 },
];

window.tripAnalysisData = [
    { routeCode: "35", routeName: "Konak - Alsancak", loadFactor: 92, recommendation: "INCREASE", currentTrips: 95, suggestedTrips: 110, tripChange: 15, costImpact: 45000, priority: "HIGH" },
    { routeCode: "550", routeName: "Konak - DEÜ", loadFactor: 88, recommendation: "INCREASE", currentTrips: 68, suggestedTrips: 75, tripChange: 7, costImpact: 25000, priority: "MEDIUM" },
    { routeCode: "102", routeName: "Konak - Üçyol", loadFactor: 75, recommendation: "OPTIMAL", currentTrips: 72, suggestedTrips: 72, tripChange: 0, costImpact: 0, priority: "LOW" },
    { routeCode: "220", routeName: "Alsancak Gar - Hatay", loadFactor: 45, recommendation: "DECREASE", currentTrips: 62, suggestedTrips: 50, tripChange: -12, costImpact: -38000, priority: "MEDIUM" },
    { routeCode: "168", routeName: "Buca - Konak", loadFactor: 65, recommendation: "OPTIMAL", currentTrips: 75, suggestedTrips: 75, tripChange: 0, costImpact: 0, priority: "LOW" },
    { routeCode: "248", routeName: "Bornova - Ege Üniv.", loadFactor: 95, recommendation: "INCREASE", currentTrips: 58, suggestedTrips: 70, tripChange: 12, costImpact: 35000, priority: "HIGH" },
    { routeCode: "342", routeName: "Üçyol - Buca Koop", loadFactor: 40, recommendation: "DECREASE", currentTrips: 55, suggestedTrips: 40, tripChange: -15, costImpact: -42000, priority: "HIGH" },
    { routeCode: "604", routeName: "Konak - Bornova", loadFactor: 82, recommendation: "MAINTAIN", currentTrips: 82, suggestedTrips: 82, tripChange: 0, costImpact: 0, priority: "LOW" },
    { routeCode: "315", routeName: "Alsancak - K.yaka İskele", loadFactor: 55, recommendation: "DECREASE", currentTrips: 65, suggestedTrips: 60, tripChange: -5, costImpact: -15000, priority: "LOW" },
    { routeCode: "421", routeName: "Bostanlı - Çiğli Ataşehir", loadFactor: 78, recommendation: "OPTIMAL", currentTrips: 72, suggestedTrips: 72, tripChange: 0, costImpact: 0, priority: "LOW" }
];

window.transferHubsData = [
    { id: "h1", name: "Konak Aktarma Merkezi", type: "EXISTING", location: "Konak Meydanı", capacity: 50000, dailyPassengers: 45000, utilizationRate: 90, connectedRoutes: ["35", "102", "168", "604", "155"], facilities: ["Metro", "Vapur", "Tramvay"], score: 85, recommendation: "EXPAND" },
    { id: "h2", name: "Fahrettin Altay Aktarma", type: "EXISTING", location: "F.Altay Meydanı", capacity: 40000, dailyPassengers: 38000, utilizationRate: 95, connectedRoutes: ["285", "505", "10", "15"], facilities: ["Metro", "Tramvay"], score: 75, recommendation: "EXPAND" },
    { id: "h3", name: "Halkapınar Aktarma", type: "EXISTING", location: "Halkapınar", capacity: 60000, dailyPassengers: 42000, utilizationRate: 70, connectedRoutes: ["550", "302", "253"], facilities: ["Metro", "İZBAN", "Tramvay"], score: 92, recommendation: "MAINTAIN" },
    { id: "h4", name: "Bornova Metro", type: "EXISTING", location: "Bornova", capacity: 35000, dailyPassengers: 28000, utilizationRate: 80, connectedRoutes: ["604", "248", "612", "892"], facilities: ["Metro"], score: 88, recommendation: "MAINTAIN" },
    { id: "h5", name: "Şirinyer Aktarma", type: "EXISTING", location: "Buca", capacity: 30000, dailyPassengers: 29000, utilizationRate: 97, connectedRoutes: ["342", "168", "72"], facilities: ["İZBAN"], score: 65, recommendation: "EXPAND" },
    { id: "h6", name: "Bostanlı İskele", type: "EXISTING", location: "Karşıyaka", capacity: 25000, dailyPassengers: 15000, utilizationRate: 60, connectedRoutes: ["421", "285", "315"], facilities: ["Vapur", "Tramvay"], score: 95, recommendation: "MAINTAIN" },
    { id: "h7", name: "Bayraklı Şehir Hast.", type: "PROPOSED", location: "Bayraklı", capacity: 20000, dailyPassengers: 0, utilizationRate: 0, connectedRoutes: [], facilities: [], score: 85, recommendation: "NEW" },
    { id: "h8", name: "Buca Koop Meydan", type: "PROPOSED", location: "Buca", capacity: 15000, dailyPassengers: 0, utilizationRate: 0, connectedRoutes: [], facilities: [], score: 78, recommendation: "NEW" }
];

window.hubConnections = [
    { fromHub: "Konak", toHub: "Halkapınar", dailyTransfers: 15000, avgTransferTime: 8 },
    { fromHub: "F.Altay", toHub: "Konak", dailyTransfers: 12000, avgTransferTime: 12 },
    { fromHub: "Şirinyer", toHub: "Halkapınar", dailyTransfers: 10500, avgTransferTime: 15 },
    { fromHub: "Bornova", toHub: "Konak", dailyTransfers: 9800, avgTransferTime: 18 },
    { fromHub: "Bostanlı", toHub: "Konak", dailyTransfers: 8500, avgTransferTime: 20 }
];

function generateVehicleLocations() {
    return window.vehiclesData.map(v => ({
        vehicleId: v.id,
        plateNumber: v.plateNumber,
        routeCode: window.routesData[Math.floor(Math.random() * window.routesData.length)].routeCode,
        latitude: 38.4192 + (Math.random() - 0.5) * 0.1,
        longitude: 27.1287 + (Math.random() - 0.5) * 0.1,
        speed: Math.floor(Math.random() * 60),
        status: Math.random() > 0.7 ? "stopped" : (Math.random() > 0.2 ? "moving" : "idle"),
        passengerCount: Math.floor(Math.random() * 80),
        nextStop: "Gelecek Durak " + Math.floor(Math.random() * 10),
        isElectric: v.modelYear > 2020
    }));
}
window.getLiveVehicleLocations = generateVehicleLocations;

window.generateRecommendations = function () {
    const recommendations = [];
    let idCounter = 1;

    window.vehiclesData.forEach(v => {
        const daysSinceMaint = (new Date() - v.lastMaintenanceDate) / (1000 * 60 * 60 * 24);
        const kmSinceMaint = v.totalKm - v.lastMaintenanceKm;

        if (kmSinceMaint > 15000 || daysSinceMaint > 180) {
            recommendations.push({
                id: idCounter++,
                type: "MAINTENANCE",
                priority: kmSinceMaint > 20000 ? "KRİTİK" : "YÜKSEK",
                target: v.plateNumber,
                description: "Periyodik bakım zamanı geçti.",
                impact: `Bakımsız: ${Math.floor(kmSinceMaint)} km`
            });
        }
    });

    if (window.tripAnalysisData) {
        window.tripAnalysisData.forEach(t => {
            if (t.recommendation !== "MAINTAIN" && t.recommendation !== "OPTIMAL") {
                recommendations.push({
                    id: idCounter++,
                    type: "ROUTE",
                    priority: Math.abs(t.costImpact) > 30000 ? "YÜKSEK" : "ORTA",
                    target: `Hat ${t.routeCode}`,
                    description: t.recommendation === "INCREASE" ? "Sefer sayısı artırılmalı" : "Sefer sayısı azaltılmalı",
                    impact: `${Math.abs(t.tripChange)} sefer değişimi`
                });
            }
        });
    }

    window.fuelConsumptionData.forEach(f => {
        if (f.litersPer100Km > 45) {
            const v = window.vehiclesData.find(veh => veh.id === f.vehicleId);
            if (v) {
                recommendations.push({
                    id: idCounter++,
                    type: "EFFICIENCY",
                    priority: "ORTA",
                    target: v.plateNumber,
                    description: "Yakıt tüketimi çok yüksek.",
                    impact: `${f.litersPer100Km} L/100km`
                });
            }
        }
    });

    const pOrder = { "KRİTİK": 0, "YÜKSEK": 1, "ORTA": 2, "DÜŞÜK": 3 };
    return recommendations.sort((a, b) => pOrder[a.priority] - pOrder[b.priority]);
};
