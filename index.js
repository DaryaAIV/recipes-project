const express = require('express');
const morgan = require('morgan');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const port = 3000;

app.use(express.json());

app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send("Recipes API is up and running!");
});

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});