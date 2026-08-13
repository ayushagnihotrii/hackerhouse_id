import { type RefObject } from 'react';

export type TemplateMode = 'frame' | 'id-card';

export interface CanvasRenderOptions {
  mode: TemplateMode;
  userImageSrc: string;
  name?: string;
  role?: string;
  stack?: string;
  builderTitle?: string;
  twitter?: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  mission?: string;
}

const generatePassID = () => {
  return 'HHG-' + Math.random().toString(36).substring(2, 7).toUpperCase();
};

export const renderToCanvas = async (
  canvas: HTMLCanvasElement,
  options: CanvasRenderOptions
): Promise<Blob | null> => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const { mode, userImageSrc, ...data } = options;

  if (mode === 'frame') {
    canvas.width = 1080;
    canvas.height = 1080;
  } else {
    canvas.width = 1080;
    canvas.height = 1350; // 4:5 aspect ratio
  }

  const userImg = await loadImage(userImageSrc);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (mode === 'frame') {
    renderProfileFrame(ctx, canvas.width, canvas.height, userImg);
  } else {
    renderMembershipCard(ctx, canvas.width, canvas.height, userImg, { ...data, passId: generatePassID() });
  }

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        resolve(blob);
      },
      'image/png',
      1.0
    );
  });
};

const drawSmartCropImage = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, width: number, height: number, cornerRadius: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, cornerRadius);
  ctx.closePath();
  ctx.clip();

  const scale = Math.max(width / img.width, height / img.height);
  const scaledWidth = img.width * scale;
  const scaledHeight = img.height * scale;
  
  const cx = x + (width - scaledWidth) / 2; 
  let cy = y + (height - scaledHeight) / 2; 
  
  if (img.height > img.width) {
    // Top bias for portraits
    cy = y + (height - scaledHeight) * 0.15;
  }
  
  ctx.drawImage(img, cx, cy, scaledWidth, scaledHeight);
  ctx.restore();
};

const drawQRStyleElement = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#FFF7ED'; // Background matching sand
  ctx.fillRect(x + 4, y + 4, size - 8, size - 8);
  ctx.fillStyle = color;
  
  // Draw blocks
  const innerSize = size - 16;
  const blockSize = innerSize / 4;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (Math.random() > 0.3 || (i===0 && j===0) || (i===3 && j===0) || (i===0 && j===3)) {
        ctx.fillRect(x + 8 + i * blockSize, y + 8 + j * blockSize, blockSize - 2, blockSize - 2);
      }
    }
  }
};

