import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";

import { resolve } from "node:path";
import booksRoutes from "./routes/booksRoutes";



const app = express();
const PORT = Number(process.env.PORT || 3000);

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";


app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use("/api/books", booksRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "MyLibrary API is running" });
});

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});


if (process.env.NODE_ENV === "production") {
  const clientPath = resolve("../client/dist");

  app.use(express.static(clientPath));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(resolve(clientPath, "index.html"));
  });
}



app.use(
  (error: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      return next(error);
    }

    if (error instanceof SyntaxError && "body" in error) {
      res.status(400).json({ message: "Invalid JSON" });
      return;
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});