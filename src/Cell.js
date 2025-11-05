/**
 * Cell - Represents a single organism in the simulation
 *
 * Each cell has genetic traits that determine its behavior and appearance:
 * - size: Physical size (affects visibility and energy consumption)
 * - speed: Movement speed (affects energy consumption and hunting)
 * - energyEfficiency: How efficiently the cell uses energy
 * - reproductionThreshold: Energy needed to reproduce
 * - color: Visual representation (R, G, B components are genetic)
 */

export class Cell {
  constructor(x, y, genes = null) {
    this.x = x;
    this.y = y;
    this.energy = 100;
    this.age = 0;
    this.generation = genes ? genes.generation + 1 : 0;

    // Genetic traits - either inherited or randomized
    if (genes) {
      this.genes = this.inheritGenes(genes);
    } else {
      this.genes = this.randomGenes();
    }

    // Derived properties from genes
    this.size = this.genes.size;
    this.speed = this.genes.speed;
    this.color = this.genes.color;
    this.energyEfficiency = this.genes.energyEfficiency;
    this.reproductionThreshold = this.genes.reproductionThreshold;

    // Movement
    this.vx = (Math.random() - 0.5) * this.speed;
    this.vy = (Math.random() - 0.5) * this.speed;
  }

  /**
   * Generate random genes for initial population
   */
  randomGenes() {
    return {
      size: 3 + Math.random() * 7, // 3-10 pixels
      speed: 0.5 + Math.random() * 2, // 0.5-2.5 pixels/frame
      energyEfficiency: 0.5 + Math.random() * 0.5, // 0.5-1.0
      reproductionThreshold: 150 + Math.random() * 100, // 150-250 energy
      color: {
        r: Math.floor(Math.random() * 256),
        g: Math.floor(Math.random() * 256),
        b: Math.floor(Math.random() * 256)
      },
      generation: 0
    };
  }

  /**
   * Inherit genes from parent with small mutations
   */
  inheritGenes(parentGenes) {
    const mutationRate = 0.1; // 10% chance per gene
    const mutationAmount = 0.15; // ±15% change

    const mutate = (value, min, max) => {
      if (Math.random() < mutationRate) {
        const change = value * (Math.random() - 0.5) * 2 * mutationAmount;
        return Math.max(min, Math.min(max, value + change));
      }
      return value;
    };

    const mutateColor = (value) => {
      if (Math.random() < mutationRate) {
        const change = (Math.random() - 0.5) * 50;
        return Math.max(0, Math.min(255, value + change));
      }
      return value;
    };

    return {
      size: mutate(parentGenes.size, 2, 15),
      speed: mutate(parentGenes.speed, 0.3, 4),
      energyEfficiency: mutate(parentGenes.energyEfficiency, 0.3, 1.2),
      reproductionThreshold: mutate(parentGenes.reproductionThreshold, 100, 400),
      color: {
        r: mutateColor(parentGenes.color.r),
        g: mutateColor(parentGenes.color.g),
        b: mutateColor(parentGenes.color.b)
      },
      generation: parentGenes.generation
    };
  }

  /**
   * Update cell state each frame
   */
  update(worldWidth, worldHeight) {
    this.age++;

    // Energy consumption based on size and speed
    const movementCost = (this.speed * 0.1) / this.energyEfficiency;
    const sizeCost = (this.size * 0.02) / this.energyEfficiency;
    this.energy -= movementCost + sizeCost + 0.05; // Base metabolism

    // Movement with slight randomness
    if (Math.random() < 0.1) {
      this.vx += (Math.random() - 0.5) * 0.5;
      this.vy += (Math.random() - 0.5) * 0.5;

      // Limit velocity to speed
      const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      if (currentSpeed > this.speed) {
        this.vx = (this.vx / currentSpeed) * this.speed;
        this.vy = (this.vy / currentSpeed) * this.speed;
      }
    }

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Wrap around world edges
    if (this.x < 0) this.x = worldWidth;
    if (this.x > worldWidth) this.x = 0;
    if (this.y < 0) this.y = worldHeight;
    if (this.y > worldHeight) this.y = 0;
  }

  /**
   * Check if cell can reproduce
   */
  canReproduce() {
    return this.energy > this.reproductionThreshold;
  }

  /**
   * Create offspring (costs energy)
   */
  reproduce() {
    if (!this.canReproduce()) return null;

    // Reproduction costs 60% of current energy
    const cost = this.energy * 0.6;
    this.energy -= cost;

    // Offspring spawns nearby
    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;

    return new Cell(this.x + offsetX, this.y + offsetY, this.genes);
  }

  /**
   * Check if cell is dead
   */
  isDead() {
    return this.energy <= 0 || this.age > 10000;
  }

  /**
   * Consume food and gain energy
   */
  eat(amount) {
    this.energy += amount * this.energyEfficiency;
  }

  /**
   * Get distance to another cell
   */
  distanceTo(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
