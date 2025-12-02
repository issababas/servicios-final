import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("No existe MONGO_URI en el archivo .env");
    }

    await mongoose.connect(uri, {
      dbName: "Smartcity",
    });

    console.log("MongoDB conectado correctamente.");
  } catch (err) {
    console.error("Error al conectar a MongoDB:", err);
    process.exit(1);
  }
};
