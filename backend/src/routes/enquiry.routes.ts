import { Router } from "express";
import pool from "../db";

const router = Router();

/* -----------------------------
   ADD ENQUIRY (PUBLIC)
------------------------------ */
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message, property_title } = req.body;

    await pool.query(
      `INSERT INTO enquiries (name, email, phone, message, property_title)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, phone, message, property_title]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Add enquiry error:", err);
    res.status(500).json({ success: false });
  }
});

/* -----------------------------
   GET ENQUIRIES (ADMIN)
------------------------------ */
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM enquiries ORDER BY created_at DESC"
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("Fetch enquiries error:", err);
    res.status(500).json({ success: false });
  }
});

/* -----------------------------
   DELETE ENQUIRY (ADMIN)
------------------------------ */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM enquiries WHERE id = $1",
      [id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Delete enquiry error:", err);
    res.status(500).json({ success: false });
  }
});

export default router;
