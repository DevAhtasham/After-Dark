# After Dark - Life Simulation Game

A AAA-quality web-based 3D lifestyle roleplay simulation game built with React, Three.js, and Tailwind CSS. Experience an immersive open world with third-person character control, dynamic day/night cycles, and meaningful life choices.

## 🎮 Game Features

### 🌍 Immersive 3D World
- **Large Open Map**: Explore a detailed city with roads, sidewalks, parks, and neighborhoods
- **Dynamic Sky**: Real-time day/night cycle with sunrise, sunset, and starry nights
- **Weather Effects**: Moving clouds, atmospheric lighting
- **Natural Elements**: Trees, grass, lakes, fountains, benches, street lamps
- **Realistic Buildings**: Detailed 3D structures for Home, School, University, Hospital, Cafe, Office, Mall

### 🧍 Player Character
- **Full Humanoid Body**: Head, torso, arms, legs with proper proportions
- **Walk/Run Animations**: Smooth procedural animations
- **Gender Selection**: Male or female character models
- **Third-Person Camera**: Smooth follow camera with mouse rotation and zoom

### 🎮 Controls
- **WASD**: Move character
- **Shift**: Run
- **Right Click + Drag**: Rotate camera
- **Scroll Wheel**: Zoom in/out
- **Walk near buildings**: Context actions appear

### Life Phases
- **Child (0-12)**: Learn, play, and grow
- **Teen (13-17)**: School, friends, and first experiences
- **Adult (18+)**: Careers, relationships, and life choices

### Core Systems
- **Stats Management**: Health, Happiness, Money, Reputation, Mental Health, Education, Fitness, Creativity
- **Age Progression**: Experience life year by year with meaningful choices
- **Career System**: 6+ careers including Office Worker, Business Owner, Film Star, Model, Freelancer
- **Relationship System**: Make friends, date, get married, or have affairs
- **Event System**: 20+ dynamic events based on age and life circumstances
- **Time System**: Day/night cycle affects gameplay and atmosphere

### Content Guidelines
- ✅ Implied/fade-to-black intimacy
- ✅ Relationships and dating
- ✅ Adult careers (tastefully named)
- ❌ No explicit content
- ❌ No nudity
- ❌ No graphic descriptions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 🎯 How to Play

1. **Character Creation**: Choose your name and gender
2. **Explore the City**: Click on buildings to visit different locations
3. **Take Actions**: Each location offers different activities
4. **Manage Stats**: Keep your character healthy, happy, and successful
5. **Age Up**: Progress through life phases when ready
6. **Make Choices**: Events will appear with consequences
7. **Build Relationships**: Meet people and form connections
8. **Choose Career**: At 18+, select from various career paths

## 📁 Project Structure

```
After Dark/
├── src/
│   ├── components/          # UI Components
│   │   ├── CharacterSelect.jsx
│   │   ├── EventModal.jsx
│   │   ├── CareerPanel.jsx
│   │   └── RelationshipPanel.jsx
│   ├── ui/                  # Minimal HUD & Floating UI
│   │   ├── MinimalHUD.jsx
│   │   ├── FloatingMenu.jsx
│   │   └── Minimap.jsx
│   ├── world/               # 3D World Components
│   │   ├── Terrain.jsx      # Ground, roads, sidewalks
│   │   ├── Buildings.jsx    # All building models
│   │   ├── Environment.jsx  # Trees, parks, water, props
│   │   └── Sky.jsx          # Dynamic sky, clouds, lighting
│   ├── characters/          # Player & NPC Systems
│   │   ├── PlayerCharacter.jsx
│   │   └── PlayerController.jsx
│   ├── scenes/              # Main Game Scene
│   │   └── GameWorld.jsx
│   ├── systems/             # Game Logic
│   │   ├── GameState.js
│   │   └── RelationshipSystem.js
│   ├── data/                # Game Data
│   │   ├── careers.js
│   │   ├── locations.js
│   │   └── events.js
│   ├── App.jsx              # Main App Component
│   ├── main.jsx             # Entry Point
│   └── index.css            # Global Styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Tech Stack

- **Frontend**: React 18
- **3D Graphics**: Three.js + React Three Fiber
- **3D Helpers**: @react-three/drei
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: Custom GameStateManager with LocalStorage persistence

## 🎨 Game Design

### Stats System
Each stat ranges from 0-100 and affects gameplay:
- **Health**: Physical wellbeing
- **Happiness**: Overall life satisfaction
- **Money**: Financial resources
- **Reputation**: Social standing
- **Mental Health**: Psychological wellbeing
- **Education**: Knowledge and skills
- **Fitness**: Physical condition
- **Creativity**: Artistic abilities

### Career System
Careers have requirements and effects:
- Salary (monthly income)
- Fame impact
- Reputation impact
- Mental health impact
- Stress level

### Relationship System
- Attraction and compatibility meters
- Relationship progression: Friend → Romantic → Dating → Married
- Relationship events and choices
- Affairs with reputation consequences

## 🔮 Future Enhancements

- [ ] Multiplayer support
- [ ] Backend integration
- [ ] AI-powered NPCs
- [ ] More locations and careers
- [ ] Achievement system
- [ ] Save/load multiple games
- [ ] Mobile responsive design
- [ ] Sound effects and music
- [ ] More detailed 3D models
- [ ] Mini-games

## 📝 License

This project is for educational and entertainment purposes.

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## ⚠️ Content Warning

This game contains mature themes and is intended for players 18+. All adult content is implied and text-based only.
