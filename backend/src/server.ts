import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import propertyRoutes from "./routes/property.routes";2
import enquiryRoutes from "./routes/enquiry.routes";
import adminRoutes from "./routes/admin.routes";
import aiRoutes from "./routes/ai.routes";   // ✅ NEW

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/* TEST ROUTE */
app.get("/", (_req, res) => {
  res.send("Backend running");
});

/* ROUTES */
app.use("/api/properties", propertyRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ai", aiRoutes);               // ✅ NEW

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
