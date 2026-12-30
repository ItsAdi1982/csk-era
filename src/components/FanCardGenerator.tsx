import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Download, RefreshCw, RotateCcw, Share2, ShieldCheck, X } from 'lucide-react';

const STORAGE_KEY = 'csk_fanpage_issued_ids_v2';
const CARD_WIDTH = 1600;
const CARD_HEIGHT = 1000;

function generateUniqueFanId(): string {
  let issued: string[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) issued = JSON.parse(raw);
  } catch {
    issued = [];
  }

  let candidate = '';
  for (let attempt = 0; attempt < 30; attempt++) {
    let digits = '';
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      digits = String(10000 + (arr[0] % 90000));
    } else {
      digits = String(10000 + Math.floor(Math.random() * 90000));
    }
    candidate = `CSK-2026-${digits}`;
    if (!issued.includes(candidate)) break;
  }

  try {
    issued.push(candidate);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(issued.slice(-500)));
  } catch {
    // ignore storage errors
  }

  return candidate;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deriveCardNumber(fanId: string): string {
  const h1 = hashString(fanId + ':g1');
  const h2 = hashString(fanId + ':g2');
  const h3 = hashString(fanId + ':g3');
  const g1 = String(1000 + (h1 % 9000));
  const g2 = '2008';
  const g3 = String(1000 + (h2 % 9000));
  const g4 = String(1000 + (h3 % 9000));
  return `${g1}  ${g2}  ${g3}  ${g4}`;
}

function createSeededRandom(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

function drawQrPattern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  seedText: string,
  color: string
) {
  const modules = 25;
  const cell = size / modules;
  const rand = createSeededRandom(hashString(seedText));

  const isFinderZone = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8);

  const drawFinder = (fr: number, fc: number) => {
    const px = x + fc * cell;
    const py = y + fr * cell;
    ctx.strokeStyle = color;
    ctx.lineWidth = cell * 1.05;
    ctx.strokeRect(px + cell * 0.52, py + cell * 0.52, cell * 5.96, cell * 5.96);
    ctx.fillStyle = color;
    ctx.fillRect(px + cell * 2, py + cell * 2, cell * 3, cell * 3);
  };

  drawFinder(0, 0);
  drawFinder(0, modules - 7);
  drawFinder(modules - 7, 0);

  ctx.fillStyle = color;
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (isFinderZone(r, c)) continue;

      // Timing lines
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell * 0.94), Math.ceil(cell * 0.94));
        }
        continue;
      }

      // Alignment square (bottom-right)
      if (r >= modules - 9 && r <= modules - 5 && c >= modules - 9 && c <= modules - 5) {
        const ar = r - (modules - 9);
        const ac = c - (modules - 9);
        const onBorder = ar === 0 || ar === 4 || ac === 0 || ac === 4;
        const onCenter = ar === 2 && ac === 2;
        if (onBorder || onCenter) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell * 0.94), Math.ceil(cell * 0.94));
        }
        continue;
      }

      if (rand() > 0.44) {
        ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell * 0.92), Math.ceil(cell * 0.92));
      }
    }
  }
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  inset: number,
  len: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  const corners: Array<[number, number, number, number]> = [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * len, cy);
    ctx.lineTo(cx + dx * 10, cy);
    ctx.quadraticCurveTo(cx + dx * 10, cy + dy * 10, cx, cy + dy * 10);
    ctx.lineTo(cx, cy + dy * len);
    ctx.stroke();
  }
  ctx.restore();
}

