const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");

const PROJECT_ID = 762541;

router.get("/", async (req, res) => {
  try {
    const response = await callRevizto("/v5/models", {
      project_id: PROJECT_ID,
    });
    res.json(response.data);
  } catch (error) {
    console.log("MODELS ERROR");
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
