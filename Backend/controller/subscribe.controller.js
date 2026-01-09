import Subscriber from "../model/subscribe.model.js";
import { sendEmail } from "./sendemail.js";

export const subscribeUser = async (req, res) => {
  try {
    const { mail } = req.body;
    console.log("Received mail:", mail);

    if (!mail) {
      return res.status(400).json({ message: "Email is required" });
    }

    const exists = await Subscriber.findOne({ mail });
    if (exists) {
      return res.status(409).json({ message: "Already subscribed" });
    }

    const newSubscriber = await Subscriber.create({ mail });
    console.log("New subscriber created:", newSubscriber);

    await sendEmail(
      mail,
      "Welcome to LearnStack 🎉",
      "You will now receive updates whenever new books are added."
    );

    res.status(201).json({
      message: "Subscribed successfully",
      subscriber: newSubscriber,
    });
  } catch (err) {
    console.error("Subscribe error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
