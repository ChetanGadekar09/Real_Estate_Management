import { Router } from "express";
import pool from "../db";

const router = Router();

/* -----------------------------
   GET PROPERTIES (PUBLIC)
------------------------------ */
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM properties ORDER BY created_at DESC"
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("Fetch properties error:", err);
    res.status(500).json({ success: false });
  }
});

/* -----------------------------
   ADD PROPERTY (ADMIN)
------------------------------ */
router.post("/", async (req, res) => {
  try {
    const {
      title,
      location,
      price,
      bhk,
      area,
      description,
      image_url
    } = req.body;

    await pool.query(
      `INSERT INTO properties
       (title, location, price, bhk, area, description, image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [title, location, price, bhk, area, description, image_url]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Add property error:", err);
    res.status(500).json({ success: false });
  }
});

/* -----------------------------
   UPDATE PROPERTY (ADMIN)
------------------------------ */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      location,
      price,
      bhk,
      area,
      description,
      image_url
    } = req.body;

    await pool.query(
      `UPDATE properties SET
        title=$1,
        location=$2,
        price=$3,
        bhk=$4,
        area=$5,
        description=$6,
        image_url=$7
       WHERE id=$8`,
      [title, location, price, bhk, area, description, image_url, id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Update property error:", err);
    res.status(500).json({ success: false });
  }
});

/* -----------------------------
   DELETE PROPERTY (ADMIN) ✅
------------------------------ */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM properties WHERE id = $1",
      [id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Delete property error:", err);
    res.status(500).json({ success: false });
  }
});

export default router;
