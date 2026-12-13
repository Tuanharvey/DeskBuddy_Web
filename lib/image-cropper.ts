import { DISPLAY_SPEC } from "./deskbuddy-data";

export interface ProcessedWallpaperResult {
  croppedDataUrl: string;
  blob: Blob;
  isFallbackStatic: boolean;
  fallbackReason?: string;
  width: number;
  height: number;
}

const MAX_ANIMATED_BYTES = 2.5 * 1024 * 1024; // 2.5 MB threshold for smooth embedded/browser preview
const MAX_VIDEO_SECONDS = 6;

function drawCoverTo240x280(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number
): Promise<{ dataUrl: string; blob: Blob }> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    canvas.width = DISPLAY_SPEC.width;
    canvas.height = DISPLAY_SPEC.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      reject(new Error("Canvas 2D context unavailable."));
      return;
    }

    ctx.fillStyle = DISPLAY_SPEC.oledBlack;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const targetRatio = canvas.width / canvas.height;
    const srcRatio = srcWidth / Math.max(1, srcHeight);

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (srcRatio > targetRatio) {
      drawHeight = canvas.height;
      drawWidth = drawHeight * srcRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      drawWidth = canvas.width;
      drawHeight = drawWidth / srcRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    ctx.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);

    // Subtle top/bottom vignette to protect the 24px safe-area corners
    const topVignette = ctx.createLinearGradient(0, 0, 0, 56);
    topVignette.addColorStop(0, "rgba(0,0,0,0.42)");
    topVignette.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = topVignette;
    ctx.fillRect(0, 0, canvas.width, 56);

    const dataUrl = canvas.toDataURL("image/webp", 0.9);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to encode 240x280 wallpaper blob."));
          return;
        }
        resolve({ dataUrl, blob });
      },
      "image/webp",
      0.9
    );
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not decode image."));
    img.src = src;
  });
}

export async function cropImageUrlTo240x280(
  src: string
): Promise<ProcessedWallpaperResult> {
  const img = await loadImageElement(src);
  const { dataUrl, blob } = await drawCoverTo240x280(
    img,
    img.naturalWidth || DISPLAY_SPEC.width,
    img.naturalHeight || DISPLAY_SPEC.height
  );
  return {
    croppedDataUrl: dataUrl,
    blob,
    isFallbackStatic: false,
    width: DISPLAY_SPEC.width,
    height: DISPLAY_SPEC.height,
  };
}

export async function processWallpaperFile(
  file: File
): Promise<ProcessedWallpaperResult> {
  const isVideo = file.type.startsWith("video/");
  const isGif = file.type === "image/gif";
  const isImage = file.type.startsWith("image/");

  if (!isImage && !isVideo) {
    throw new Error("Please choose a PNG, JPG, WebP, GIF, or short MP4/WebM loop.");
  }

  if (isVideo) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.src = objectUrl;

      await new Promise<void>((resolve, reject) => {
        video.onloadeddata = () => resolve();
        video.onerror = () => reject(new Error("Video preview unsupported."));
      });

      const overBudget =
        file.size > MAX_ANIMATED_BYTES || video.duration > MAX_VIDEO_SECONDS;

      if (video.duration > 0.3) {
        video.currentTime = Math.min(0.4, video.duration * 0.2);
        await new Promise<void>((resolve) => {
          video.onseeked = () => resolve();
          setTimeout(resolve, 250);
        });
      }

      const { dataUrl, blob } = await drawCoverTo240x280(
        video,
        video.videoWidth || DISPLAY_SPEC.width,
        video.videoHeight || DISPLAY_SPEC.height
      );

      return {
        croppedDataUrl: dataUrl,
        blob,
        isFallbackStatic: true,
        fallbackReason: overBudget
          ? "Animated loop > 2.5MB/6s — lightweight static 240x280 keyframe applied."
          : "Video converted to 240x280 keyframe for smooth ESP32 flash preview.",
        width: DISPLAY_SPEC.width,
        height: DISPLAY_SPEC.height,
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);
    const { dataUrl, blob } = await drawCoverTo240x280(
      img,
      img.naturalWidth || DISPLAY_SPEC.width,
      img.naturalHeight || DISPLAY_SPEC.height
    );

    const gifFallback = isGif && file.size > MAX_ANIMATED_BYTES;
    return {
      croppedDataUrl: dataUrl,
      blob,
      isFallbackStatic: gifFallback,
      fallbackReason: gifFallback
        ? "GIF exceeded 2.5MB budget — optimized static 240x280 frame active."
        : undefined,
      width: DISPLAY_SPEC.width,
      height: DISPLAY_SPEC.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
