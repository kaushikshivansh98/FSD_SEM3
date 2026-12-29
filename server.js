const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const serve = (file) => (req, res) => {
  fs.readFile(path.join(__dirname, 'views', file), 'utf8', (err, html) => {
    if (err) return res.status(500).send('Error loading page');
    res.type('html').send(html);
  });
};

app.get('/', serve('index.html'));
app.get('/about', serve('about.html'));
app.get('/contact', serve('contact.html'));

app.listen(3002, () => console.log('Server running on http://localhost:3002'));
