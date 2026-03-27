export default function handler(req, res) {
  res.status(200).json({
    name: "Biba API",
    endpoints: ["/api/biba"],
    status: "active",
    documentation: "GET /api/biba - получить случайный размер бибы"
  });
}