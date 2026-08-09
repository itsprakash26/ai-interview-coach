const Interview = require("../models/Interview");

const getMyInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      interviews,
    });
  } catch (error) {
    console.error("❌ FETCH INTERVIEWS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch interviews",
    });
  }
};

const getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    res.status(200).json({
      success: true,
      interview,
    });
  } catch (error) {
    console.error("❌ FETCH INTERVIEW ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch interview",
    });
  }
};

module.exports = {
  getMyInterviews,
  getInterviewById,
};