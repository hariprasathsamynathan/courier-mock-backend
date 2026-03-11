const express = require("express");
const db = require("./config/db"); // DB import

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("🚚 Courier Mock API Running...");
});

// Get all couriers
app.get("/couriers", (req, res) => {
  const sql = "SELECT * FROM couriers";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "DB error", details: err });
    }
    res.json(results);
  });
});

// Add a courier
app.post("/courier/add", (req, res) => {
  const { tracking_id, sender_name, receiver_name, from_location, to_location, current_status } = req.body;

  const sql = `INSERT INTO couriers 
  (tracking_id, sender_name, receiver_name, from_location, to_location, current_status) 
  VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [tracking_id, sender_name, receiver_name, from_location, to_location, current_status],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Insert Error", details: err });
      }
      res.json({ message: "Courier Added Successfully", id: result.insertId });
    }
  );
});


app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
const courierRoutes = require('./routes/courierRoutes');
app.use('/courier', courierRoutes);
