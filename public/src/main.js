const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

ctx.fillStyle = '#1b1035';
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = '#fff';
ctx.font = '24px monospace';
ctx.fillText('Desert Thief', 20, 40);
