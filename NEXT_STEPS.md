# 🚀 Next Steps for CellEvo Development

This document provides detailed guidance on the most impactful features to add next, with implementation suggestions.

## 🎯 Immediate Priorities

### 1. Predator-Prey System (High Impact)
**Why**: Dramatically increases complexity and demonstrates co-evolution

**Implementation Steps**:
```javascript
// In Cell.js, add a new property:
this.cellType = genes?.cellType || (Math.random() < 0.7 ? 'herbivore' : 'carnivore');

// Carnivores:
- Can eat other cells (herbivores)
- Larger energy gain from hunting
- Higher energy costs
- Different color palette (red/orange)

// Herbivores:
- Can only eat food
- Lower energy costs
- Faster reproduction
- Green/blue colors
```

**Files to modify**:
- `src/Cell.js` - Add cellType property and hunting behavior
- `src/Environment.js` - Add predation logic in update loop
- `src/Renderer.js` - Different visual styles for each type

### 2. Data Visualization Charts (High Value)
**Why**: Makes evolution observable and educational

**Implementation**:
```bash
# Add Chart.js
npm install chart.js
```

**What to track**:
- Population over time
- Average traits (size, speed, efficiency) over generations
- Birth/death rates
- Food availability

**Create new file** `src/StatsChart.js`:
```javascript
import Chart from 'chart.js/auto';

export class StatsChart {
  constructor(canvasId) {
    this.chart = new Chart(canvasId, {
      type: 'line',
      data: { datasets: [] }
    });
  }

  update(stats) {
    // Add new data point
  }
}
```

### 3. Cell Inspector Tool (Medium Effort, High UX)
**Why**: Understand individual cells and their lineage

**Implementation**:
- Click on a cell to select it
- Show popup with:
  - Full genetic profile
  - Generation number
  - Age and energy
  - Parent information
  - Number of offspring

**Add to** `src/Simulation.js`:
```javascript
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Find closest cell
  const clicked = this.environment.cells.find(cell =>
    cell.distanceTo({ x, y }) < cell.size
  );

  if (clicked) this.showCellInfo(clicked);
});
```

## 🧬 Enhanced Evolution Features

### 4. Environmental Zones
Create different regions with varying conditions:

```javascript
// Add to Environment.js
this.zones = [
  { x: 0, y: 0, width: 400, height: 300, foodMultiplier: 1.5 }, // Abundant
  { x: 400, y: 0, width: 400, height: 300, foodMultiplier: 0.5 }, // Scarce
  // More zones...
];
```

**Effects**:
- Different food spawn rates per zone
- Temperature affecting metabolism
- Safe zones (no predators)
- Visual distinction (background color)

### 5. Sexual Reproduction
**Why**: More realistic genetics and faster evolution

**Implementation**:
```javascript
// In Cell.js
reproduce(partner) {
  if (!partner) return this.asexualReproduce();

  // Combine genes from both parents
  const childGenes = {
    size: Math.random() < 0.5 ? this.genes.size : partner.genes.size,
    speed: Math.random() < 0.5 ? this.genes.speed : partner.genes.speed,
    // ... other traits
  };

  return new Cell(this.x, this.y, childGenes);
}
```

**Add mate-finding behavior**:
- Cells seek nearby compatible mates
- Both parents must have enough energy
- Genes randomly selected from each parent
- Still include mutations

### 6. Advanced Genetics System

**Multi-gene traits**:
```javascript
// Each trait controlled by multiple genes
this.genes = {
  sizeGenes: [g1, g2, g3], // Average determines actual size
  speedGenes: [g1, g2],
  // Dominant/recessive alleles
  colorAllele1: 'R',
  colorAllele2: 'r',
};
```

**Gene expression**:
- Dominant/recessive mechanics
- Polygenic traits (multiple genes → one trait)
- Linked genes (traits that inherit together)

## 📊 User Experience Improvements

### 7. Save/Load System
```javascript
// Add to Simulation.js
saveState() {
  const state = {
    cells: this.environment.cells.map(c => c.serialize()),
    food: this.environment.food.map(f => f.serialize()),
    stats: this.environment.getStats(),
    timestamp: Date.now()
  };

  localStorage.setItem('cellevo_save', JSON.stringify(state));
}

loadState() {
  const state = JSON.parse(localStorage.getItem('cellevo_save'));
  // Reconstruct simulation from state
}
```

**Features**:
- Auto-save every 1000 frames
- Manual save/load buttons
- Export to file
- Import saved simulations

### 8. Parameter Control Panel
Add real-time adjustments:

```html
<!-- Add to index.html -->
<div class="parameters">
  <label>Mutation Rate: <input type="range" id="mutationRate" min="0" max="0.5" step="0.01" value="0.1"></label>
  <label>Food Spawn Rate: <input type="range" id="foodRate" min="0" max="1" step="0.05" value="0.3"></label>
  <label>Max Population: <input type="number" id="maxPop" value="200"></label>
</div>
```

Connect to simulation constants.

