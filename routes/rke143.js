const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {

    const { name, code } = req.body;

    if (name === "rke" && code === 143) {

        res.json({
            message: "Correct credentials"
        });

    } else {

        res.json({
            message: "Invalid credentials"
        });

    }

});

module.exports = router;