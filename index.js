// Intentionally vulnerable demo code for GH-100 training. Do not deploy.
const express = require('express');
const _ = require('lodash');

const app = express();

// CodeQL: reflected cross-site scripting (user input written straight into HTML).
app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

// lodash 4.17.15 merge is vulnerable to prototype pollution (fixed in 4.17.19+).
app.get('/settings', (req, res) => {
  const settings = _.merge({}, JSON.parse(req.query.data || '{}'));
  res.json(settings);
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log('secure-app listening on http://localhost:3000'));
}
// test
