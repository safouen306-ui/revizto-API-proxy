const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");
const { PROJECT_ID_SECONDARY } = require("../config");

router.get("/", async (req, res) => {
  try {
    const response = await callRevizto(`/v5/projects/${PROJECT_ID_SECONDARY}/sheets`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
