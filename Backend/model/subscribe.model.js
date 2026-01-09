import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema({
  mail: {
    type: String,
    required: true,
    unique: true,
  },
});

const Subscriber = mongoose.model("Subscriber", subscriberSchema);
export default Subscriber;
