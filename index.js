const superstatic = require('superstatic');

const options = {
    host: "127.0.0.1",
    port: 5004,
}

const config = {
    "public": "public",
    "ignore": [
        "firebase.json",
        "**/.*",
        "**/node_modules/**"
    ],
    "site": "demo-project"
}

const server = superstatic.server({
    debug: false,
    port: options.port,
    hostname: options.host,
    config: config,
    compression: true,
    cwd: process.cwd() || undefined,
}).listen(() => {
    const siteName = config.target || config.site;
    const label = siteName ? "hosting[" + siteName + "]" : "hosting";
    if (config.public && config.public !== ".") {
        console.log("BULLET", label, "Serving hosting files from: " + config.public);
    }
    console.log("SUCCESS", label, "Local server: " + "http://" + options.host + ":" + options.port);
});

server.on("error", (err) => {
    console.log("DEBUG", `Error from superstatic server: ${err.stack || ""}`);
    throw new Error(`An error occurred while starting the hosting development server:\n\n${err.message}`);
});