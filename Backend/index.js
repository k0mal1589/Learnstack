import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import feedbackRoute from "./route/feedback.route.js";
import subscribeRoute from "./route/subscribe.route.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/pdfs", express.static("pdfs"));
app.use("/images", express.static("images"));



const PORT = process.env.PORT || 4000;

const URI = process.env.MongoDBURI;

// connect to mongoDB
try {
    mongoose.connect(URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
    console.log("Connected to mongoDB");
} catch (error) {
    console.log("Error: ", error);
}

// defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);
app.use("/api", feedbackRoute);
app.use("/subscribe", subscribeRoute);

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});