const express = require('express');
const cors = require('cors');
const app = express();

const { quotes } = require('./data');
const { getRandomElement } = require('./utils');

app.use(cors());
app.use(express.static('public'));

app.get(/api/quotes/random, (req, res, next) => {
  res.send(getRandomElement(quotes));
});

app.get('/api/quotes', (req, res, next) => {
  if (req.query.person) {
    const filteredQuotes = quotes.filter(quote => quote.person === req.query.person);
    res.send({ quotes: filteredQuotes });
  } else {
    res.send({ quotes: [] });
}
});

app.post('/api/quotes', (req, res, next) => {
  const person = req.query.person;
  const quote = req.query.quote;
  if (person && quote){
    const newQuote = { quote, person };
    quotes.push(newQuote);
    res.send(newQuote);
  } else {
    res.status(400).send();
  }
});

// export app for use in main.js and for testing
module.exports = {
  app
};

