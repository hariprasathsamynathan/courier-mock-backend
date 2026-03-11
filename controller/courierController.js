const db = require("../config/db");

exports.addCourier = (req, res) => {
    const data = req.body;

    const query = `INSERT INTO couriers 
    (tracking_id, sender_name, receiver_name, from_location, to_location, current_status)
    VALUES (?, ?, ?, ?, ?, ?)`;

    db.query(query, [
        data.tracking_id,
        data.sender_name,
        data.receiver_name,
        data.from_location,
        data.to_location,
        data.current_status
    ], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err });
        }
        res.json({ message: "Courier Added Successfully", id: result.insertId });
    });
};
