import "dotenv/config";
import express from "express";
import cors from "cors";
import { configure } from "console-separator";
import { router } from "./routers/index.js";
import { connectDB } from "./database/index.js";

configure({
  char: "-", // character to repeat
  color: "magenta", // red, green, yellow, blue, magenta, cyan, white
});

await connectDB();

const app = express();

//Middlewares
app.use(cors());
app.use(express.json());

// routers
app.use(router);

app.listen(3000, () => {
  console.alog("Server on http://localhost:3000");
});
