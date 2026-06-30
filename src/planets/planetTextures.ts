import * as THREE from 'three';
import { Destination } from '../data/portfolio';

type PlanetStyle = NonNullable<Destination['planetStyle']>;

const palettes: Record<PlanetStyle, string[]> = {
  sun: ['#fff7c2', '#ffd166', '#f97316', '#7c2d12'],
  mercury: ['#8a8178', '#5f5a54', '#c9bfb2', '#3a3632'],
  earth: ['#031a3a', '#063f7a', '#0b74b8', '#42b6d9', '#dbeafe'],
  mars: ['#3f160f', '#7c2d12', '#a84b2a', '#d17b4c', '#2a100c'],
  jupiter: ['#f5deb3', '#b7794b', '#8a4f2d', '#f8fafc', '#a16207'],
  moon: ['#d1d5db', '#9ca3af', '#6b7280', '#f3f4f6'],
  saturn: ['#fff1c5', '#e8c77c', '#b18a52', '#f8ead2', '#6f5737'],
  uranus: ['#071921', '#0ea5b7', '#55e6f2', '#b8ffff', '#163d52'],
  venus: ['#210b05', '#7a1f12', '#d5561f', '#ffb02e', '#fff0a3'],
};

export function createPlanetTexture(destination: Destination) {
  const style = destination.planetStyle ?? 'mars';
  const palette = palettes[style];
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const context = canvas.getContext('2d');

  if (!context) {
    return null;
  }

  drawGradualPlanetBase(context, canvas, palette, style);

  if (style === 'mars') {
    drawMarsSurface(context, canvas);
  } else if (style === 'uranus') {
    drawUranusSurface(context, canvas);
  } else if (style === 'venus') {
    drawVenusSurface(context, canvas);
  } else if (style === 'jupiter' || style === 'saturn') {
    drawBands(context, canvas, palette, style === 'jupiter' ? 18 : 12);
  } else if (style === 'earth') {
    drawEarthLikeSurface(context, canvas);
  } else if (style === 'sun') {
    drawSunSurface(context, canvas);
  } else {
    drawRockySurface(context, canvas, palette);
  }

  drawFineTexture(context, canvas, style === 'uranus' ? 0.035 : 0.08);
  drawSphericalLight(context, canvas, style);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function drawMarsSurface(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  context.globalAlpha = 0.36;
  context.fillStyle = '#f0b07c';
  context.fillRect(0, 0, canvas.width, canvas.height * 0.08);
  context.fillStyle = '#f8d8bc';
  context.fillRect(0, canvas.height * 0.92, canvas.width, canvas.height * 0.08);

  context.globalAlpha = 0.82;
  for (let index = 0; index < 260; index += 1) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 10 + Math.random() * 64;
    context.fillStyle = index % 3 === 0 ? '#2b130f' : index % 3 === 1 ? '#b15b38' : '#d99668';
    context.beginPath();
    context.ellipse(x, y, radius * (0.9 + Math.random() * 1.4), radius * 0.65, Math.random() * Math.PI, 0, Math.PI * 2);
    context.fill();
  }

  context.globalAlpha = 0.7;
  context.strokeStyle = '#32120d';
  context.lineWidth = 18;
  context.beginPath();
  context.moveTo(-30, canvas.height * 0.48);
  context.bezierCurveTo(
    canvas.width * 0.2,
    canvas.height * 0.36,
    canvas.width * 0.48,
    canvas.height * 0.62,
    canvas.width + 40,
    canvas.height * 0.47,
  );
  context.stroke();

  context.globalAlpha = 0.28;
  context.strokeStyle = '#f1a268';
  context.lineWidth = 7;
  context.stroke();
  drawCraters(context, canvas, 72, '#2a100c', '#d58b61', 0.34);
  context.globalAlpha = 1;
}

