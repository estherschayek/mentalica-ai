/**
 * Mentalica Marketing API Server
 * Temporary access code verification before public launch.
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const verifyRoutes = require('./routes/verifyRoutes');

const app = express();
const PORT = process.env.PORT || 4003;

app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
app.use(express.json());

app.use('/api/marketing/verify', verifyRoutes);

app.get('/health', (req, res) => {
  res.status(200).send('ok');
});

app.listen(PORT, () => {
  console.log(`Marketing API server listening on port ${PORT}`);
});
