import sharp from "sharp";
import { readFile } from "node:fs/promises";

const icon = await readFile("public/icon.svg");
const og = await readFile("scripts/og.svg");

await Promise.all([
  sharp(icon).resize(192, 192).png().toFile("public/icon-192.png"),
  sharp(icon).resize(512, 512).png().toFile("public/icon-512.png"),
  sharp(og).resize(1200, 630).png().toFile("public/og.png"),
]);

console.log("Assets generated in /public");
