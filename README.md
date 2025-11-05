# 🧬 CellEvo - Evolution Simulation

A graphical evolution simulation that demonstrates natural selection, genetic inheritance, and adaptation in real-time. Watch as simple cells compete for resources, reproduce, mutate, and evolve into diverse populations with unique traits.

![CellEvo Simulation](https://img.shields.io/badge/status-alpha-orange) ![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### Current Features (v0.1.0)

- **Genetic System**: Each cell has a unique genome controlling:
  - Size (affects visibility and energy consumption)
  - Speed (movement rate and energy cost)
  - Energy efficiency (resource utilization)
  - Reproduction threshold (when to create offspring)
  - Color (visual genetic marker)

- **Natural Selection**: Cells compete for limited food resources
- **Mutation**: Offspring inherit parent genes with random mutations (~10% chance per trait)
- **Evolution**: Observable trait changes over generations
- **Real-time Visualization**: Beautiful canvas rendering with glowing effects
- **Statistics Tracking**: Population, generation, averages, and more
- **Interactive Controls**: Pause, reset, and speed adjustment

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd cellevo

# Install dependencies (currently none required!)
npm install

# Start the server
npm start
```

### Running the Simulation

1. Start the server: `npm start`
2. Open your browser to `http://localhost:3000`
3. Watch evolution happen!

### Controls

- **SPACE** - Pause/Resume simulation
- **R** - Reset simulation to initial state
- **Speed Slider** - Adjust simulation speed (10-120 FPS)

## 🏗️ Architecture

```
cellevo/
├── src/
│   ├── Cell.js         # Cell organism with genetics
│   ├── Food.js         # Food resource system
│   ├── Environment.js  # World management & evolution
│   ├── Renderer.js     # Canvas visualization
│   └── Simulation.js   # Main simulation controller
├── public/
│   └── index.html      # Web interface
├── server.js           # HTTP server
└── package.json
```

### Core Components

#### Cell (`src/Cell.js`)
- Represents individual organisms
- Manages genetic traits and inheritance
- Handles movement, energy consumption, and reproduction
- Implements mutation during reproduction

#### Environment (`src/Environment.js`)
- Manages population of cells
- Spawns and manages food resources
- Handles reproduction and death
- Tracks statistics and evolution metrics
- Implements natural selection through energy-based survival

#### Renderer (`src/Renderer.js`)
- Visualizes cells with color-coded genetics
- Draws food resources
- Displays real-time statistics
- Creates visual effects (glows, trails)

#### Simulation (`src/Simulation.js`)
- Main game loop controller
- Handles user input
- Coordinates environment and rendering
- Manages timing and frame rate

## 🧬 How Evolution Works

1. **Initial Population**: Cells spawn with random genetic traits
2. **Resource Competition**: Cells must find food to survive
3. **Energy Management**: Movement and metabolism consume energy
4. **Reproduction**: Cells with enough energy create offspring
5. **Genetic Inheritance**: Offspring inherit parent genes
6. **Mutation**: Small random changes occur in offspring genes
7. **Natural Selection**: Poorly adapted cells die, successful cells thrive
8. **Evolution**: Over generations, beneficial traits become more common

### Observable Evolutionary Phenomena

- **Trait optimization**: Average size, speed, and efficiency stabilize
- **Color clustering**: Successful lineages share similar colors
- **Adaptation**: Population characteristics shift based on environment
- **Genetic drift**: Random mutations create diversity
- **Survival of the fittest**: Better-adapted cells dominate

## 📊 Statistics Explained

- **Population**: Current number of living cells
- **Generation**: Highest generation number alive
- **Avg Energy**: Average energy level across all cells
- **Avg Size**: Mean cell size (genetic trait)
- **Avg Speed**: Mean movement speed (genetic trait)
- **Avg Age**: Average time cells have been alive
- **Food**: Number of food items available
- **Total Born**: Cumulative cells created
- **Total Died**: Cumulative cells that died

## 🛠️ Next Steps & Future Enhancements

### Phase 1: Enhanced Evolution (Recommended Next)

- [ ] **Predator-Prey Dynamics**: Add herbivore/carnivore cell types
- [ ] **Environmental Pressures**: Varying food availability, temperature zones
- [ ] **Advanced Genetics**: Multi-gene traits, dominant/recessive genes
- [ ] **Sexual Reproduction**: Two-parent reproduction with gene crossover
- [ ] **Speciation**: Track and visualize distinct species formation

### Phase 2: Advanced Features

- [ ] **Data Visualization**: Charts showing trait evolution over time
- [ ] **Save/Load System**: Export and import simulation states
- [ ] **Recording**: Capture and replay simulation runs
- [ ] **Parameter Tuning**: UI for adjusting mutation rates, food spawn rates
- [ ] **Multiple Environments**: Different biomes with unique challenges

### Phase 3: Interactivity

- [ ] **Click to Inspect**: View individual cell genetics and lineage
- [ ] **Manual Selection**: Add/remove cells, place food
- [ ] **Scenario Editor**: Create custom starting conditions
- [ ] **Challenges**: Predefined scenarios to solve
- [ ] **Genetic Engineering**: Manually design cell genes

### Phase 4: Performance & Scale

- [ ] **Spatial Partitioning**: Quadtree for collision detection
- [ ] **WebGL Rendering**: Support for thousands of cells
- [ ] **Web Workers**: Multi-threaded simulation
- [ ] **Optimization**: Profiling and performance improvements

### Phase 5: Polish & Distribution

- [ ] **Tutorial System**: Interactive guide for new users
- [ ] **Sound Effects**: Audio feedback for events
- [ ] **Mobile Support**: Touch controls and responsive design
- [ ] **Sharing**: Export screenshots and statistics
- [ ] **Documentation**: API docs and developer guide

## 🎨 Customization Ideas

### Easy Modifications

1. **Change mutation rate**: Adjust `mutationRate` in `Cell.js:49`
2. **More/fewer starting cells**: Modify `initialPopulation` in `Environment.js:18`
3. **Adjust food abundance**: Change `foodSpawnRate` in `Environment.js:23`
4. **Canvas size**: Edit width/height in `public/index.html:169`
5. **Visual style**: Customize colors and effects in `Renderer.js`

### Experimental Features

- Add obstacles/walls that cells must navigate around
- Implement cell memory (remember food locations)
- Add day/night cycles affecting behavior
- Create toxic food that damages cells
- Implement cell aging effects (senescence)

## 🤝 Contributing

This is an educational project perfect for learning about:
- Evolution and natural selection
- Genetic algorithms
- Canvas rendering and visualization
- Game loop architecture
- JavaScript ES6 modules

Feel free to fork, modify, and experiment!

## 📝 License

MIT License - Feel free to use this for learning, teaching, or building upon.

## 🔬 Scientific Background

This simulation demonstrates key evolutionary concepts:

- **Natural Selection**: Darwin's theory in action
- **Genetic Variation**: Mutations create diversity
- **Inheritance**: Traits pass from parent to offspring
- **Adaptation**: Populations change to fit environment
- **Fitness**: Survival based on trait effectiveness

While simplified, these principles mirror real biological evolution!

## 🐛 Known Issues

- No spatial optimization (performance degrades with >200 cells)
- Cells can occasionally clip through each other
- No persistence between sessions
- Limited to single-threaded execution

See [Next Steps](#-next-steps--future-enhancements) for planned improvements.

---

**Built with vanilla JavaScript and HTML5 Canvas**

*Watch life evolve before your eyes!* 🧬✨
