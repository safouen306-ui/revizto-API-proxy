const express = require("express")
const router = express.Router()
const { callRevizto } = require("../services/reviztoClient")

router.get("/", async (req, res) => {
  try {

    const response = await callRevizto("/v5/user/licenses")

    res.json(response.data)

  } catch (error) {
    res.status(500).json(error.response?.data || error.message)
  }
})

module.exports = router