const drawGoaBorder = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  const margin = 24;
  const primary = '#064E3B'; // Deep Goa Green
  const accent = '#F97316';  // Sunset Orange

  // Outer thin border
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2;
  ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

  // Inner decorative border with scalloped corners
  const innerMargin = 36;
  const mw = width - innerMargin * 2;
  const mh = height - innerMargin * 2;
  const corner = 40;

  ctx.beginPath();
  ctx.moveTo(innerMargin + corner, innerMargin);
  ctx.lineTo(innerMargin + mw - corner, innerMargin);
  ctx.quadraticCurveTo(innerMargin + mw, innerMargin, innerMargin + mw, innerMargin + corner);
  ctx.lineTo(innerMargin + mw, innerMargin + mh - corner);
  ctx.quadraticCurveTo(innerMargin + mw, innerMargin + mh, innerMargin + mw - corner, innerMargin + mh);
  ctx.lineTo(innerMargin + corner, innerMargin + mh);
  ctx.quadraticCurveTo(innerMargin, innerMargin + mh, innerMargin, innerMargin + mh - corner);
  ctx.lineTo(innerMargin, innerMargin + corner);
  ctx.quadraticCurveTo(innerMargin, innerMargin, innerMargin + corner, innerMargin);
  
  ctx.lineWidth = 6;
  ctx.strokeStyle = primary;
  ctx.stroke();

  // Corner decorative dots (Sunset Orange)
  ctx.fillStyle = accent;
  const dotSize = 8;
  const dM = innerMargin - 4;
  ctx.beginPath(); ctx.arc(dM, dM, dotSize, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(width - dM, dM, dotSize, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(dM, height - dM, dotSize, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(width - dM, height - dM, dotSize, 0, Math.PI*2); ctx.fill();

  // Draw some subtle organic leaves/motifs on the edges
  ctx.fillStyle = 'rgba(6, 78, 59, 0.1)'; // faint green
  // Top center motif
  ctx.beginPath();
  ctx.arc(width/2, innerMargin, 20, 0, Math.PI, false);
  ctx.fill();
  // Bottom center motif
  ctx.beginPath();
  ctx.arc(width/2, height - innerMargin, 20, Math.PI, 0, false);
  ctx.fill();
};

const renderMembershipCard = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  userImg: HTMLImageElement,
  data: any
) => {
  const primary = '#0B3D2E'; // Deep Goa Forest Green
  const secondary = '#072A1F'; // Darker Forest Green
  const accent = '#F5C518';  // Marigold Yellow
  const pink = '#F0186B';    // Pink Sticker Highlight
  const bg = '#FFF7ED';      // Warm Sand


  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  
  // Paper texture
  ctx.fillStyle = 'rgba(6, 78, 59, 0.03)';
  for (let i = 0; i < height; i += 3) {
    ctx.fillRect(0, i, width, 1);
  }

  // Draw the ornate borders
  drawGoaBorder(ctx, width, height);

  // SECTION 1: EVENT IDENTITY
  let currentY = 110;
  
  // Serif font for Hacker House
  ctx.font = '900 68px "Times New Roman", serif';
  ctx.fillStyle = primary;
  ctx.textAlign = 'center';
  ctx.fillText('HACKER HOUSE GOA', width / 2, currentY);

  currentY += 45;
  ctx.font = 'bold 24px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.letterSpacing = '6px';
  ctx.fillText('2026 BUILDER PASSPORT', width / 2, currentY);
  ctx.letterSpacing = '0px';

  // Divider
  currentY += 40;
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 150, currentY);
  ctx.lineTo(width / 2 + 150, currentY);
  ctx.stroke();

  // SECTION 2: PERSON IDENTITY (Hero area)
  currentY += 40;
  const imgWidth = 460;
  const imgHeight = 520;
  const imgX = (width - imgWidth) / 2;
  
  // Decorative frame behind image
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.roundRect(imgX - 8, currentY - 8, imgWidth + 16, imgHeight + 16, 32);
  ctx.fill();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(imgX - 4, currentY - 4, imgWidth + 8, imgHeight + 8, 28);
  ctx.fill();

  drawSmartCropImage(ctx, userImg, imgX, currentY, imgWidth, imgHeight, 24);

  currentY += imgHeight + 60;

  // Name
  ctx.font = '900 52px "Space Grotesk", sans-serif';
  ctx.fillStyle = primary;
  ctx.fillText((data.name || 'ADITYA JOSHI').toUpperCase(), width / 2, currentY);

  // Builder Title
  currentY += 40;
  ctx.font = 'bold 28px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText((data.builderTitle || 'WEB3 VOYAGER').toUpperCase(), width / 2, currentY);

  // SECTION 3 & 4 Container Boxes
  currentY += 50;
  
  // Left Column: Builder Profile
  const colMargin = 80;
  const colWidth = (width - colMargin * 2 - 40) / 2;
  const leftX = colMargin;
  const rightX = colMargin + colWidth + 40;
  const boxHeight = 310;

  // Profile Box
  ctx.fillStyle = 'rgba(6, 78, 59, 0.04)';
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(leftX, currentY, colWidth, boxHeight, 16); ctx.fill(); ctx.stroke();
  
  // Digital Identity Box
  ctx.beginPath(); ctx.roundRect(rightX, currentY, colWidth, boxHeight, 16); ctx.fill(); ctx.stroke();

  // SECTION 3: BUILDER PROFILE Content
  ctx.textAlign = 'left';
  let leftY = currentY + 45;
  
  ctx.font = 'bold 16px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText('ROLE', leftX + 24, leftY);
  leftY += 30;
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  ctx.fillStyle = primary;
  ctx.fillText((data.role || 'Blockchain Developer').toUpperCase(), leftX + 24, leftY);
  
  leftY += 45;
  ctx.font = 'bold 16px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText('STACK', leftX + 24, leftY);
  leftY += 30;
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  ctx.fillStyle = primary;
  ctx.fillText((data.stack || 'React / Rust').toUpperCase(), leftX + 24, leftY);

  leftY += 45;
  ctx.font = 'bold 16px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText('MISSION', leftX + 24, leftY);
  leftY += 25;
  ctx.font = 'bold 18px "Space Grotesk", sans-serif';
  ctx.fillStyle = primary;
  
  const missionText = data.mission || 'Building decentralized applications and AI tools';
  const words = missionText.split(' ');
  let line = '';
  let lineCount = 0;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > colWidth - 48 && i > 0) {
      ctx.fillText(line, leftX + 24, leftY);
      line = words[i] + ' ';
      leftY += 25;
      lineCount++;
    } else {
      line = testLine;
    }
    if (lineCount > 2) break; 
  }
  ctx.fillText(line, leftX + 24, leftY);

  // SECTION 4: DIGITAL IDENTITY Content
  let rightY = currentY + 45;
  
  const drawSocial = (label: string, value: string) => {
    ctx.font = 'bold 16px "Space Grotesk", monospace';
    ctx.fillStyle = accent;
    ctx.fillText(label, rightX + 24, rightY);
    rightY += 28;
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.fillStyle = primary;
    ctx.fillText(value, rightX + 24, rightY);
    rightY += 40;
  };

  drawSocial('X / TWITTER', data.twitter || '@username');
  drawSocial('LINKEDIN', data.linkedin || 'in/username');
  drawSocial('GITHUB', data.github || 'github.com/username');
  drawSocial('PORTFOLIO', data.portfolio || 'website.com');

  // SECTION 5: COLLECTIBLE ELEMENTS
  currentY += boxHeight + 40;
  
  // Builder ID
  ctx.textAlign = 'left';
  ctx.font = 'bold 18px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText('ID NO.', colMargin, currentY + 15);
  ctx.font = '900 32px "Space Grotesk", sans-serif';
  ctx.fillStyle = primary;
  ctx.fillText(data.passId, colMargin, currentY + 50);

  // QR Code
  drawQRStyleElement(ctx, colMargin + 250, currentY, 60, primary);

  // #FrameInGoa and Location
  ctx.textAlign = 'right';
  ctx.font = 'bold 18px "Space Grotesk", monospace';
  ctx.fillStyle = primary;
  ctx.fillText('GOA, INDIA', width - colMargin, currentY + 15);
  ctx.font = '900 32px "Times New Roman", serif';
  ctx.fillStyle = accent;
  ctx.fillText('#FrameInGoa', width - colMargin, currentY + 50);

  // Event Stamp
  ctx.save();
  ctx.translate(width / 2 + 30, currentY + 25);
  ctx.rotate(-Math.PI / 10);
  
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = '900 16px "Space Grotesk", sans-serif';
  ctx.fillText('VERIFIED', 0, -5);
  ctx.font = 'bold 14px "Space Grotesk", monospace';
  ctx.fillText('GOA 2026', 0, 15);
  ctx.restore();
};

