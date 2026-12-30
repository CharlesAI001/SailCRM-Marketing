export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface SphereDot {
  p: Vec3;
  land: boolean;
  tealMix: number;
}

const LAND_CLUSTERS: readonly [number, number, number, number][] = [
  // East, South & SE Asia
  [35, 106, 17, 22],
  [54, 92, 15, 40],
  [24, 113, 10, 13],
  [22, 79, 13, 11],
  [36, 138, 7, 5],
  [13, 103, 10, 8],
  [-2, 115, 7, 14],
  // Middle East & Europe
  [26, 46, 12, 14],
  [48, 14, 11, 21],
  [60, 15, 9, 12],
  [54, -2, 5, 5],
  [41, -4, 5, 7],
  // Africa
  [18, 16, 16, 23],
  [-4, 24, 16, 13],
  [-22, 24, 12, 10],
  // Australia
  [-25, 134, 11, 17],
  // Americas
  [45, -100, 16, 25],
  [60, -118, 11, 26],
  [23, -102, 10, 10],
  [72, -40, 8, 15],
  [-9, -60, 16, 14],
  [-28, -64, 15, 9],
];

export function isContinentLand(lat: number, lng: number): boolean {
  for (let i = 0; i < LAND_CLUSTERS.length; i++) {
    const [cLat, cLng, rLat, rLng] = LAND_CLUSTERS[i];
    const dLat = (lat - cLat) / rLat;
    const dLng = (lng - cLng) / rLng;
    if (dLat * dLat + dLng * dLng <= 1.0) return true;
  }
  return false;
}

export function latLngToVec3(lat: number, lng: number, radius = 1): Vec3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

export function rotateVec3(p: Vec3, rotY: number, rotX: number): Vec3 {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function buildFibonacciSphereDots(totalCount: number, oceanStride = 1): SphereDot[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const dots: SphereDot[] = [];

  for (let i = 0; i < totalCount; i++) {
    const y = 1 - (i / (totalCount - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * rAtY;
    const z = Math.sin(theta) * rAtY;

    const lat = Math.asin(Math.max(-1, Math.min(1, y))) * (180 / Math.PI);
    const lng = Math.atan2(z, -x) * (180 / Math.PI) - 180;
    const normLng = ((lng + 540) % 360) - 180;
    const land = isContinentLand(lat, normLng);
    if (land || i % oceanStride === 0) {
      dots.push({
        p: { x, y, z },
        land,
        tealMix: Math.max(0, Math.min(1, (y + 0.5) * 0.7)),
      });
    }
  }
  return dots;
}
