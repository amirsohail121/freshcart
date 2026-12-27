import mongoose from "mongoose";

async function connectMongo() {
  // your one line here: await mongoose.connect(...)
  await mongoose.connect(process.env.MONGODB_URI);
}

export default connectMongo;
