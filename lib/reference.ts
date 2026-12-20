import { randomInt } from "node:crypto";

/** No 0/O, 1/I/L: a reference read out over the phone should not be misheard. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** MM-YYMMDD-XXXX, dated in India Standard Time. About a million combinations a day. */
export function newReference(now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const ymd = ist.toISOString().slice(2, 10).replace(/-/g, "");
  let tail = "";
  for (let i = 0; i < 4; i++) tail += ALPHABET[randomInt(ALPHABET.length)];
  return `MM-${ymd}-${tail}`;
}

export const REFERENCE_PATTERN = /^MM-\d{6}-[2-9A-HJKMNP-Z]{4}$/;
