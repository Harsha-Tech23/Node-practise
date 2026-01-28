const http = require("http");
const path = require("path");
const os = require("os");
const fs = require("fs");
const EventEmitter = require("events");
const url = require("url");


const myEmitter = new EventEmitter();

myEmitter.on("pageVisited", (pageName) => {
  console.log("Event triggered: pageVisited ->", pageName);
});

const server = http.createServer((req, res) => {

  console.log("Requested URL:", req.url);

  if (req.url === "/") {
    res.end("Home Page");
  }

  else if (req.url === "/user") {
    const user = {
      name: "Harsha",
      level: "Beginner"
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  }

  else if (req.url === "/path") {
    const filePath = path.join(__dirname, "data", "user.json");
    res.end(filePath);
  }

  else if (req.url === "/os") {
    const systemInfo = {
      platform: os.platform(),
      architecture: os.arch()
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(systemInfo));
  }

  else if (req.url === "/file") {
    fs.readFile("data.txt", "utf8", (err, data) => {
      if (err) {
        res.end("Error reading file");
      } else {
        res.end(data);
      }
    });
  }

  else if (req.url === "/write") {
    fs.writeFile("output.txt", "This text was written by Node.js", (err) => {
      if (err) {
        res.end("Error writing file");
      } else {
        res.end("File written successfully");
      }
    });
  }

  else if (req.url === "/event") {
    myEmitter.emit("pageVisited", "/event");
    res.end("Event triggered successfully");
  }

  else if (req.url.startsWith("/hello")) {

  const parsedUrl = url.parse(req.url, true);
  const name = parsedUrl.query.name || "Guest";

  res.end("Hello " + name);
}


  else {
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});








