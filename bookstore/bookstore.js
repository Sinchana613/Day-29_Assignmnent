import mongoose from "mongoose";

async function connectDB() {
  await mongoose.connect("mongodb://127.0.0.1:27017/bookstoreDB");
  console.log("Connected to MongoDB");
}

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);

async function run() {
  await connectDB();

  // Add a book
  const book = new Book({ title: "Node.js Basics", author: "John Doe", price: 499 });
  await book.save();
  console.log("Book Added:", book);

  // List all books
  console.log("All Books:", await Book.find());

  // Find a book by title
  console.log(" Found:", await Book.findOne({ title: "Node.js Basics" }));

  // Update price
  console.log(" Updated:", await Book.findOneAndUpdate(
    { title: "Node.js Basics" }, { price: 599 }, { new: true }
  ));

  mongoose.connection.close();
}

run();
