const express = require("express");
const router = express();
const index = require("./router/index.js");
const youtube = require("./router/youtube.js");
const port = Number(process.env.PORT) || 3004;
const host = process.env.HOST || "127.0.0.1";

router.enable("trust proxy");
router.set("json spaces", 2);

router.use("/", index);
router.use("/youtube", youtube);

router.listen(port, host, async() => {
    console.log(`Active Server on ${host}:${port}`);
});

module.exports = router;