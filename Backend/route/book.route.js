import express from "express";
import multer from "multer";
import { getBook } from "../controller/book.controller.js";
import { sendEmail } from "../controller/sendemail.js";
import Subscriber from "../model/subscribe.model.js";
import Book from "../model/book.model.js";

const router = express.Router();


/* ================= GET BOOKS ================= */
router.get("/", getBook);




/* ================= MULTER SETUP ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "pdf") cb(null, "pdfs/");
    else if (file.fieldname === "image") cb(null, "images/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ================= ADMIN CHECK ================= */

const ADMIN_EMAIL = "swaraj.komal06@gmail.com";

const isAdmin = (req, res, next) => {
  const email = req.headers["x-admin-email"]; // ✅ FIX

  if (email !== ADMIN_EMAIL) {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};


/* ================= ADD BOOK ================= */
router.post(
  "/add",
  upload.fields([
    { name: "pdf", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  isAdmin,
  async (req, res) => {
    try {
      const { title, category, price } = req.body;

      if (!req.files?.pdf || !req.files?.image) {
        return res.status(400).json({ message: "PDF & Image required" });
      }

      const pdfFile = req.files.pdf[0].filename;
      const imageFile = req.files.image[0].filename;

      const book = await Book.create({
        title,
        category,
        price,
        pdf: pdfFile,
        image: imageFile,
      });

      /* 📧 Notify subscribers */
      const subscribers = await Subscriber.find();
      for (const sub of subscribers) {
        await sendEmail(
          sub.mail,
          "📚 New Book Added!",
          `A new book "${book.title}" has been added to LearnStack.`
        );
      }

      res.status(201).json({
        message: "Book added successfully & emails sent",
        book,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error adding book" });
    }
  }
);

export default router;
