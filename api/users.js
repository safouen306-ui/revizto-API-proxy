const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");
const { PROJECT_ID_MAIN } = require("../config");

router.get("/", async (req, res) => {
  try {
    const response = await callRevizto("/v5/projects/users", {
      project_id: PROJECT_ID_MAIN,
    });

    res.json(response.data);
  } catch (error) {
    console.log("USERS ERROR");
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
