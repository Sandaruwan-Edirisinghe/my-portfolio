const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Serve static files (CSS, Images) from the 'public' folder
app.use(express.static('public'));

// Routes 
app.get('/', (req, res) => {
    res.render('home', { title: 'Home', page: 'home' });
});

app.get('/about', (req, res) => {
    res.render('about', { title: 'About Me', page: 'about' });
});

app.get('/projects', (req, res) => {
    res.render('projects', { title: 'Projects', page: 'projects' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact', page: 'contact' });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});