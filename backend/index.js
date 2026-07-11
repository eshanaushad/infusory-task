const dns = require("dns");
dns.setServers(["1.1.1.1"]);

const express = require('express')

const db = require('./config/db')
const cors = require('cors')
const router = require('./router/route')
const path = require("path");

const server = express()
server.use(cors())
server.use(express.json())
server.use(router)
server.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});