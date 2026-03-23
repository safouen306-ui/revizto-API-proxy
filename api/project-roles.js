const express = require("express");
const router = express.Router();
const { callRevizto } = require("../services/reviztoClient");
const { PROJECT_ID_SECONDARY } = require("../config");

router.get("/", async (req, res) => {
  try {
    const response = await callRevizto(`/v5/projects/${PROJECT_ID_SECONDARY}/users`);

    // Garde défensive : s'assurer que response.data.data est bien un tableau
    const rawData = response.data?.data ?? response.data ?? [];
    const users = Array.isArray(rawData) ? rawData : [];

    if (!Array.isArray(rawData)) {
      console.log("⚠️ ROLES: format inattendu →", JSON.stringify(response.data).slice(0, 200));
    }

    const usersWithRoles = users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || user.project_role || "unknown",
    }));

    res.json({
      total: usersWithRoles.length,
      data: usersWithRoles,
    });
  } catch (error) {
    console.log("ROLES ERROR");
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

module.exports = router;
