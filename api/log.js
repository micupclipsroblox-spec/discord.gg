export default async function handler(req, res) {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  const data = {
    ip,
    userAgent: req.headers["user-agent"] || "Unknown",
    time: new Date().toISOString()
  };

  await fetch(process.env.https://discord.com/api/webhooks/1503565430365753435/OfrhmDWyM4N4wr0nTbJNQiDRzRDDkWdu93zXPAl1qXzFTlcRWhhQvUVkYd64707_9OPN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content:
        `New visitor\n` +
        `IP: ${data.ip}\n` +
        `User-Agent: ${data.userAgent}\n` +
        `Time: ${data.time}`
    })
  });

  res.writeHead(302, {
    Location: "https://discord.gg/38HBX4qFJ"
  });

  res.end();
}
