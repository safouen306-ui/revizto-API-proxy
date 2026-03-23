const axios = require("axios");

// variables internes
let accessToken = null;
let tokenTime = null;

// config
const REVIZTO_API = "https://api.virginia.revizto.com:443";
const TOKEN_DURATION = 50 * 60 * 1000; // 50 minutes

// 🔄 générer un nouveau token
async function generateToken() {
  try {
    console.log("🔄 Generating Revizto token...");

    const url = `${REVIZTO_API}/v5/oauth2?code=${process.env.REVIZTO_ACCESS_CODE}`;

    const response = await axios.get(url);

    accessToken = response.data.access_token;
    tokenTime = Date.now();

    console.log("✅ Token generated successfully");

    return accessToken;
  } catch (error) {
    console.log("❌ AUTH ERROR");

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    } else {
      console.log(error.message);
    }

    throw error;
  }
}

// 🔑 fonction principale (appelée partout)
async function getToken() {
  // si token encore valide → on le garde
  if (accessToken && Date.now() - tokenTime < TOKEN_DURATION) {
    return accessToken;
  }

  // sinon → on en génère un nouveau
  return await generateToken();
}

// export UNIQUE
module.exports = {
  getToken,
};
