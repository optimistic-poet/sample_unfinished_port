export function generateFrontCardImage() {
  const canvas = document.createElement('canvas');
  const W = 1024, H = 1536;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#0F2847');
  grad.addColorStop(0.45, '#1A3A5C');
  grad.addColorStop(1, '#0F2847');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.beginPath();
  ctx.arc(W / 2, H / 2 - 40, 180, 0, Math.PI * 2);
  ctx.fillStyle = '#0A1628';
  ctx.fill();
  ctx.font = '160px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('👩🏻', W / 2, H / 2 - 30);

  return canvas.toDataURL('image/png');
}

export function generateBackCardImage() {
  const canvas = document.createElement('canvas');
  const W = 1024, H = 1536;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0A1628';
  ctx.fillRect(0, 0, W, H);

  const grad2 = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 600);
  grad2.addColorStop(0, 'rgba(255,107,107,0.2)');
  grad2.addColorStop(1, 'transparent');
  ctx.fillStyle = grad2;
  ctx.fillRect(0, 0, W, H);

  ctx.font = 'bold 36px JetBrains Mono, monospace';
  ctx.fillStyle = '#FF6B6B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('// TOOLKIT', W / 2, 160);

  const tools = [
    { name: 'Python', icon: '🐍', color: '#3776AB' },
    { name: 'C++', icon: '⚡', color: '#00599C' },
    { name: 'React', icon: '⚛', color: '#61DAFB' },
    { name: 'Git', icon: '🌿', color: '#F05032' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
    { name: 'TensorFlow', icon: '🧠', color: '#FF6F00' },
    { name: 'MongoDB', icon: '🍃', color: '#47A248' },
    { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
    { name: 'Node.js', icon: '🟢', color: '#339933' },
    { name: 'OpenCV', icon: '👁', color: '#5C3EE8' },
  ];

  const cols = 2, rows = Math.ceil(tools.length / cols);
  const cellW = 360, cellH = 110;
  const gridW = cols * cellW;
  const gridStartX = (W - gridW) / 2;
  const gridStartY = 280;

  tools.forEach((t, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gridStartX + col * cellW + (cellW - 300) / 2;
    const y = gridStartY + row * (cellH + 20);

    ctx.beginPath();
    ctx.roundRect(x, y, 300, cellH, 16);
    ctx.fillStyle = 'rgba(15,40,71,0.7)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = '40px serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.icon, x + 20, y + cellH / 2);

    ctx.font = '22px Inter, sans-serif';
    ctx.fillStyle = '#E8F0F8';
    ctx.textAlign = 'left';
    ctx.fillText(t.name, x + 75, y + cellH / 2);

    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillStyle = t.color;
    ctx.fillText('▸ ' + t.name.toLowerCase(), x + 75, y + cellH / 2 + 28);
  });

  return canvas.toDataURL('image/png');
}
