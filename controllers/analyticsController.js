const db = require("../config/db");

exports.getAnalytics = (req, res) => {

    const sql = "SELECT * FROM analytics";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            status: "success",
            data: result
        });

    });

};