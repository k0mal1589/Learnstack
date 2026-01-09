import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    // ❌ remove unique for feedback forms
  },
  message: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;
