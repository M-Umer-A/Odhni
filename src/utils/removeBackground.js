/**
 * REMOVE WHITE BACKGROUND - FLOOD FILL APPROACH
 * This actually works with product photos
 */
export function removeBackground(imageUrl, threshold = 30) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const w = canvas.width;
        const h = canvas.height;

        // Get the background color from the top-left corner
        const bgR = data[0];
        const bgG = data[1];
        const bgB = data[2];

        // Use flood fill from all edges to find background
        const visited = new Uint8Array(w * h);
        const queue = [];
        
        // Add all edge pixels to queue
        for (let x = 0; x < w; x++) {
          queue.push(x); // top
          queue.push((h - 1) * w + x); // bottom
        }
        for (let y = 0; y < h; y++) {
          queue.push(y * w); // left
          queue.push(y * w + w - 1); // right
        }

        let head = 0;
        while (head < queue.length) {
          const p = queue[head++];
          if (visited[p]) continue;
          visited[p] = 1;
          
          const idx = p * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          
          // Check if pixel is similar to background
          const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
          if (diff < threshold * 3) {
            data[idx + 3] = 0; // Make transparent
            
            // Add neighbors
            const x = p % w;
            const y = Math.floor(p / w);
            if (x > 0) queue.push(p - 1);
            if (x < w - 1) queue.push(p + 1);
            if (y > 0) queue.push(p - w);
            if (y < h - 1) queue.push(p + w);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}