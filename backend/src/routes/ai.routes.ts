import { Router } from "express";

const router = Router();

/* ---------------------------------------
   🏠 PROPERTY DESCRIPTION (DEMO MODE)
---------------------------------------- */
router.post("/generate-description", async (req, res) => {
  const { title, location, bhk, area, price } = req.body;

  if (!title || !location) {
    return res.status(400).json({ success: false });
  }

  // ✅ DEMO / LOCAL GENERATOR (NO AI API)
  const description = `
This ${bhk || ""} property located in ${location} offers a perfect blend
of comfort and modern living. Priced at ₹${price || "attractive value"},
the home spans approximately ${area || "a spacious layout"} sq ft,
making it suitable for families and long-term investors.
`;

  res.json({
    success: true,
    description: description.trim()
  });
});

/* ---------------------------------------
   🧠 ENQUIRY AI ANALYSIS (HUGGING FACE)
---------------------------------------- */
router.post("/enquiry-summary", async (req, res) => {
  try {
    const { enquiries } = req.body;

    if (!enquiries || enquiries.length === 0) {
      return res.json({ success: false });
    }

    const results = [];

    for (const e of enquiries) {
      const prompt = `
You are a real estate sales assistant.

Analyze the enquiry below and summarize:
- customer intent
- urgency (High / Medium / Low)
- recommended follow-up

Name: ${e.name}
Property: ${e.property_title}
Message: ${e.message}
`;

      try {
        const response = await fetch(
          "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.HF_API_KEY}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              inputs: prompt,
              parameters: { max_length: 120, min_length: 40 }
            })
          }
        );

        const data = await response.json();

        results.push({
          id: e.id,
          summary: data?.[0]?.summary_text || "AI analysis unavailable."
        });

      } catch {
        results.push({
          id: e.id,
          summary: "AI analysis failed."
        });
      }
    }

    res.json({ success: true, summaries: results });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

export default router;
