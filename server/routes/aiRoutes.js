const express = require("express");

const {
  generateInterviewQuestions,
  evaluateInterview,
} = require("../controllers/aiController");

const {
  getMyInterviews,
} = require("../controllers/interviewController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/generate-questions",
  generateInterviewQuestions
);

router.post(
  "/evaluate-interview",
  protect,
  evaluateInterview
);
router.get(
  "/my-interviews",
  protect,
  getMyInterviews
);

module.exports = router;