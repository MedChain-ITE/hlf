const express = require("express");
const _birthController = require("../controllers/Birthcertificate");
// const multer = require('multer');
// const path = require('path');
const router = new express.Router();

router.get("/", async (req, res) => {
    res.send({
        message: "Medchain API is working"
    });
    console.log('test')
});

router.post("/create", _birthController.store);
router.get('/getAll', _birthController.index);
router.get('/certificate/', _birthController.show);

module.exports = router;
