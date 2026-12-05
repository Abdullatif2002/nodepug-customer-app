
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.set('view engine', 'pug');

// Movie data
let movies = [
    {
        id: '1588323375416',
        title: 'Star Wars: Episode IX - The Rise of Skywalker',
        year: 2019,
        director: 'J.J. Abrams'
    },
    {
        id: '158832339624',
        title: 'The Irishman',
        year: 2019,
        director: 'Martin Scorsese'
    },
    {
        id: '1588323412643',
        title: 'Harry Potter and the Sorcerers Stone',
        year: 2001,
        director: 'Chris Columbus'
    }
];

// Customer data for Exercise 10.2
let customers = [
    {
        id: '1588323375416',
        firstname: 'John',
        lastname: 'Johnson',
        email: 'john@johnson.com',
        phone: '8233243'
    },
    {
        id: '1588323375417',
        firstname: 'Mary',
        lastname: 'Smith',
        email: 'mary@smith.com',
        phone: '6654113'
    },
    {
        id: '1588323375418',
        firstname: 'Peter',
        lastname: 'North',
        email: 'peter@north.com',
        phone: '901176'
    }
];

// Movie routes
app.get('/', (req, res) => {
    res.redirect('/movies');
});

app.get('/movies', (req, res) => {
    res.render('movielist', { movies: movies });
});

app.get('/addmovie', (req, res) => {
    res.render('addmovie');
});

app.post('/addmovie', (req, res) => {
    const newMovie = {
        id: Date.now().toString(),
        title: req.body.title,
        director: req.body.director,
        year: req.body.year
    };

    movies.push(newMovie);
    res.redirect('/movies');
});

// Customer routes
app.get('/customers', (req, res) => {
    res.render('customerlist', { customers: customers });
});

app.get('/addcustomer', (req, res) => {
    res.render('addcustomer');
});

app.post('/addcustomer', (req, res) => {
    const newCustomer = {
        id: Date.now().toString(),
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        email: req.body.email,
        phone: req.body.phone
    };

    customers.push(newCustomer);
    res.redirect('/customers');
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}.`);
});
