const http = require("http");

function getStatus() {
  return "Node.js CI/CD app is running";
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(getStatus());
});

if (require.main === module) {
  server.listen(3000, () => {
    console.log("App running at http://localhost:3000");
  });
}

module.exports = { getStatus };