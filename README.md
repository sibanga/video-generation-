# 🎬 TransitionPro - [Video Transition Creator](https://video-generation-tool-seven.vercel.app/)

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-3.4-blue?style=for-the-badge&logo=tailwind-css" alt="Tailwind">
  <img src="https://img.shields.io/badge/Vite-5.0-purple?style=for-the-badge&logo=vite" alt="Vite">
</p>

<p align="center">
  A comprehensive web application for learning, previewing, and creating professional video transitions for YouTube Shorts, TikTok, and Reels.
</p>

---

## ✨ Features

- **12+ Transition Effects** - Zoom, Spin, Slide, Blur, Flash, Glitch, Fade, and more
- **Live Preview** - Real-time preview of all transition effects
- **Customizable Settings** - Adjust duration and easing functions
- **Code Export** - Get CSS code for web developers
- **Video Editor Guides** - Step-by-step tutorials for CapCut, Premiere Pro, DaVinci Resolve, After Effects, and InShot
- **Beginner Friendly** - Complete tutorial section for those new to video editing
- **Ready-to-Use Examples** - Pre-configured transition sets for different content types
- **Responsive Design** - Works on desktop and mobile devices

---

## 🚀 Demo

### Live Preview

The app features an interactive phone-frame preview where you can:
- Click on any transition card to select it
- Hover to preview the transition
- Use "Play Transition" button to trigger manually
- Enable auto-play for continuous preview

### Transition Effects Included

| Transition | Description | Best For |
|------------|-------------|----------|
| **Zoom In** | Scale up effect | Dramatic reveals |
| **Zoom Out** | Scale down effect | Scene transitions |
| **Spin** | 360° rotation | Dance videos |
| **Slide Left** | Horizontal slide left | Travel vlogs |
| **Slide Right** | Horizontal slide right | Story transitions |
| **Slide Up** | Vertical slide up | Tutorials |
| **Slide Down** | Vertical slide down | Countdowns |
| **Blur** | Blur in/out | Smooth transitions |
| **Flash** | White flash | Beat-synced cuts |
| **Glitch** | Digital distortion | Gaming content |
| **Fade** | Opacity transition | Professional edits |
| **Rotate Scale** | Combined rotation + scale | Dynamic effects |

---

## 🛠️ Tech Stack

- **React 18.2** - UI Framework
- **TypeScript 5.0** - Type safety
- **Tailwind CSS 3.4** - Styling
- **Vite 5.0** - Build tool
- **Framer Motion** - Animations (optional)

---

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Steps

```bash
# Clone the repository
git clone https://github.com/your-username/transitionpro.git

# Navigate to project directory
cd transitionpro

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🎯 How to Use

### 1. Select a Transition
Browse through the transition cards and click on any one to select it.

### 2. Customize Settings
Adjust the transition duration (0.2s - 2s) and choose an easing function:
- `ease` - Smooth start and end
- `ease-in` - Gradual start
- `ease-out` - Gradual end
- `linear` - Constant speed
- `ease-in-out` - Smooth both ends

### 3. Preview
Watch the live preview in the phone-frame mockup. Use manual trigger or enable auto-play.

### 4. Learn & Export
- **For Web Developers**: Copy the CSS code from the Export section
- **For Video Editors**: Follow step-by-step guides for your preferred editor
- **For Beginners**: Read the comprehensive tutorial section

---

## 📱 Creating Transitions in Video Editors

### CapCut (Mobile/PC)

1. **Import your clips** to the timeline
2. **Position playhead** where you want the transition
3. **Go to "Transitions"** tab
4. **Search for desired effect** (e.g., "Zoom", "Spin", "Blur")
5. **Drag and apply** to the cut between clips
6. **Adjust duration** by dragging edges

### Adobe Premiere Pro

1. **Place clips** on timeline
2. **Open "Effects"** panel
3. **Search "Video Transitions"** folder
4. **Drag desired transition** to cut point
5. **Adjust in "Effect Controls"** panel

### DaVinci Resolve

1. **Add clips** to timeline
2. **Open "Transitions"** tab
3. **Browse categories** (Dissolve, Zoom, Spin, etc.)
4. **Drag to timeline** between clips
5. **Customize in Inspector**

---

## 📂 Project Structure

```
transitionpro/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── TransitionCard.tsx  # Transition selection cards
│   │   ├── TransitionSettings.tsx  # Duration/easing settings
│   │   ├── PreviewPlayer.tsx  # Live preview player
│   │   ├── CodeExport.tsx     # CSS code & editor guides
│   │   ├── Examples.tsx       # Pre-made transition sets
│   │   └── Tutorial.tsx       # Beginner's guide
│   ├── data/
│   │   └── transitions.ts     # Transition definitions
│   ├── utils/
│   │   └── cn.ts              # Utility functions
│   ├── types/
│   │   └── index.ts           # TypeScript definitions
│   ├── App.tsx                # Main application
│   ├── main.tsx               # React entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🎓 Transition Tips for Viral Videos

### Timing is Everything
- **Fast transitions (0.2-0.5s)**: High energy, dance, gaming
- **Medium transitions (0.5-1s)**: Vlogs, tutorials
- **Slow transitions (1-2s)**: Cinematic, dramatic

### Match the Beat
- Sync transitions with music beats
- Use audio-reactive effects for more impact
- Practice with rhythm games to improve timing

### Popular Transition Combinations
1. **Punch Zoom + Flash** - Most popular on TikTok
2. **Spin + Blur** - Dynamic dance transitions
3. **Glitch + Speed Ramp** - Gaming montages
4. **Slide + Object** - Creative storytelling

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Inspired by popular YouTube Shorts and TikTok transitions
- Built with modern web technologies
- Designed for content creators of all skill levels

---

<p align="center">
  Made with ❤️ for content creators everywhere
</p>
