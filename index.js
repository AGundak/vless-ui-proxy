const express = require('express')
const sdk = require('3x-ui');
const app = express()
const env = require('dotenv');

const port = 3000

env.config();

const deUrl = `http://${process.env.USERNAME}:${process.env.PASSWORD}@${process.env.PANEL_IP}:${process.env.PANEL_PORT}/${process.env.BASE_URL}`
const nlUrl = `http://${process.env.NL_USERNAME}:${process.env.NL_PASSWORD}@${process.env.NL_PANEL_IP}:${process.env.NL_PANEL_PORT}/${process.env.NL_BASE_URL}`

const api = {
  de: new sdk.XuiApi(deUrl),
  nl: new sdk.XuiApi(nlUrl),
};

app.get('/api/de/client/:id', (req, res) => {
  api.de.getClient(req.params.id).then((r) => {
      res.json(r);
  });
});

app.get('/api/nl/client/:id', (req, res) => {
  api.nl.getClient(req.params.id).then((r) => {
    res.json(r)
  });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
