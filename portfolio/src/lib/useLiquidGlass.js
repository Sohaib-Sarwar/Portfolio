import { useEffect } from 'react';

/* Real refraction for a glass bar, the way Apple's Liquid Glass bends what is behind its
   edge. A displacement map describes a rounded lens: neutral in the middle, bending inwards
   along the rim. Red moves pixels sideways, green moves them up and down.
   Only Chromium can use an SVG filter as a backdrop, so other browsers keep the CSS blur. */
const canRefract = () =>
  /Chrome\//.test(navigator.userAgent) && window.matchMedia('(min-width: 1025px)').matches;

function lensMap(w, h, radius, rim) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Distance to the rounded edge, and the direction pointing out of it
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.max(Math.abs(px) - (w / 2 - radius), 0);
      const qy = Math.max(Math.abs(py) - (h / 2 - radius), 0);
      const len = Math.hypot(qx, qy) || 1;
      const depth = radius - len;
      const t = Math.max(0, Math.min(1, 1 - depth / rim));
      const bend = 1 - Math.sqrt(1 - t * t); // profile of a curved glass edge
      const i = (y * w + x) * 4;
      img.data[i] = 128 - Math.sign(px) * (qx / len) * bend * 127;
      img.data[i + 1] = 128 - Math.sign(py) * (qy / len) * bend * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export function useLiquidGlass(barRef, imageRef) {
  useEffect(() => {
    const bar = barRef.current;
    const image = imageRef.current;
    if (!bar || !image) return undefined;
    let size = '';
    const update = () => {
      if (!canRefract()) {
        bar.classList.remove('glass--lens');
        size = '';
        return;
      }
      const w = Math.round(bar.offsetWidth);
      const h = Math.round(bar.offsetHeight);
      if (!w || !h || size === `${w}x${h}`) return;
      size = `${w}x${h}`;
      image.setAttribute('href', lensMap(w, h, h / 2, h * 0.42));
      image.setAttribute('width', w);
      image.setAttribute('height', h);
      bar.classList.add('glass--lens');
    };
    const ro = new ResizeObserver(update);
    ro.observe(bar);
    return () => ro.disconnect();
  }, [barRef, imageRef]);
}