function drawUranusSurface(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  const radial = context.createRadialGradient(
    canvas.width * 0.32,
    canvas.height * 0.2,
    20,
    canvas.width * 0.52,
    canvas.height * 0.52,
    canvas.width * 0.72,
  );
  radial.addColorStop(0, '#d7ffff');
  radial.addColorStop(0.32, '#63e6f2');
  radial.addColorStop(0.72, '#1684a0');
  radial.addColorStop(1, '#071921');
  context.fillStyle = radial;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.globalAlpha = 0.13;
  context.strokeStyle = '#d9ffff';
  context.lineWidth = 14;
  for (let index = 0; index < 18; index += 1) {
    const y = canvas.height * (0.12 + index * 0.045);
    context.beginPath();
    context.moveTo(-40, y);
    context.bezierCurveTo(canvas.width * 0.28, y + 28, canvas.width * 0.72, y - 24, canvas.width + 40, y + 12);
    context.stroke();
  }
  context.globalAlpha = 1;
}

function drawVenusSurface(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  for (let index = 0; index < 220; index += 1) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 16 + Math.random() * 78;
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, 'rgba(255,224,96,0.62)');
    gradient.addColorStop(0.38, 'rgba(213,86,31,0.42)');
    gradient.addColorStop(1, 'rgba(23,8,4,0)');
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  context.globalAlpha = 0.82;
  context.strokeStyle = '#ffd166';
  context.lineWidth = 9;
  for (let index = 0; index < 32; index += 1) {
    const y = Math.random() * canvas.height;
    context.beginPath();
    context.moveTo(-20, y);
    context.bezierCurveTo(
      canvas.width * 0.24,
      y - 80 + Math.random() * 160,
      canvas.width * 0.58,
      y - 80 + Math.random() * 160,
      canvas.width + 30,
      y - 30 + Math.random() * 60,
    );
    context.stroke();
  }

  context.globalAlpha = 0.36;
  context.fillStyle = '#170804';
  for (let index = 0; index < 64; index += 1) {
    context.beginPath();
    context.ellipse(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      12 + Math.random() * 48,
      8 + Math.random() * 28,
      Math.random() * Math.PI,
      0,
      Math.PI * 2,
    );
    context.fill();
  }
  context.globalAlpha = 1;
}

function drawBands(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  palette: string[],
  bandCount: number,
) {
  for (let index = 0; index < bandCount; index += 1) {
    const y = (index / bandCount) * canvas.height;
    const height = canvas.height / bandCount + Math.random() * 12;
    context.globalAlpha = 0.48 + Math.random() * 0.32;
    context.fillStyle = palette[index % palette.length];
    context.beginPath();
    context.moveTo(0, y);
    for (let x = 0; x <= canvas.width; x += 96) {
      const wave = Math.sin(x * 0.012 + index * 1.7) * 10 + Math.sin(x * 0.004 + index) * 18;
      context.lineTo(x, y + wave);
    }
    context.lineTo(canvas.width, y + height);
    for (let x = canvas.width; x >= 0; x -= 96) {
      const wave = Math.sin(x * 0.012 + index * 1.7) * 10 + Math.sin(x * 0.004 + index) * 18;
      context.lineTo(x, y + height + wave);
    }
    context.closePath();
    context.fill();
  }
  context.globalAlpha = 1;
  drawStorms(context, canvas, palette);
}

