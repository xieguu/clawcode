# 🌌 霓虹宇宙：粒子之旅 (Neon Universe: Particle Journey)

一款交互式粒子艺术游戏，在浏览器中创造绚丽的星际视觉效果。

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ 特性

- 🎨 **5 种霓虹配色主题** - 青色、紫色、粉色、金色、绿色
- 🎆 **4 种特效** - 星云爆发、超新星、银河漩涡、彩虹雨
- 🖱️ **即时互动** - 鼠标移动创造轨迹，点击触发爆发
- 🔥 **连击系统** - 连续操作获得更高分数
- 📱 **响应式设计** - 支持鼠标和触摸设备
- ⚡ **60FPS 流畅动画** - 优化的粒子渲染系统

## 🚀 快速开始

### 方法一：直接打开
直接双击 `index.html` 文件在浏览器中打开即可。

### 方法二：本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js
npx http-server
```

然后访问 `http://localhost:8000`

## 🎮 玩法说明

| 操作 | 效果 |
|------|------|
| 鼠标移动 | 产生粒子轨迹 |
| 鼠标点击 | 加速粒子爆发 |
| 颜色按钮 | 切换粒子颜色主题 |
| 特效按钮 | 触发特殊视觉效果 |

## 🛠️ 技术栈

- HTML5 Canvas
- Vanilla JavaScript (ES6+)
- CSS3 动画与渐变

## 📁 项目结构

```
clawcode/
├── index.html          # 主页面
├── game.js             # 游戏逻辑
├── PRODUCT_REPORT.md   # 产品技术报告
├── README.md           # 本文件
└── .gitignore          # Git 忽略文件
```

## 🎯 开发说明

### 添加新粒子类型
在 `game.js` 中的 `Particle` 类中添加新的 type 分支。

### 添加新特效
在 `game.js` 中添加新的 effect 函数，并在 HTML 中添加对应按钮。

### 修改配色
在 `game.js` 的 `colorSchemes` 对象中添加新的颜色配置。

## 📄 许可证

MIT License

## 🙏 致谢

感谢所有为开源社区贡献的开发者！

---

**在线体验** | **报告文档** | **反馈问题**