### 9. Scenario System
Pre-built starting conditions:

```javascript
const scenarios = {
  'abundant': { food: 200, cells: 50, foodRate: 0.8 },
  'scarce': { food: 20, cells: 10, foodRate: 0.1 },
  'predator-prey': { herbivores: 40, carnivores: 5, food: 100 },
  'bottleneck': { cells: 5, food: 50 }, // Survival crisis
};
```

## 🎨 Visual Enhancements

### 10. Cell Trails
Show movement history:

```javascript
// Add to Cell.js
this.trail = []; // Array of {x, y} positions

update() {
  this.trail.push({ x: this.x, y: this.y });
  if (this.trail.length > 20) this.trail.shift();
}

// In Renderer.js
drawTrails(cells) {
  for (const cell of cells) {
    for (let i = 1; i < cell.trail.length; i++) {
      const alpha = i / cell.trail.length;
      this.ctx.strokeStyle = `rgba(${cell.color.r}, ${cell.color.g}, ${cell.color.b}, ${alpha * 0.3})`;
      this.ctx.beginPath();
      this.ctx.moveTo(cell.trail[i-1].x, cell.trail[i-1].y);
      this.ctx.lineTo(cell.trail[i].x, cell.trail[i].y);
      this.ctx.stroke();
    }
  }
}
```

### 11. Lineage Visualization
Color cells by family:

```javascript
// In Cell.js constructor
this.lineageId = genes?.lineageId || Math.random();

// All offspring share lineageId
// Color based on lineageId hash
```

## 🔧 Technical Improvements

### 12. Spatial Partitioning (Performance)
**Required for >200 cells**

```javascript
// Create new file src/QuadTree.js
export class QuadTree {
  constructor(boundary, capacity) {
    this.boundary = boundary; // {x, y, width, height}
    this.capacity = capacity;
    this.cells = [];
    this.divided = false;
  }

  subdivide() { /* Split into 4 quadrants */ }
  insert(cell) { /* Add cell to tree */ }
  query(range) { /* Return cells in range */ }
}

// In Environment.js
updateQuadTree() {
  this.quadTree = new QuadTree(
    { x: 0, y: 0, width: this.width, height: this.height },
    4
  );
  for (const cell of this.cells) {
    this.quadTree.insert(cell);
  }
}
```

### 13. Web Worker for Simulation
Offload computation:

```javascript
// Create src/simulation.worker.js
self.onmessage = (e) => {
  if (e.data.type === 'update') {
    // Run environment.update()
    // Send back updated state
    self.postMessage({ cells, food, stats });
  }
};

// In Simulation.js
this.worker = new Worker('src/simulation.worker.js');
```

## 🧪 Experimental Features

### 14. Neural Network Brains
Give cells decision-making:

```javascript
// Simple neural network
class Brain {
  constructor() {
    this.weights = Array(8).fill(0).map(() => Math.random() - 0.5);
  }

  decide(inputs) {
    // inputs: [nearestFood.x, nearestFood.y, energy, nearestPredator.x, ...]
    // outputs: [moveX, moveY]
    return this.activate(inputs);
  }
}
```

Cells evolve brain weights!

### 15. Reproduction Strategy Gene
Different reproductive strategies:

```javascript
this.genes.strategy = 'r' or 'K';

// 'r' strategy: Many offspring, low investment
// 'K' strategy: Few offspring, high investment
```

### 16. Seasonal Cycles
```javascript
// In Environment.js
this.season = 0; // 0-3 (spring, summer, fall, winter)

update() {
  if (this.time % 1000 === 0) {
    this.season = (this.season + 1) % 4;
  }

  // Winter: less food, higher metabolism
  // Summer: abundant food
}
```

## 📚 Learning Resources

To implement these features, you might explore:

- **Genetic Algorithms**: Learn about crossover, mutation rates, fitness functions
- **Predator-Prey Models**: Lotka-Volterra equations
- **Spatial Indexing**: QuadTrees, grid-based systems
- **Canvas Optimization**: Offscreen canvases, layer caching
- **Evolution Simulations**: Study existing projects like Biogenesis, Tierra

## 🎓 Educational Extensions

### 17. Interactive Tutorials
Guide users through concepts:
1. "What is natural selection?"
2. "How do mutations work?"
3. "Watch speciation occur"

### 18. Experiments Mode
Hypothesis testing:
- "What happens if mutation rate is 50%?"
- "Can cells evolve to be larger in abundant environments?"
- Compare two populations side-by-side

## 🏁 Getting Started

**Recommended order**:
1. Predator-Prey (biggest impact)
2. Cell Inspector (immediate UX improvement)
3. Data Charts (makes evolution visible)
4. Save/Load (user convenience)
5. Parameter Controls (experimentation)
6. Spatial Partitioning (required for scale)
7. Everything else based on interest!

**Pick what excites you most!** Each feature is independent and can be developed separately.

---

*Remember: Start small, test frequently, and iterate based on what's most interesting!*