function drawEarthLikeSurface(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  const ocean = context.createRadialGradient(
    canvas.width * 0.38,
    canvas.height * 0.28,
    40,
    canvas.width * 0.54,
    canvas.height * 0.54,
    canvas.width * 0.68,
  );
  ocean.addColorStop(0, '#2ab8e6');
  ocean.addColorStop(0.42, '#0877b8');
  ocean.addColorStop(0.76, '#063f7a');
  ocean.addColorStop(1, '#021936');
  context.fillStyle = ocean;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.globalAlpha = 0.94;
  for (let index = 0; index < 18; index += 1) {
    const x = (index / 18) * canvas.width + Math.random() * 90;
    const y = canvas.height * (0.22 + Math.random() * 0.52);
    drawLandMass(context, x, y, 100 + Math.random() * 180, 54 + Math.random() * 98, index);
  }

  context.globalAlpha = 0.22;
  context.strokeStyle = '#f8fafc';
  context.lineWidth = 5;
  for (let index = 0; index < 16; index += 1) {
    const y = canvas.height * (0.18 + Math.random() * 0.64);
    context.beginPath();
    context.moveTo(-30, y);
    context.bezierCurveTo(
      canvas.width * 0.25,
      y - 44 + Math.random() * 88,
      canvas.width * 0.64,
      y - 42 + Math.random() * 84,
      canvas.width + 30,
      y - 28 + Math.random() * 56,
    );
    context.stroke();
  }

  context.globalAlpha = 0.62;
  context.fillStyle = '#f8fafc';
  context.fillRect(0, 0, canvas.width, canvas.height * 0.07);
  context.fillRect(0, canvas.height * 0.91, canvas.width, canvas.height * 0.09);
  context.globalAlpha = 1;
}

function drawLandMass(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  seed: number,
) {
  const points = 12;
  context.fillStyle = seed % 3 === 0 ? '#7ca35b' : seed % 3 === 1 ? '#3f8f5d' : '#b59b63';
  context.beginPath();

  for (let index = 0; index <= points; index += 1) {
    const angle = (index / points) * Math.PI * 2;
    const wobble = 0.72 + Math.sin(index * 1.9 + seed) * 0.18 + Math.random() * 0.22;
    const px = x + Math.cos(angle) * width * wobble;
    const py = y + Math.sin(angle) * height * wobble;

    if (index === 0) {
      context.moveTo(px, py);
    } else {
      context.lineTo(px, py);
    }
  }

  context.closePath();
  context.fill();

  context.globalAlpha *= 0.7;
  context.fillStyle = '#d6c18a';
  context.beginPath();
  context.ellipse(x + width * 0.18, y + height * 0.1, width * 0.28, height * 0.2, -0.3, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha /= 0.7;
}

function drawSunSurface(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  context.fillStyle = '#1b0600';
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 420; index += 1) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 18 + Math.random() * 74;
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, 'rgba(255,244,160,0.9)');
    gradient.addColorStop(0.24, 'rgba(255,128,22,0.58)');
    gradient.addColorStop(0.7, 'rgba(138,25,8,0.24)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  context.globalAlpha = 0.52;
  context.strokeStyle = '#ffb020';
  context.lineWidth = 8;
  for (let index = 0; index < 50; index += 1) {
    const y = Math.random() * canvas.height;
    context.beginPath();
    context.moveTo(-40, y);
    context.bezierCurveTo(
      canvas.width * 0.25,
      y - 80 + Math.random() * 160,
      canvas.width * 0.65,
      y - 80 + Math.random() * 160,
      canvas.width + 40,
      y + Math.random() * 80 - 40,
    );
    context.stroke();
  }
  context.globalAlpha = 1;
}

function drawRockySurface(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  palette: string[],
) {
  for (let index = 0; index < 150; index += 1) {
    const radius = 4 + Math.random() * 36;
    context.fillStyle = palette[index % palette.length];
    context.globalAlpha = 0.18 + Math.random() * 0.32;
    context.beginPath();
    context.ellipse(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      radius * (1.2 + Math.random()),
      radius,
      Math.random() * Math.PI,
      0,
      Math.PI * 2,
    );
    context.fill();
  }
  drawCraters(context, canvas, 95, '#3f3f46', '#e5e7eb', 0.28);
  context.globalAlpha = 1;
}

