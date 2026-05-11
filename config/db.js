const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("-=================>", process.env.MONGO_URI)
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected!!!!!");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

// const { MongoClient } = require("mongodb");
// const uri = process.env.MONGO_URI;
// const client = new MongoClient(uri);
// const dbname = "todo";

// async function connectDB() {
//   try {
//     await client.connect();
//     console.log("MongoDB Connected!!!!!");
//     return client.db(dbname);
//   } catch (error) {
//     console.error("MongoDB connection error:", error);
//     throw error;
//   }
// }

// module.exports = {
//   connectDB,
// };




module.exports = connectDB;