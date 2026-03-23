const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");
const { PROJECT_ID_MAIN } = require("../config");

router.get("/", async (req, res) => {
  try {
    const response = await callRevizto("/v5/projects");

    const project = response.data.data.find((p) => p.id === PROJECT_ID_MAIN);

    res.json(project || { message: "Project not found", project_id: PROJECT_ID_MAIN });
  } catch (error) {
    console.log("PROJECT ERROR");
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
