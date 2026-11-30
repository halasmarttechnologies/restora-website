import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Path of a public URL on disk (tests run from the frontend workspace root). */
export const publicFile = (url: string) => join(process.cwd(), "public", url);

/** Width × height read straight from a PNG or JPEG file's header. */
export function imageSize(url: string): [number, number] {
  const bytes = readFileSync(publicFile(url));
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  // JPEG: walk the segments to the start-of-frame marker.
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes.readUInt16BE(offset);
    if (marker >= 0xffc0 && marker <= 0xffc2) {
      return [bytes.readUInt16BE(offset + 7), bytes.readUInt16BE(offset + 5)];
    }
    offset += 2 + bytes.readUInt16BE(offset + 2);
  }
  throw new Error(`Could not read the size of ${url}`);
}
