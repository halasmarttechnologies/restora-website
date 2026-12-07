import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Path of a public URL on disk (tests run from the frontend workspace root). */
export const publicFile = (url: string) => join(process.cwd(), "public", url);

/** Width × height of a WebP file (lossy, lossless or extended format). */
function webpSize(bytes: Buffer): [number, number] {
  const chunk = bytes.toString("ascii", 12, 16);
  if (chunk === "VP8 ") return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8L") {
    const bits = bytes.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  if (chunk === "VP8X") return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  throw new Error(`Unknown WebP chunk "${chunk}"`);
}

/** Width × height read straight from a PNG, JPEG or WebP file's header. */
export function imageSize(url: string): [number, number] {
  const bytes = readFileSync(publicFile(url));
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  if (bytes.toString("ascii", 8, 12) === "WEBP") return webpSize(bytes);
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

/** The movie header's duration in seconds, read from inside an MP4 `moov` box. */
function movieSeconds(bytes: Buffer, start: number, end: number): number {
  for (let offset = start; offset + 8 <= end; offset += bytes.readUInt32BE(offset)) {
    if (bytes.toString("ascii", offset + 4, offset + 8) !== "mvhd") continue;
    // Version 1 headers use 64-bit times; version 0 (the usual one) 32-bit.
    return bytes.readUInt8(offset + 8) === 1
      ? Number(bytes.readBigUInt64BE(offset + 32)) / bytes.readUInt32BE(offset + 28)
      : bytes.readUInt32BE(offset + 24) / bytes.readUInt32BE(offset + 20);
  }
  throw new Error("MP4 has no movie header (mvhd)");
}

/**
 * The order of an MP4 file's top-level boxes and its duration. A file that can start playing
 * before it has fully downloaded ("fast start") has its index (`moov`) before its media (`mdat`).
 */
export function mp4Info(url: string): { boxes: string[]; seconds: number } {
  const bytes = readFileSync(publicFile(url));
  const boxes: string[] = [];
  let seconds = Number.NaN;
  for (let offset = 0; offset + 8 <= bytes.length;) {
    const type = bytes.toString("ascii", offset + 4, offset + 8);
    let size = bytes.readUInt32BE(offset);
    let header = 8;
    if (size === 1) {
      size = Number(bytes.readBigUInt64BE(offset + 8));
      header = 16;
    } else if (size === 0) {
      size = bytes.length - offset;
    }
    boxes.push(type);
    if (type === "moov") seconds = movieSeconds(bytes, offset + header, offset + size);
    offset += size;
  }
  return { boxes, seconds };
}
