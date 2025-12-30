const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ----------------- Сніг -----------------
class Snowflake {
    constructor(layer) {
        this.layer = layer;
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * (this.layer+1) + this.layer;
        this.speed = Math.random() * 0.5 * (this.layer+1) + 0.2;
        this.alpha = 0.5 + Math.random()*0.5;
    }
    update() {
        this.y += this.speed;
        this.x += Math.sin(Date.now()/200 + this.y/50) * 0.5;
        if(this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
        ctx.fill();
    }
}

const snowflakes = [];
for(let l=0; l<3; l++){
    for(let i=0; i<70; i++){
        snowflakes.push(new Snowflake(l));
    }
}

// ----------------- Зірка -----------------
function drawStar(x, y, radius, points = 5) {
    const pulse = 0.5 + 0.5 * Math.sin(Date.now()/200);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Date.now()/500);
    ctx.globalAlpha = 0.7 + 0.3 * pulse;

    // світіння
    const gradient = ctx.createRadialGradient(0, 0, radius/2, 0, 0, radius*2);
    gradient.addColorStop(0, 'rgba(255,255,100,0.6)');
    gradient.addColorStop(1, 'rgba(255,255,100,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, radius*2, 0, Math.PI*2);
    ctx.fill();

    // зірка
    ctx.beginPath();
    for(let i=0; i<points*2; i++) {
        const angle = (Math.PI / points) * i;
        const r = i % 2 === 0 ? radius : radius/2;
        ctx.lineTo(Math.cos(angle)*r, Math.sin(angle)*r);
    }
    ctx.closePath();
    ctx.fillStyle = 'yellow';
    ctx.fill();
    ctx.restore();
}

// ----------------- Гірлянда -----------------
const lights = [];
for(let i=0; i<10; i++){
    lights.push({x: 50 + i*70, y: 50});
}
const colors = ['red','yellow','blue','green'];

function drawGarland(){
    lights.forEach((light, i) => {
        const shift = i * 0.5;
        const alpha = 0.5 + 0.5 * Math.sin(Date.now()/300 + shift);
        ctx.beginPath();
        const wave = Math.sin(Date.now()/500 + i/2) * 5;
        ctx.arc(light.x, light.y + wave, 10, 0, Math.PI*2);
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = alpha;
        ctx.fill();
    });
    ctx.globalAlpha = 1;
}

let textOpacity = 0;
let textScale = 0;

function drawText() {
    const time = Date.now() % 13000;
    if(time < 3000){
        textOpacity = time/3000;
        textScale = 0.5 + 0.5*(time/3000);
    } else if(time < 10000){
        textOpacity = 1;
        textScale = 1;
    } else {
        textOpacity = 1 - (time-10000)/3000;
        textScale = 1 - 0.3*((time-10000)/3000);
    }

    ctx.save();
    ctx.globalAlpha = textOpacity;
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 6;
    ctx.font = `${80*textScale}px "Lucida Console", sans-serif`;
    ctx.textAlign = 'center';
    ctx.strokeText('Happy New Year!', canvas.width/2, canvas.height/2);
    ctx.fillText('Happy New Year!', canvas.width/2, canvas.height/2);
    ctx.restore();
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    
    snowflakes.forEach(s => { s.update(); s.draw(); });
    drawStar(canvas.width-150, 150, 30);
    drawGarland();
    drawText();

    requestAnimationFrame(animate);
}

animate();


window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

