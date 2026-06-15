import { PNG } from "pngjs";
import { writeFileSync } from "fs";

function createIcon(size, outputPath) {
  const png = new PNG({ width: size, height: size });
  const bgR = 0x4a, bgG = 0x9b, bgB = 0xd9; // #4A9BD9

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (size * y + x) << 2;
      // Rounded rectangle check
      const radius = size * 0.156; // ~80/512
      const inRect =
        x >= radius && x < size - radius && y >= radius && y < size - radius;
      const inCornerTL =
        x < radius && y < radius && Math.hypot(x - radius, y - radius) <= radius;
      const inCornerTR =
        x >= size - radius && y < radius && Math.hypot(x - (size - radius), y - radius) <= radius;
      const inCornerBL =
        x < radius && y >= size - radius && Math.hypot(x - radius, y - (size - radius)) <= radius;
      const inCornerBR =
        x >= size - radius && y >= size - radius && Math.hypot(x - (size - radius), y - (size - radius)) <= radius;

      if (inRect || inCornerTL || inCornerTR || inCornerBL || inCornerBR) {
        png.data[idx] = bgR;
        png.data[idx + 1] = bgG;
        png.data[idx + 2] = bgB;
        png.data[idx + 3] = 255;
      } else {
        png.data[idx] = 0;
        png.data[idx + 1] = 0;
        png.data[idx + 2] = 0;
        png.data[idx + 3] = 0;
      }
    }
  }

  const buf = PNG.sync.write(png);
  writeFileSync(outputPath, buf);
  console.log(`Created ${outputPath} (${size}x${size})`);
}

createIcon(192, "public/icon-192.png");
createIcon(512, "public/icon-512.png");
