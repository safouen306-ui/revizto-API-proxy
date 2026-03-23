// Ce fichier est conservé pour usage futur (persistence des tokens sur disque).
// Actuellement non utilisé — les tokens sont gérés en mémoire dans reviztoAuth.js.
// Pour activer : importer getTokenState depuis reviztoAuth.js et appeler saveTokens() après chaque refresh.

const fs = require("fs");
const path = require("path");

function saveTokens(accessToken, tokenTime) {
  fs.writeFileSync(
    path.join(__dirname, "../tokens.json"),
    JSON.stringify({ accessToken, tokenTime, savedAt: Date.now() })
  );
}

module.exports = { saveTokens };

