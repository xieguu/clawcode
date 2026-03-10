// 🌌 霓虹宇宙：粒子之旅 - 游戏主逻辑

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 游戏状态
let particles = [];
let mouseX = 0;
let mouseY = 0;
let isMouseDown = false;
let combo = 0;
let score = 0;
let currentColor = 'cyan';
let lastEffectTime = 0;

// 颜色配置
const colorSchemes = {
    cyan: {
        primary: '#00f2fe',
        secondary: '#4facfe',
        glow: 'rgba(0, 242, 254, 0.8)'
    },
    purple: {
        primary: '#667eea',
        secondary: '#764ba2',
        glow: 'rgba(102, 126, 234, 0.8)'
    },
    pink: {
        primary: '#f093fb',
        secondary: '#f5576c',
        glow: 'rgba(240, 147, 251, 0.8)'
    },
    gold: {
        primary: '#feca57',
        secondary: '#ff9f43',
        glow: 'rgba(254, 202, 87, 0.8)'
    },
    green: {
        primary: '#10dc60',
        secondary: '#00b894',
        glow: 'rgba(16, 220, 96, 0.8)'
    }
};

// 粒子类
class Particle {
    constructor(x, y, type = 'normal') {
        this.x = x;
        this.y = y;
        this.type = type;
        this.color = colorSchemes[currentColor];
        
        // 根据类型设置不同的属性
        if (type === 'normal') {
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = (Math.random() - 0.5) * 4;
            this.size = Math.random() * 4 + 2;
            this.life = 100;
            this.decay = Math.random() * 0.5 + 0.5;
        } else if (type === 'spark') {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 8 + 4;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.size = Math.random() * 3 + 1;
            this.life = 80;
            this.decay = 1.5;
        } else if (type === 'trail') {
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2 + 1;
            this.size = Math.random() * 2 + 1;
            this.life = 150;
            this.decay = 0.3;
        } else if (type === 'glow') {
            this.vx = (Math.random() - 0.5) * 1;
            this.vy = (Math.random() - 0.5) * 1;
            this.size = Math.random() * 8 + 4;
            this.life = 60;
            this.decay = 0.8;
        }
        
        this.maxLife = this.life;
        this.hue = Math.random() * 30 - 15; // 色相变化
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        
        // 重力效果
        if (this.type === 'trail') {
            this.vy += 0.05;
        }
        
        // 摩擦力
        this.vx *= 0.99;
        this.vy *= 0.99;
        
        // 边界反弹
        if (this.x < 0 || this.x > canvas.width) {
            this.vx *= -0.8;
            this.x = Math.max(0, Math.min(canvas.width, this.x));
        }
        if (this.y < 0 || this.y > canvas.height) {
            this.vy *= -0.8;
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
    }
    
    draw() {
        const lifeRatio = this.life / this.maxLife;
        const alpha = lifeRatio * 0.8;
        
        ctx.save();
        
        // 发光效果
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color.glow;
        
        // 渐变填充
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size
        );
        
        gradient.addColorStop(0, this.color.primary);
        gradient.addColorStop(0.5, this.color.secondary);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.globalAlpha = alpha;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // 添加闪烁效果
        if (Math.random() < 0.1 && lifeRatio > 0.5) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
}

// 特殊效果类
class Effect {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.life = 100;
        this.size = 0;
        this.maxSize = type === 'supernova' ? 300 : 200;
    }
    
    update() {
        this.life -= 2;
        if (this.type === 'supernova') {
            this.size = (100 - this.life) * 3;
        } else {
            this.size = Math.sin((100 - this.life) / 100 * Math.PI) * this.maxSize;
        }
    }
    
    draw() {
        if (this.life <= 0) return;
        
        ctx.save();
        ctx.globalAlpha = this.life / 100;
        
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size
        );
        
        if (this.type === 'supernova') {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(0.3, colorSchemes[currentColor].primary);
            gradient.addColorStop(0.6, colorSchemes[currentColor].secondary);
            gradient.addColorStop(1, 'transparent');
        } else {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
            gradient.addColorStop(0.5, colorSchemes[currentColor].glow);
            gradient.addColorStop(1, 'transparent');
        }
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

let effects = [];

// 创建粒子
function createParticles(x, y, count = 5, type = 'normal') {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, type));
    }
    updateStats();
}

