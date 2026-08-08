const express = require("express");

const {
  generateInterviewQuestions,
  evaluateInterview,
} = require("../controllers/aiController");

const router = express.Router();

router.post(
  "/generate-questions",
  generateInterviewQuestions
);

router.post(
  "/evaluate-interview",
  evaluateInterview
);

module.exports = router;