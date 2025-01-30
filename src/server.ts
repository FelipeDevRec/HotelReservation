import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./routes";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI as string;

app.use("/api", router);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("🚀 Conectado ao MongoDB");
    app.listen(PORT, () =>
      console.log(`✅ Servidor rodando em http://localhost:${PORT}`)
    );
  })
  .catch((error) => console.error("Erro ao conectar ao MongoDB:", error));
