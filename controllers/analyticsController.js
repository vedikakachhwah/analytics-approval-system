const db = require("../config/db");

// GET all analytics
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

// UPDATE analytics
exports.updateAnalytics = (req, res) => {
    const id = req.params.id;
    const { compliance_score, trend_score } = req.body;

    const sql = `
        UPDATE analytics
        SET compliance_score = ?, trend_score = ?
        WHERE id = ?
    `;

    db.query(sql, [compliance_score, trend_score, id], (err) => {
        if (err) {
            return res.status(500).json({
                message: "Update Failed"
            });
        }

        res.json({
            status: "success",
            message: "Analytics updated successfully"
        });
    });
};

// APPROVE analytics
exports.approveAnalytics = (req, res) => {
    const id = req.params.id;

    // Update status
    db.query(
        "UPDATE analytics SET status='Approved' WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Approval Failed"
                });
            }

            // Save audit log
            db.query(
                `INSERT INTO audit_logs
                (analytics_id, action, old_status, new_status)
                VALUES (?, 'Approved', 'Pending', 'Approved')`,
                [id],
                (err2) => {
                    if (err2) {
                        return res.status(500).json({
                            message: "Audit Log Failed"
                        });
                    }

                    res.json({
                        status: "success",
                        message: "Analytics approved successfully"
                    });
                }
            );
        }
    );
};