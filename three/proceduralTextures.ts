import * as THREE from 'three';

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createGrassMeadowTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#79c267';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle organic lawn blades and warm sunlit patches
  const tones = ['#6bb559', '#88cf74', '#5fa44e', '#94d67c'];
  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = tones[i % tones.length];
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillRect(x, y, 4 + (i % 4), 2 + (i % 3));
  }

  return finalizeColorTexture(canvas, maxAnisotropy, 12, 12);
}

export function createCourtyardSandTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e7cfab';
  ctx.fillRect(0, 0, 256, 256);

  const grains = ['#dcc098', '#f0dcbe', '#cfaf83', '#d6b78d'];
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = grains[i % grains.length];
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    ctx.beginPath();
    ctx.arc(x, y, 1 + (i % 2.2), 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeColorTexture(canvas, maxAnisotropy, 4, 8);
}

export function createBatikFabricTexture(
  primary: string,
  secondary: string,
  accent: string,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, 256, 256);

  // Kawung-inspired four-petal batik medallions
  const step = 64;
  for (let y = 0; y <= 256; y += step) {
    for (let x = 0; x <= 256; x += step) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = secondary;
      for (let a = 0; a < 4; a++) {
        ctx.save();
        ctx.rotate((a * Math.PI) / 2 + Math.PI / 4);
        ctx.beginPath();
        ctx.ellipse(16, 0, 12, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Subtle cecek (batik dot) accents
  ctx.fillStyle = '#fffbeb';
  for (let y = 32; y < 256; y += step) {
    for (let x = 32; x < 256; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return finalizeColorTexture(canvas, maxAnisotropy, 2, 2);
}

export function createTileFaceTexture(
  tileNumber: number,
  shortLabel: string,
  colorBg: string,
  colorBorder: string,
  colorText: string,
  isPolite: boolean,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Base chalk/stone painted tile background
  ctx.fillStyle = colorBg;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle inner frame
  ctx.strokeStyle = colorBorder;
  ctx.lineWidth = 14;
  ctx.strokeRect(12, 12, 232, 232);

  // Inner dashed chalk border
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, 204, 204);
  ctx.restore();

  // Number circle at top-center
  ctx.fillStyle = colorBorder;
  ctx.beginPath();
  ctx.arc(128, 84, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px "Fredoka", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(tileNumber), 128, 86);

  // Short label
  ctx.fillStyle = colorText;
  ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(shortLabel, 128, 166, 196);

  if (isPolite) {
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Berbahasa Santun', 128, 202, 196);
  }

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createStartPadTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 484, 228);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 58px "Fredoka", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GARIS MULAI', 256, 128);

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createGacoTexture(numberValue: number | null, maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ea580c';
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = '#fed7aa';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.stroke();

  if (numberValue !== null) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(numberValue), 64, 66);
  } else {
    ctx.fillStyle = '#ffedd5';
    ctx.beginPath();
    ctx.arc(64, 64, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.16)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
