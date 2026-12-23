import express from "express";
import "dotenv/config";
import cors from "cors";
import getOpenApiResponse from "./utils/openai.js";
import connectDB from "./utils/mongo.js";
import  chatRouter from "./router/chat.js";
import userAuth from "./router/userRouter.js";
import cookieParser from "cookie-parser";
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin : "https://alpha-gpt-backend.onrender.com",
  credentials : true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth" ,userAuth);
app.use("/api" , chatRouter);


app.post("/test", async (req, res) => {
  try {
    const response = await getOpenApiResponse(req.body.message);
    res.status(200).json({ response });
  } catch (error) {
    res
      .status(500)
      .json({ error: "An error occurred while processing the request." });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
  connectDB();
});