export const FanCardGenerator: React.FC = () => {
  const [nameInput, setNameInput] = useState('Saksham');
  const [memberName, setMemberName] = useState('SAKSHAM');
  const [fanId, setFanId] = useState<string>(() => generateUniqueFanId());
  const [memberSince] = useState<string>('2008');
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [assetsReady, setAssetsReady] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const medallionRef = useRef<HTMLImageElement | null>(null);
  const crestRef = useRef<HTMLImageElement | null>(null);

  const cardNumber = deriveCardNumber(fanId);

  // Preload extracted CSK medallion & top-right crest emblems
  useEffect(() => {
    let active = true;
    const loadImg = (src: string, ref: React.MutableRefObject<HTMLImageElement | null>) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (!active) return;
        ref.current = img;
        setAssetsReady((c) => c + 1);
      };
      img.src = src;
    };

    loadImg('/assets/card-medallion.png', medallionRef);
    loadImg('/assets/card-crest-top.png', crestRef);

    return () => {
      active = false;
    };
  }, []);

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setStatusMsg('Please enter your name first.');
      return;
    }
    setMemberName(cleaned.toUpperCase());
    setFanId(generateUniqueFanId());
    setStatusMsg('Personalized Centurion Edition card generated.');
    setPreviewOpen(true);
  };

  const handleRegenerateId = () => {
    setFanId(generateUniqueFanId());
    setStatusMsg('Issued a fresh unique CSKIAN ID and card number.');
  };

  const handleReset = () => {
    setNameInput('');
    setMemberName('YELLOW ARMY');
    setFanId(generateUniqueFanId());
    setPreviewOpen(false);
    setStatusMsg('Card reset.');
  };

  const liveDisplayName = (nameInput.trim() || memberName).toUpperCase().slice(0, 26);

  // Render crisp 1600x1000 Centurion Edition CSKIAN ID onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = CARD_WIDTH;
    const h = CARD_HEIGHT;
    canvas.width = w;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);

    // Clip to luxury rounded card silhouette
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 38);
    ctx.clip();

    // 1. Royal-blue -> Deep navy -> Olive-gold -> Metallic CSK gold diagonal sweep
    const bgGrad = ctx.createLinearGradient(0, 0, w, h * 0.96);
    bgGrad.addColorStop(0, '#07539F');
    bgGrad.addColorStop(0.28, '#083A79');
    bgGrad.addColorStop(0.5, '#173152');
    bgGrad.addColorStop(0.68, '#534D29');
    bgGrad.addColorStop(0.86, '#B8941B');
    bgGrad.addColorStop(1, '#F3C720');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Rich bottom-left royal navy depth
    const blGlow = ctx.createRadialGradient(140, h - 60, 40, 240, h - 100, 760);
    blGlow.addColorStop(0, 'rgba(9, 32, 73, 0.92)');
    blGlow.addColorStop(0.55, 'rgba(9, 32, 73, 0.45)');
    blGlow.addColorStop(1, 'rgba(9, 32, 73, 0)');
    ctx.fillStyle = blGlow;
    ctx.fillRect(0, 0, w, h);

    // Radiant bottom-right metallic gold sheen
    const brGlow = ctx.createRadialGradient(w - 80, h - 60, 30, w - 160, h - 120, 720);
    brGlow.addColorStop(0, 'rgba(249, 209, 44, 0.88)');
    brGlow.addColorStop(0.45, 'rgba(218, 175, 29, 0.36)');
    brGlow.addColorStop(1, 'rgba(218, 175, 29, 0)');
    ctx.fillStyle = brGlow;
    ctx.fillRect(0, 0, w, h);

    // Subtle dark-slate top-right vignette behind the crest
    const trGlow = ctx.createRadialGradient(w - 140, 120, 20, w - 200, 180, 560);
    trGlow.addColorStop(0, 'rgba(56, 52, 26, 0.55)');
    trGlow.addColorStop(1, 'rgba(56, 52, 26, 0)');
    ctx.fillStyle = trGlow;
    ctx.fillRect(0, 0, w, h);

    // Diagonal glossy glass reflection across center-left
    const sheenGrad = ctx.createLinearGradient(520, 0, 1180, h * 0.65);
    sheenGrad.addColorStop(0, 'rgba(0, 10, 30, 0)');
    sheenGrad.addColorStop(0.42, 'rgba(4, 16, 40, 0.24)');
    sheenGrad.addColorStop(0.48, 'rgba(255, 255, 255, 0.06)');
    sheenGrad.addColorStop(0.54, 'rgba(255, 255, 255, 0.02)');
    sheenGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.beginPath();
    ctx.moveTo(860, 0);
    ctx.lineTo(1260, 0);
    ctx.lineTo(660, h);
    ctx.lineTo(290, h);
    ctx.closePath();
    ctx.fill();

    // 2. Top-right crowned lion CSK crest
    if (crestRef.current) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(crestRef.current, w - 315, 68, 224, 218);
      ctx.restore();
    }

    // 3. Double rounded metallic gold frame + corner brackets
    const outerGrad = ctx.createLinearGradient(0, 0, w, h);
    outerGrad.addColorStop(0, '#E8C54E');
    outerGrad.addColorStop(0.5, '#C9A227');
    outerGrad.addColorStop(1, '#FFF1A8');

    ctx.strokeStyle = outerGrad;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(22, 22, w - 44, h - 44, 28);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(240, 202, 74, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(38, 38, w - 76, h - 76, 20);
    ctx.stroke();

    drawCornerBrackets(ctx, w, h, 38, 56, 'rgba(249, 218, 92, 0.85)');

    // 4. Center crowned roaring lion medallion
    const medSize = 486;
    const medX = (w - medSize) / 2;
    const medY = 286;
    const medCx = w / 2;
    const medCy = medY + medSize / 2;

    // Soft ambient halo behind medallion
    const halo = ctx.createRadialGradient(medCx, medCy, medSize * 0.34, medCx, medCy, medSize * 0.62);
    halo.addColorStop(0, 'rgba(245, 204, 54, 0.25)');
    halo.addColorStop(1, 'rgba(245, 204, 54, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(medCx, medCy, medSize * 0.62, 0, Math.PI * 2);
    ctx.fill();

    if (medallionRef.current) {
      ctx.save();
      ctx.shadowColor = 'rgba(4, 12, 30, 0.58)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      ctx.drawImage(medallionRef.current, medX, medY, medSize, medSize);
      ctx.restore();
    } else {
      // Lightweight placeholder ring until image loads
      ctx.save();
      ctx.strokeStyle = '#E8C54E';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(medCx, medCy, medSize / 2 - 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Top-left header typography
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('CHENNAI SUPER KINGS', 110, 152);

    ctx.fillStyle = '#F2C94C';
    ctx.font = '700 32px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('CSKIAN ID', 110, 204);

    ctx.fillStyle = 'rgba(247, 238, 202, 0.9)';
    ctx.font = '600 19px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('C E N T U R I O N   E D I T I O N', 110, 240);

    // 6. Gold-bordered dynamic QR Code + NFC contactless waves
    const qrBoxX = 110;
    const qrBoxY = 294;
    const qrBoxSize = 232;

    ctx.fillStyle = 'rgba(7, 34, 77, 0.55)';
    ctx.beginPath();
    ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 18);
    ctx.fill();

    ctx.strokeStyle = '#E5BE46';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 18);
    ctx.stroke();

    drawQrPattern(ctx, qrBoxX + 18, qrBoxY + 18, qrBoxSize - 36, `${fanId}|${liveDisplayName}`, '#F0C83D');

    // NFC wave arcs to the right of QR box
    const waveX = qrBoxX + qrBoxSize + 14;
    const waveY = qrBoxY + qrBoxSize / 2;
    ctx.save();
    ctx.strokeStyle = '#EAC54D';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    [22, 38, 54].forEach((radius) => {
      ctx.beginPath();
      ctx.arc(waveX, waveY, radius, -0.58, 0.58);
      ctx.stroke();
    });
    ctx.restore();

    // QR caption + Member Since
    ctx.fillStyle = 'rgba(242, 234, 204, 0.92)';
    ctx.font = '600 18px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('SCAN TO VERIFY', 110, 566);

    ctx.fillStyle = 'rgba(232, 224, 198, 0.88)';
    ctx.font = '700 20px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('MEMBER SINCE', 110, 614);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText(memberSince, 110, 662);

    // 7. Bottom-left dynamic NAME & UID
    ctx.save();
    ctx.shadowColor = 'rgba(4, 12, 30, 0.5)';
    ctx.shadowBlur = 10;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px "Inter", system-ui, -apple-system, sans-serif';
    const namePrefix = 'NAME:  ';
    ctx.fillText(namePrefix, 110, 796);
    const prefixWidth = ctx.measureText(namePrefix).width;

    const maxNameWidth = 530 - prefixWidth;
    let nameFontSize = 31;
    ctx.font = `800 ${nameFontSize}px "Inter", system-ui, -apple-system, sans-serif`;
    while (ctx.measureText(liveDisplayName).width > maxNameWidth && nameFontSize > 19) {
      nameFontSize -= 1;
      ctx.font = `800 ${nameFontSize}px "Inter", system-ui, -apple-system, sans-serif`;
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(liveDisplayName, 110 + prefixWidth, 796, maxNameWidth);

    ctx.fillStyle = '#E6C24E';
    ctx.font = '700 31px "Georgia", serif';
    ctx.fillText(`UID: ${fanId}`, 110, 858);
    ctx.restore();

    // 8. Bottom-right dynamic FAN CARD 16-digit number
    ctx.save();
    ctx.shadowColor = 'rgba(20, 14, 0, 0.38)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#F5DA72';
    ctx.font = '700 28px "Georgia", serif';
    ctx.fillText('FAN CARD:', 948, 796);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px "JetBrains Mono", "SFMono-Regular", Menlo, monospace';
    ctx.fillText(cardNumber, 948, 858);
    ctx.restore();

    // 9. Bottom-center subtle edition / unofficial fan-made identification
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(244, 232, 188, 0.85)';
    ctx.font = '600 17px "Inter", system-ui, -apple-system, sans-serif';
    ctx.fillText('FANBASE EDITION  ·  UNOFFICIAL CSK FAN ARCHIVE', w / 2, h - 72);

    ctx.restore();

    try {
      setPreviewDataUrl(canvas.toDataURL('image/png'));
    } catch {
      // ignore canvas export errors
    }
  }, [liveDisplayName, fanId, cardNumber, memberSince, assetsReady]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewOpen) setPreviewOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [previewOpen]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    const safeName =
      liveDisplayName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'fan';
    link.download = `cskian-id-${safeName}.png`;
    link.href = previewDataUrl || canvas.toDataURL('image/png');
    link.click();
    setStatusMsg('High-resolution Centurion Edition PNG downloaded.');
  };

  const handleShare = async () => {
    const text = `Check out my unofficial CSKIAN ID — Centurion Edition! Name: ${liveDisplayName} | UID: ${fanId} | Card: ${cardNumber.replace(/\s+/g, ' ')}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'CSKIAN ID — Centurion Edition', text });
        setStatusMsg('Shared successfully.');
        return;
      } catch {
        // user canceled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatusMsg('Card details copied to clipboard.');
    } catch {
      setStatusMsg(`Your CSKIAN UID: ${fanId}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9CD05] py-14 text-[#0B1A33]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b-2 border-[#0B1A33] pb-6">
          <p className="font-mono text-xs font-bold tracking-wider text-[#0B1A33]/80 uppercase">
            Digital Fan Collectible · No Login or Email Required
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B1A33] md:text-5xl">
            GENERATE YOUR WHISTLE PODU CARD
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#0B1A33]/85">
            Enter your name to mint your personalized <span className="font-bold">CSKIAN ID — Centurion Edition</span> with a unique UID, matching 16-digit fan card number, dynamic QR verification graphic, and instant high-resolution PNG export.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Controls */}
          <div className="border-2 border-[#0B1A33] bg-[#0B1A33] p-6 text-[#F7F1E1] lg:col-span-5">
            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label htmlFor="fan-name" className="block font-mono text-xs font-semibold text-[#F9CD05]">
                  Your Name (Printed on Card)
                </label>
                <input
                  id="fan-name"
                  type="text"
                  maxLength={26}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your name (e.g., Saksham)"
                  className="mt-2 w-full border-2 border-[#F9CD05]/60 bg-[#071226] px-4 py-3 text-base font-semibold text-[#F7F1E1] placeholder-[#7C8697] focus:border-[#F9CD05] focus:outline-none"
                />
                <p className="mt-1.5 text-[11px] text-[#B6C0D1]">
                  Max 26 characters. No email, phone number, or account required.
                </p>
              </div>

              <button
                type="submit"
                className="btn-shine flex w-full items-center justify-center gap-2 bg-[#F9CD05] px-5 py-3 text-sm font-bold text-[#0B1A33] hover:bg-[#FFE159]"
              >
                <ShieldCheck className="h-4 w-4" />
                Generate Card
              </button>
            </form>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-[#F9CD05] bg-[#F9CD05]/10 px-4 py-2.5 text-xs font-bold text-[#F9CD05] hover:bg-[#F9CD05] hover:text-[#0B1A33]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share Card
              </button>
              <button
                type="button"
                onClick={handleRegenerateId}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate ID
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {statusMsg && (
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-[#F9CD05]">
                {statusMsg}
              </p>
            )}

            <div className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#B6C0D1]">
              <p className="font-mono font-bold text-[#F9CD05]">
                UNOFFICIAL FAN-MADE DIGITAL MEMBERSHIP CARD
              </p>
              <p className="mt-1">
                Generated uniquely on your device via CSK FANPAGE. Not affiliated with or issued by Chennai Super Kings Cricket Limited, IPL, or BCCI.
              </p>
            </div>
          </div>

          {/* Live Rendered High-Res Card Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border-2 border-[#0B1A33] bg-[#071226] p-3 shadow-2xl sm:p-5">
              <canvas
                ref={canvasRef}
                className="h-auto w-full rounded-[14px] shadow-xl"
                aria-label={`CSKIAN ID Centurion Edition card preview for ${liveDisplayName}`}
              />
            </div>
            <p className="mt-3 text-center font-mono text-xs font-semibold text-[#0B1A33]/85">
              Live PNG Preview ({CARD_WIDTH} × {CARD_HEIGHT} px) · UID: {fanId}
            </p>
          </div>
        </div>
      </div>

      {/* Prominent Finished Card Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071226]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Generated CSKIAN ID Centurion Edition Preview"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="animate-modal-in w-full max-w-3xl border-2 border-[#F9CD05] bg-[#0B1A33] p-5 text-[#F7F1E1] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-[#F9CD05] uppercase">
                  Card Ready · {CARD_WIDTH} × {CARD_HEIGHT} High Resolution
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#F7F1E1] sm:text-3xl">
                  Welcome to the Yellow Army, {liveDisplayName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close card preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {previewDataUrl && (
              <div className="mt-5 rounded-lg border border-[#F9CD05]/40 bg-[#071226] p-2 sm:p-3">
                <img
                  src={previewDataUrl}
                  alt={`CSKIAN ID Centurion Edition card for ${liveDisplayName}`}
                  className="h-auto w-full rounded-md"
                />
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <button
                type="button"
                onClick={handleDownload}
                className="btn-shine inline-flex items-center justify-center gap-2 bg-[#F9CD05] px-4 py-3 text-xs font-extrabold text-[#0B1A33]"
              >
                <Download className="h-4 w-4" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-[#F9CD05] bg-[#102344] px-4 py-3 text-xs font-bold text-[#F9CD05] hover:bg-[#F9CD05] hover:text-[#0B1A33]"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
              <button
                type="button"
                onClick={handleRegenerateId}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-white/20 bg-[#102344] px-4 py-3 text-xs font-bold text-[#F7F1E1] hover:border-[#F9CD05] hover:text-[#F9CD05]"
              >
                <RefreshCw className="h-4 w-4" />
                Regenerate
              </button>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="btn-shine inline-flex items-center justify-center gap-2 border border-white/20 bg-[#071226] px-4 py-3 text-xs font-bold text-[#F7F1E1] hover:border-[#F9CD05]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </div>

            {statusMsg && (
              <p className="mt-3 text-center font-mono text-xs text-[#F9CD05]">{statusMsg}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
