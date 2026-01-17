require('dotenv').config();
const express = require('express');
const path = require('path');
const mainRoutes = require('./routes/mainRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use('/assets', express.static(path.join(__dirname, 'public/assets')));

app.use('/', mainRoutes);

app.use((req, res) => {
    res.status(404).send('<h1>404 - Sayfa Bulunamadı</h1><p>Aradığınız sayfa mevcut değil.</p>');
});

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
});
