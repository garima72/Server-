
const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    if (req.url === "/style.css") {
        const cssPath = path.join(__dirname, "style.css");
        fs.readFile(cssPath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, {
                    "Content-Type": "text/plain"
                });
                res.end("CSS file error");
                return;
            }
            res.writeHead(200, {
                "Content-Type": "text/css"
            });
            res.end(data);
        });

        return;
    }
    let filePath = "";
    let statusCode = 200;

    if (req.url === "/home" || req.url === "/") {
        filePath = "home.html";
    }
    else if (req.url === "/about") {
        filePath = "about.html";
    }
    else if (req.url === "/contact") {
        filePath = "contact.html";
    }
    else {
        filePath = "404.html";
        statusCode = 404;
    }

    const fullPath = path.join(__dirname, filePath);
    fs.readFile(fullPath, "utf8", (err, data) => {

        if (err) {
            res.writeHead(500, {
                "Content-Type": "text/plain"
            });
            res.end("Internal Server Error");
            return;
        }

        res.writeHead(statusCode, {
            "Content-Type": "text/html"
        });

        res.end(data);
    });

});
// for starting the server
server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});
