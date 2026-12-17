// Serves Rohan's prototype (courseindex.html at the repo root) at /prototype.
import { mkdirSync, copyFileSync } from "node:fs";

mkdirSync("public/prototype", { recursive: true });
copyFileSync("courseindex.html", "public/prototype/index.html");
