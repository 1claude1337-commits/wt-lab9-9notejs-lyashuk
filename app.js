const http = require("http");
const fs = require("fs");
const { getPlayersCount, getActivePlayersCount } = require("./utils");

const players = JSON.parse(
  fs.readFileSync("./data/players.json", "utf-8")
);

console.log("Всего игроков:", getPlayersCount(players));
console.log("Активных игроков:", getActivePlayersCount(players));

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/api/players") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(players));
    return;
  }

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Сервер Node.js работает!");
    return;
  }

  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(
    JSON.stringify({
      error: "Маршрут не найден"
    })
  );
});

const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Сервер запущен на порту ${port}`);
});