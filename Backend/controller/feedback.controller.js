import Feedback from "../model/feedback.model.js";

export const takefeedback = async (req, res) => {
  try {
    const { fullname, email, message } = req.body;

    if (!fullname || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const createdFeedback = new Feedback({
      fullname,
      email,
      message,
    });

    await createdFeedback.save();

    res.status(201).json({
      message: "Feedback received successfully!",
      feedback: createdFeedback,
    });

  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