// 创建星云爆发
function createNebula() {
    const x = canvas.width / 2 + (Math.random() - 0.5) * 400;
    const y = canvas.height / 2 + (Math.random() - 0.5) * 300;
    
    effects.push(new Effect(x, y, 'nebula'));
    
    for (let i = 0; i < 150; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 150;
        const px = x + Math.cos(angle) * dist;
        const py = y + Math.sin(angle) * dist;
        createParticles(px, py, 1, 'glow');
    }
    
    addScore(50);
    showCombo('星云!');
}

// 创建超新星
function createSupernova() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    
    effects.push(new Effect(x, y, 'supernova'));
    
    for (let i = 0; i < 200; i++) {
        createParticles(x, y, 1, 'spark');
    }
    
    addScore(100);
    showCombo('超新星!');
}

// 创建银河漩涡
function createGalaxy() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    for (let i = 0; i < 100; i++) {
        const angle = (i / 100) * Math.PI * 6;
        const dist = (i / 100) * 250;
        const x = centerX + Math.cos(angle) * dist;
        const y = centerY + Math.sin(angle) * dist;
        
        const particle = new Particle(x, y, 'trail');
        particle.vx = -Math.sin(angle) * 2;
        particle.vy = Math.cos(angle) * 2;
        particles.push(particle);
    }
    
    updateStats();
    addScore(75);
    showCombo('银河!');
}

// 创建彩虹雨
function createRainbow() {
    const originalColor = currentColor;
    const colors = ['cyan', 'purple', 'pink', 'gold', 'green'];
    
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * canvas.width;
        currentColor = colors[Math.floor(Math.random() * colors.length)];
        createParticles(x, -10, 2, 'trail');
    }
    
    currentColor = originalColor;
    addScore(60);
    showCombo('彩虹!');
}

// 清空画布
function clearCanvas() {
    particles = [];
    effects = [];
    combo = 0;
    updateStats();
}

// 选择颜色
function selectColor(color) {
    currentColor = color;
    document.querySelectorAll('.color-option').forEach(opt => {
        opt.classList.remove('active');
    });
    document.querySelector(`[data-color="${color}"]`).classList.add('active');
}

// 添加分数
function addScore(points) {
    score += points * (1 + combo / 10);
    combo++;
    updateStats();
}

// 显示连击
function showCombo(text) {
    const display = document.getElementById('comboDisplay');
    display.textContent = `${text} x${combo}!`;
    display.style.color = colorSchemes[currentColor].primary;
    display.classList.remove('show');
    void display.offsetWidth; // 触发重排
    display.classList.add('show');
    
    setTimeout(() => {
        display.classList.remove('show');
    }, 500);
}

// 更新统计
function updateStats() {
    document.getElementById('particleCount').textContent = particles.length;
    document.getElementById('combo').textContent = combo;
    document.getElementById('score').textContent = Math.floor(score);
}

// 鼠标事件
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    
    if (isMouseDown) {
        createParticles(mouseX, mouseY, 3, 'normal');
        addScore(1);
    } else {
        createParticles(mouseX, mouseY, 1, 'trail');
    }
});

canvas.addEventListener('mousedown', () => {
    isMouseDown = true;
    createParticles(mouseX, mouseY, 10, 'spark');
});

canvas.addEventListener('mouseup', () => {
    isMouseDown = false;
});

canvas.addEventListener('mouseleave', () => {
    isMouseDown = false;
});

// 触摸支持
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
    createParticles(mouseX, mouseY, 3, 'normal');
});

// 游戏主循环
function gameLoop() {
    // 半透明背景实现拖尾效果
    ctx.fillStyle = 'rgba(10, 10, 30, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 更新和绘制效果
    effects = effects.filter(effect => {
        effect.update();
        effect.draw();
        return effect.life > 0;
    });
    
    // 更新和绘制粒子
    particles = particles.filter(particle => {
        particle.update();
        particle.draw();
        return particle.life > 0;
    });
    
    // 连击衰减
    if (combo > 0 && Math.random() < 0.01) {
        combo = Math.max(0, combo - 1);
        updateStats();
    }
    
    requestAnimationFrame(gameLoop);
}

// 背景星星
function createBackgroundStars() {
    ctx.fillStyle = 'rgba(10, 10, 30, 1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < 200; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 1.5;
        const alpha = Math.random() * 0.5 + 0.3;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 初始化
createBackgroundStars();
gameLoop();

// 自动演示效果
setInterval(() => {
    if (particles.length < 50) {
        const effects = [createNebula, createSupernova, createGalaxy];
        effects[Math.floor(Math.random() * effects.length)]();
    }
}, 5000);

console.log('🌌 霓虹宇宙：粒子之旅 已启动！');
console.log('💡 提示：移动鼠标创造轨迹，点击加速，尝试不同颜色和效果组合！');
