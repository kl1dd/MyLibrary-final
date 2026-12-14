import express from "express";
import type { Request, Response, NextFunction } from "express";

import booksRoutes from "./routes/booksRoutes";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/books", booksRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "MyLibrary API is running" });
});

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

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