const renderProfileFrame = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  userImg: HTMLImageElement
) => {
  const primary = '#0B3D2E'; 
  const accent = '#F5C518';  
  const bg = '#FFF7ED';      


  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  drawSmartCropImage(ctx, userImg, 0, 0, width, height, 0);

  // Frame Border
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, width / 2 - 20, 0, Math.PI * 2);
  ctx.lineWidth = 40;
  ctx.strokeStyle = primary;
  ctx.stroke();
  
  // Inner decorative stroke
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, width / 2 - 45, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Builder Badge at the bottom
  const badgeWidth = 600;
  const badgeHeight = 140;
  const bx = (width - badgeWidth) / 2;
  const by = height - badgeHeight - 40;
  
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(bx, by, badgeWidth, badgeHeight, 40);
  ctx.fill();

  ctx.strokeStyle = primary;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(bx, by, badgeWidth, badgeHeight, 40);
  ctx.stroke();

  ctx.font = '900 48px "Times New Roman", serif';
  ctx.fillStyle = primary;
  ctx.textAlign = 'center';
  ctx.fillText('HACKER HOUSE GOA', width / 2, by + 65);
  
  ctx.font = 'bold 24px "Space Grotesk", monospace';
  ctx.fillStyle = accent;
  ctx.fillText('2026 BUILDER', width / 2, by + 105);
};

const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
};
