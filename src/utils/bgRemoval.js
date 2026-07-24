// ---------------------------------------------------------------------
// PRIMARY METHOD: canvas-based near-white removal.
//
// These product photos are clean studio shots on a solid white background,
// so a fast, deterministic canvas threshold works more reliably here than
// full ML segmentation — and it's instant, with zero external downloads.
// Edge pixels are feathered (partial alpha) rather than hard-cut, so the
// garment edge doesn't look jagged once composited onto the mannequin.
// ---------------------------------------------------------------------
function removeWhiteBackgroundCanvas(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const { width, height } = canvas;
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const n = width * height;

        // Strict "is this pixel the flat white studio backdrop" test.
        // Real backdrop is near-flat white; fabric — even ivory/cream —
        // has shading, folds, and embroidery that break this strict band.
        const isBackdropWhite = (idx) => {
          const r = data[idx], g = data[idx + 1], b = data[idx + 2];
          const min = Math.min(r, g, b);
          const max = Math.max(r, g, b);
          return min > 236 && max - min < 10;
        };

        // Flood-fill (BFS) starting only from the image border, so we only
        // ever erase background that's *connected* to the edge of the photo.
        // Any near-white pixel fully enclosed inside the garment (like ivory
        // fabric) is never reached and stays opaque, no matter its color.
        const isBackground = new Uint8Array(n);
        const visited = new Uint8Array(n);
        const queue = new Int32Array(n);
        let qHead = 0;
        let qTail = 0;

        const tryEnqueue = (x, y) => {
          if (x < 0 || x >= width || y < 0 || y >= height) return;
          const p = y * width + x;
          if (visited[p]) return;
          visited[p] = 1;
          const idx = p * 4;
          if (isBackdropWhite(idx)) {
            isBackground[p] = 1;
            queue[qTail++] = p;
          }
        };

        for (let x = 0; x < width; x++) {
          tryEnqueue(x, 0);
          tryEnqueue(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          tryEnqueue(0, y);
          tryEnqueue(width - 1, y);
        }

        while (qHead < qTail) {
          const p = queue[qHead++];
          const x = p % width;
          const y = (p / width) | 0;
          tryEnqueue(x + 1, y);
          tryEnqueue(x - 1, y);
          tryEnqueue(x, y + 1);
          tryEnqueue(x, y - 1);
        }

        // Feather a soft edge: pixels adjacent to background get partial
        // alpha so the garment silhouette doesn't look hard-cut/jagged.
        for (let p = 0; p < n; p++) {
          if (!isBackground[p]) continue;
          const idx = p * 4;
          data[idx + 3] = 0;
        }
        const width4 = width;
        for (let p = 0; p < n; p++) {
          if (isBackground[p]) continue;
          const x = p % width4;
          const y = (p / width4) | 0;
          let bgNeighbors = 0;
          if (x > 0 && isBackground[p - 1]) bgNeighbors++;
          if (x < width - 1 && isBackground[p + 1]) bgNeighbors++;
          if (y > 0 && isBackground[p - width4]) bgNeighbors++;
          if (y < height - 1 && isBackground[p + width4]) bgNeighbors++;
          if (bgNeighbors > 0) {
            const idx = p * 4;
            data[idx + 3] = Math.round(data[idx + 3] * (1 - bgNeighbors * 0.18));
          }
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob) return reject(new Error('canvas toBlob failed'));
          resolve(URL.createObjectURL(blob));
        }, 'image/png');
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = reject;
    img.src = src;
  });
}

// ---------------------------------------------------------------------
// OPTIONAL UPGRADE PATH: @imgly/background-removal (full ML segmentation).
// Kept available for future use on photos with busier/non-white backgrounds,
// where a simple threshold won't cut it. Dynamically imported so its ~24MB
// WASM runtime is never downloaded unless this function is actually called.
// Not used by default — see README.
// ---------------------------------------------------------------------
export async function getTransparentImageML(src) {
  const { removeBackground } = await import('@imgly/background-removal');
  const blob = await removeBackground(src, {
    model: 'isnet_fp16',
    output: { format: 'image/png', quality: 0.9 },
  });
  return URL.createObjectURL(blob);
}

const cache = new Map();
const inFlight = new Map();

export async function getTransparentImage(src) {
  if (cache.has(src)) return cache.get(src);
  if (inFlight.has(src)) return inFlight.get(src);

  const promise = removeWhiteBackgroundCanvas(src)
    .then((url) => {
      cache.set(src, url);
      inFlight.delete(src);
      return url;
    })
    .catch((err) => {
      inFlight.delete(src);
      throw err;
    });

  inFlight.set(src, promise);
  return promise;
}

export function isCached(src) {
  return cache.has(src);
}
