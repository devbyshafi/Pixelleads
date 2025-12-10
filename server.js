/* server.js — Next.js 16 on Namecheap cPanel (Passenger)
   - Works at root domain (pixelleads.store)
   - Uses Node's HTTP server so Passenger can bind the provided PORT
*/

const http = require("http");
const next = require("next");

const port = process.env.PORT || 3000;
const dev = false; // ensure production server
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer(async (req, res) => {
    try {
      // Optional: force HTTPS if your SSL is active
      // if (req.headers["x-forwarded-proto"] !== "https") {
      //   res.writeHead(301, { Location: "https://" + req.headers.host + req.url });
      //   return res.end();
      // }

      // Lightweight health check without touching Next (faster cold start)
      if (req.url === "/healthz" || req.url === "/health") {
        res.setHeader("Content-Type", "application/json");
        res.writeHead(200);
        res.end(JSON.stringify({ ok: true, ts: Date.now() }));
        return;
      }

      return handle(req, res);
    } catch (err) {
      console.error("Server error:", err);
      res.statusCode = 500;
      res.end("Internal Server Error");
    }
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Next.js server running on port ${port}`);
  });
});
