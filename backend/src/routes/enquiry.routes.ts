import { Router } from "express";
import pool from "../db";

const router = Router();

/* ADD ENQUIRY (PUBLIC) */
router.post("/", async (req, res) => {
  const { name, email, phone, message, property_title } = req.body;

  await pool.query(
    `INSERT INTO enquiries (name, email, phone, message, property_title)
     VALUES ($1,$2,$3,$4,$5)`,
    [name, email, phone, message, property_title]
  );

  res.json({ success: true });
});


/* GET ENQUIRIES (ADMIN) */
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM enquiries ORDER BY created_at DESC"
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

export default router;
