const dashboardService = require("./recruiter.dashboard.service");

exports.getDashboard = async (req, res) => {
  try {
    const minATS = Number(req.query.minATS) || 60;

    const data = await dashboardService.getRecruiterDashboard(
      req.user.id,
      minATS
    );

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
