const express = require("express");
const _birthRoute = require("./medchain")
const router = new express.Router();
/**
 * Primary app routes.
 */
router.use("/medchain", _birthRoute);

module.exports = router;
