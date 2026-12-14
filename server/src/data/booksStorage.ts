import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import type { Book } from "../../../shared/types";


const seedPath = resolve("src/data/books.json");
const filePath = resolve(process.env.BOOKS_FILE || (process.env.NODE_ENV === "production" ? "/data/books.json" : "src/data/books.json"));
if (!existsSync(filePath) && filePath !== seedPath) {
  mkdirSync(dirname(filePath), { recursive: true });
  copyFileSync(seedPath, filePath);
}



export function readBooks(): Book[] {
  const data = readFileSync(filePath, "utf-8");

  return JSON.parse(data);
}

export function writeToBooks(listOfBooks: Book[]): void {
  writeFileSync(filePath, JSON.stringify(listOfBooks), "utf-8");
}