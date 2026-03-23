const express = require("express");
require("dotenv").config();
const cors = require("cors");

const { getToken } = require("./services/reviztoAuth");

const app = express();

app.use(cors());
app.use(express.json());

// --------------------
// ROOT TEST
// --------------------
app.get("/", (req, res) => {
  res.send("🚀 Revizto Proxy Running (Virginia + Auto Refresh)");
});

// --------------------
// ROUTES API
// --------------------
app.use("/api/issues", require("./api/issues"));
app.use("/api/project", require("./api/project"));
app.use("/api/users", require("./api/users"));
app.use("/api/models", require("./api/models"));
app.use("/api/sheets", require("./api/sheets"));
app.use("/api/licenses", require("./api/licenses"));
app.use("/api/me", require("./api/me"));
app.use("/api/project-roles", require("./api/project-roles"));

// --------------------
// DEBUG TEST
// --------------------
app.get("/api/test", (req, res) => {
  res.send("API OK ✅");
});

// --------------------
// AUTO REFRESH TOKEN (toutes les 45 min)
// --------------------
setInterval(async () => {
  try {
    console.log("♻️ Auto refresh token...");
    await getToken();
    console.log("✅ Token refreshed");
  } catch (error) {
    console.error("❌ Refresh failed:", error.message);
  }
}, 45 * 60 * 1000);

// --------------------
// START SERVER
// ⚠️  Sur un cloud (Railway, Render, Heroku...), le PORT est
//     injecté automatiquement via process.env.PORT.
//     Ne jamais hardcoder 3000 comme seule option.
// --------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", async () => {
  // "0.0.0.0" obligatoire sur cloud — sans ça le proxy ne peut pas atteindre le serveur
  console.log(`🚀 Server running on port ${PORT}`);

  if (!process.env.REVIZTO_ACCESS_CODE) {
    console.error(
      "❌ ERREUR: REVIZTO_ACCESS_CODE manquant dans les variables d'environnement !"
    );
    console.error("   → Ajoute cette variable dans le dashboard de ton cloud.");
    process.exit(1); // Arrêt propre plutôt qu'un crash silencieux
  }

  try {
    await getToken();
    console.log("✅ Initial token ready");
  } catch (error) {
    console.error("❌ Failed to initialize token:", error.message);
    if (error.response) {
      console.error("   Status:", error.response.status);
      console.error("   Data:", JSON.stringify(error.response.data));
    }
    // On ne quitte pas — le serveur reste up, le token sera retenté au prochain refresh
  }
});
