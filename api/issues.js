const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");
const { PROJECT_ID_MAIN } = require("../config");

router.get("/", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;

    const response = await callRevizto("/v5/issues", {
      project_id: PROJECT_ID_MAIN,
      limit,
      page,
    });

    // Avertissement si pagination nécessaire
    const total = response.data?.total;
    const fetched = response.data?.data?.length ?? 0;
    if (total && fetched < total) {
      console.log(
        `⚠️ Pagination: ${fetched}/${total} issues récupérées. Utiliser ?page=2, ?page=3...`
      );
    }

    res.json(response.data);
  } catch (error) {
    console.log("ISSUES ERROR");
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
