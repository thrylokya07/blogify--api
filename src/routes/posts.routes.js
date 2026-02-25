import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "All blog posts fetched successfully",
    data: []
  });
});

export default router;