function drawStorms(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, palette: string[]) {
  for (let index = 0; index < 8; index += 1) {
    context.globalAlpha = 0.22;
    context.fillStyle = palette[(index + 2) % palette.length];
    context.beginPath();
    context.ellipse(
      canvas.width * (0.2 + Math.random() * 0.65),
      canvas.height * (0.25 + Math.random() * 0.5),
      38 + Math.random() * 62,
      12 + Math.random() * 26,
      Math.random() * Math.PI,
      0,
      Math.PI * 2,
    );
    context.fill();
  }
  context.globalAlpha = 0.62;
  context.fillStyle = '#9f4226';
  context.beginPath();
  context.ellipse(canvas.width * 0.66, canvas.height * 0.58, 92, 34, -0.08, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 0.35;
  context.strokeStyle = '#fff7ed';
  context.lineWidth = 6;
  context.beginPath();
  context.ellipse(canvas.width * 0.66, canvas.height * 0.58, 116, 46, -0.08, 0, Math.PI * 2);
  context.stroke();
  context.globalAlpha = 1;
}

function drawGradualPlanetBase(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  palette: string[],
  style: PlanetStyle,
) {
  const base = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  palette.forEach((color, index) => {
    base.addColorStop(index / Math.max(palette.length - 1, 1), color);
  });
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const horizontal = context.createLinearGradient(0, 0, canvas.width, 0);
  horizontal.addColorStop(0, 'rgba(0,0,0,0.28)');
  horizontal.addColorStop(0.32, 'rgba(255,255,255,0.08)');
  horizontal.addColorStop(0.58, 'rgba(255,255,255,0.02)');
  horizontal.addColorStop(1, 'rgba(0,0,0,0.26)');
  context.fillStyle = horizontal;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const vertical = context.createLinearGradient(0, 0, 0, canvas.height);
  vertical.addColorStop(0, style === 'earth' ? 'rgba(209,250,229,0.16)' : 'rgba(255,255,255,0.08)');
  vertical.addColorStop(0.5, 'rgba(255,255,255,0)');
  vertical.addColorStop(1, 'rgba(0,0,0,0.18)');
  context.fillStyle = vertical;
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function drawCraters(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  count: number,
  shadow: string,
  rim: string,
  opacity: number,
) {
  for (let index = 0; index < count; index += 1) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 7 + Math.random() * 32;
    context.globalAlpha = opacity;
    context.fillStyle = shadow;
    context.beginPath();
    context.ellipse(x, y, radius * 1.16, radius * 0.82, Math.random() * Math.PI, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = opacity * 0.74;
    context.strokeStyle = rim;
    context.lineWidth = Math.max(1.5, radius * 0.16);
    context.beginPath();
    context.ellipse(x - radius * 0.08, y - radius * 0.1, radius, radius * 0.74, Math.random() * Math.PI, 0, Math.PI * 2);
    context.stroke();
  }
  context.globalAlpha = 1;
}

function drawFineTexture(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, opacity: number) {
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const data = image.data;

  for (let index = 0; index < data.length; index += 4) {
    const grain = (Math.random() - 0.5) * 44 * opacity;
    data[index] = clampColor(data[index] + grain);
    data[index + 1] = clampColor(data[index + 1] + grain);
    data[index + 2] = clampColor(data[index + 2] + grain);
  }

  context.putImageData(image, 0, 0);
}

function drawSphericalLight(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, style: PlanetStyle) {
  if (style === 'sun') {
    return;
  }

  const highlight = context.createRadialGradient(
    canvas.width * 0.34,
    canvas.height * 0.28,
    0,
    canvas.width * 0.34,
    canvas.height * 0.28,
    canvas.width * 0.62,
  );
  highlight.addColorStop(0, 'rgba(255,255,255,0.18)');
  highlight.addColorStop(0.34, 'rgba(255,255,255,0.06)');
  highlight.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = highlight;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const shade = context.createLinearGradient(0, 0, canvas.width, 0);
  shade.addColorStop(0, 'rgba(0,0,0,0.22)');
  shade.addColorStop(0.34, 'rgba(0,0,0,0)');
  shade.addColorStop(0.72, 'rgba(0,0,0,0.08)');
  shade.addColorStop(1, 'rgba(0,0,0,0.34)');
  context.fillStyle = shade;
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function clampColor(value: number) {
  return Math.max(0, Math.min(255, value));
}
