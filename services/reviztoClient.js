const axios = require("axios");
const https = require("https");
const { getToken } = require("./reviztoAuth");

const REVIZTO_API = "https://api.virginia.revizto.com:443";

const httpsAgent = new https.Agent({
  rejectUnauthorized: true,
  keepAlive: true,
});

async function callRevizto(endpoint, params) {
  if (!params) params = {};
  const token = await getToken();
  const url = REVIZTO_API + endpoint;

  console.log("CALLING:", url);
  console.log("PARAMS:", params);

  try {
    const response = await axios({
      method: "GET",
      url: url,
      httpsAgent: httpsAgent,
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json",
        "X-Forwarded-Proto": "https",
      },
      params: params,
      maxRedirects: 0,
    });
    return response;
  } catch (error) {
    console.log("REVIZTO API ERROR");
    if (error.response) {
      console.log("STATUS:", error.response.status);
      console.log("DATA:", error.response.data);
    } else {
      console.log("ERROR:", error.message);
    }
    throw error;
  }
}

module.exports = { callRevizto };
