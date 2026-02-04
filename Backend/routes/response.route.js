import express from "express";
import Response from "../models/response.model.js"

const router = express.Router();
console.log("Response model:", Response);

router.get('/responses/:formId', async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId }).sort({ createdAt: -1 });
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
