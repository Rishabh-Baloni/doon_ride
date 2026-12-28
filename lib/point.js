// Reads the text form of a database point, "POINT(lng lat)", as {lat, lng}.
export function parsePoint(text) {
  const match = /POINT\s*\(\s*(\S+)\s+(\S+?)\s*\)/i.exec(text ?? "");
  if (!match) return null;
  const [lng, lat] = [Number(match[1]), Number(match[2])];
  return Number.isFinite(lat) && Number.isFinite(lng) ? {lat, lng} : null;
}

// Writes {lat, lng} the way the database expects it.
export const toPoint = ({lat, lng}) => `POINT(${lng} ${lat})`;
