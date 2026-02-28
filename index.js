const http = require("http");
const Server = http.createServer((req, res) => {
  res.write("server Running");
  res.end();
});
Server.listen(5000, () => {
  console.log("Server is started on port 5000");
});
