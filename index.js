const express = require('express')
const sdk = require('3x-ui');
const app = express()
const env = require('dotenv');
const cors = require('cors');

const allowedOrigins = [
    'https://218a26fddb.tapps.global/staging',
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
};

app.use(cors(corsOptions));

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
  console.log(`App listening on port ${port}`)
})
