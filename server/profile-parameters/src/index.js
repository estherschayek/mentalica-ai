// Load .env first; db.js will read DATABASE_URL and TLS settings.
require("dotenv").config();

const { createApp } = require("./app");
const app = createApp();
const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
