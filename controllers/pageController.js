const path = require('path');

exports.getIndex = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
};

exports.getLogin = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/login.html'));
};

exports.getFleet = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/fleet.html'));
};

exports.getRoutes = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/routes.html'));
};

exports.getElectric = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/electric.html'));
};

exports.getTrips = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/trips.html'));
};

exports.getMaintenance = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/maintenance.html'));
};

exports.getCosts = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/costs.html'));
};

exports.getTransfers = (req, res) => {
    res.sendFile(path.join(__dirname, '../public/transfers.html'));
};
