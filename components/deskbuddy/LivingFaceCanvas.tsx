"use client";

import { useEffect, useRef } from "react";
import { DISPLAY_SPEC, type LivingMood } from "@/lib/deskbuddy-data";

interface LivingFaceCanvasProps {
  mood: LivingMood;
  primaryColor: string;
  secondaryColor: string;
  patPulse: number;
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.closePath();
}

/**
 * 60 FPS LVGL-v9-compatible geometric eye renderer.
 * Zero heavy blur or multi-layer drop-shadow calls so embedded port stays locked at 60 FPS.
 */
export function LivingFaceCanvas({
  mood,
  primaryColor,
  secondaryColor,
  patPulse,
}: LivingFaceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const patStartRef = useRef<number>(0);

  useEffect(() => {
    if (patPulse > 0) {
      patStartRef.current = performance.now();
    }
  }, [patPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = DISPLAY_SPEC.width * dpr;
    canvas.height = DISPLAY_SPEC.height * dpr;

    let rafId = 0;
    let blinkStart = 0;
    let nextBlinkAt = performance.now() + 2100;
    let lookTargetX = 0;
    let lookTargetY = 0;
    let lookCurrentX = 0;
    let lookCurrentY = 0;
    let nextGlanceAt = performance.now() + 1400;

    const renderFrame = (now: number) => {
      ctx.save();
      ctx.scale(dpr, dpr);

      // True OLED Black #000000
      ctx.fillStyle = DISPLAY_SPEC.oledBlack;
      ctx.fillRect(0, 0, DISPLAY_SPEC.width, DISPLAY_SPEC.height);

      // Natural blink cycle
      if (now >= nextBlinkAt && blinkStart === 0) {
        blinkStart = now;
      }
      let blinkScaleY = 1;
      if (blinkStart > 0) {
        const elapsed = now - blinkStart;
        const duration = 190;
        if (elapsed >= duration) {
          blinkStart = 0;
          nextBlinkAt = now + 2200 + (now % 1900);
        } else {
          const p = elapsed / duration;
          blinkScaleY = p < 0.5 ? 1 - p * 1.85 : (p - 0.5) * 1.85 + 0.08;
        }
      }

      // Organic eye glance
      if (now >= nextGlanceAt) {
        const seed = Math.sin(now * 0.0037);
        lookTargetX = mood === "focus" ? 0 : seed * 9;
        lookTargetY = mood === "sleepy" ? 4 : Math.cos(now * 0.0023) * 4;
        nextGlanceAt = now + 1500 + (now % 1600);
      }
      lookCurrentX += (lookTargetX - lookCurrentX) * 0.09;
      lookCurrentY += (lookTargetY - lookCurrentY) * 0.09;

      // Head-pat bounce curve
      let bounceOffsetY = 0;
      let bounceScale = 1;
      if (patStartRef.current > 0) {
        const patElapsed = now - patStartRef.current;
        if (patElapsed < 480) {
          const t = patElapsed / 480;
          const eased = easeOutBack(Math.min(1, t));
          bounceOffsetY = Math.sin(t * Math.PI) * -8;
          bounceScale = 1 + (1 - Math.abs(eased - 1)) * 0.08;
        } else {
          patStartRef.current = 0;
        }
      }

      const cx = DISPLAY_SPEC.width / 2;
      const cy = 132 + bounceOffsetY;
      const eyeGap = 42;
      const leftX = cx - eyeGap + lookCurrentX;
      const rightX = cx + eyeGap + lookCurrentX;
      const eyeY = cy + lookCurrentY;

      if (mood === "happy") {
        // Warm crescent arches
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        for (const ex of [leftX, rightX]) {
          ctx.beginPath();
          ctx.arc(ex, eyeY + 8, 22, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        }
        // Subtle mint/pink cheek dots
        ctx.fillStyle = secondaryColor;
        ctx.beginPath();
        ctx.arc(leftX - 24, eyeY + 26, 4.5, 0, Math.PI * 2);
        ctx.arc(rightX + 24, eyeY + 26, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (mood === "sleepy") {
        // Half-closed lids + floating Zzz
        ctx.fillStyle = primaryColor;
        for (const ex of [leftX, rightX]) {
          drawRoundedRect(ctx, ex - 22, eyeY + 2, 44, 10, 5);
          ctx.fill();
        }
        const floatT = (now % 2400) / 2400;
        ctx.fillStyle = secondaryColor;
        ctx.font = "700 13px monospace";
        ctx.globalAlpha = 1 - floatT * 0.65;
        ctx.fillText("Z", cx + 46, eyeY - 22 - floatT * 18);
        ctx.font = "700 10px monospace";
        ctx.fillText("z", cx + 58, eyeY - 34 - floatT * 18);
        ctx.globalAlpha = 1;
      } else if (mood === "sulky") {
        // Angled pout eyebrows + narrowed bars
        for (const [idx, ex] of [leftX, rightX].entries()) {
          ctx.save();
          ctx.translate(ex, eyeY);
          ctx.rotate(idx === 0 ? 0.24 : -0.24);
          ctx.fillStyle = secondaryColor;
          drawRoundedRect(ctx, -20, -14, 40, 26 * blinkScaleY, 9);
          ctx.fill();
          ctx.restore();
        }
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(cx, eyeY + 34, 9, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      } else if (mood === "focus") {
        // Sharp locked-in visor eyes + subtle inner highlight
        for (const ex of [leftX, rightX]) {
          ctx.fillStyle = primaryColor;
          drawRoundedRect(ctx, ex - 22, eyeY - 12, 44, 24 * blinkScaleY, 8);
          ctx.fill();
          ctx.fillStyle = "#000000";
          drawRoundedRect(ctx, ex - 7, eyeY - 5, 14, 10 * blinkScaleY, 3);
          ctx.fill();
          ctx.fillStyle = secondaryColor;
          ctx.beginPath();
          ctx.arc(ex, eyeY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mood === "fireworks") {
        // Starburst celebratory eyes + crisp geometric confetti particles (no blur)
        for (const ex of [leftX, rightX]) {
          ctx.fillStyle = primaryColor;
          drawRoundedRect(ctx, ex - 19, eyeY - 22, 38, 42 * blinkScaleY, 14);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(ex + 6, eyeY - 8, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        const cycle = (now % 1300) / 1300;
        const radius = 12 + easeOutBack(cycle) * 44;
        const alpha = 1 - cycle;
        ctx.globalAlpha = Math.max(0.15, alpha);
        for (let i = 0; i < 10; i++) {
          const angle = (i / 10) * Math.PI * 2 + now * 0.001;
          const px = cx + Math.cos(angle) * radius;
          const py = eyeY - 24 + Math.sin(angle) * (radius * 0.72);
          ctx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor;
          ctx.fillRect(px - 2.5, py - 2.5, 5, 5);
        }
        ctx.globalAlpha = 1;
      } else {
        // Default IDLE: expressive pill eyes with dual highlight dots
        const h = Math.max(4, 48 * blinkScaleY * bounceScale);
        const w = 38 * bounceScale;
        for (const ex of [leftX, rightX]) {
          ctx.fillStyle = primaryColor;
          drawRoundedRect(ctx, ex - w / 2, eyeY - h / 2, w, h, 15);
          ctx.fill();

          if (blinkScaleY > 0.45) {
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(ex - 6, eyeY - h * 0.18, 4.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = secondaryColor;
            ctx.beginPath();
            ctx.arc(ex + 7, eyeY + h * 0.16, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Subtle minimal mouth line (keeps >= 35% breathing room)
      if (mood === "idle" || mood === "happy") {
        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(cx, eyeY + 34, 8, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [mood, primaryColor, secondaryColor]);

  return (
    <canvas
      ref={canvasRef}
      width={DISPLAY_SPEC.width}
      height={DISPLAY_SPEC.height}
      aria-label={`DeskBuddy Living Face mood ${mood}`}
      className="block w-[240px] h-[280px] bg-black"
    />
  );
}
