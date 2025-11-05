/**
 * Environment - Manages the simulation world
 *
 * Handles:
 * - Cell population management
 * - Food spawning and consumption
 * - Reproduction and death
 * - Competition and natural selection
 * - Statistics tracking
 */

import { Cell } from './Cell.js';
import { Food } from './Food.js';

export class Environment {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.cells = [];
    this.food = [];
    this.generation = 0;
    this.totalBorn = 0;
    this.totalDied = 0;
    this.time = 0;

    // Simulation parameters
    this.initialPopulation = 30;
    this.maxPopulation = 200;
    this.foodSpawnRate = 0.3; // Probability per frame
    this.maxFood = 100;
    this.foodEnergyAmount = 50;

    this.initialize();
  }

  /**
   * Initialize the simulation with starting cells and food
   */
  initialize() {
    // Spawn initial population
    for (let i = 0; i < this.initialPopulation; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      this.cells.push(new Cell(x, y));
      this.totalBorn++;
    }

    // Spawn initial food
    for (let i = 0; i < 50; i++) {
      this.spawnFood();
    }
  }

  /**
   * Spawn a new food item at random location
   */
  spawnFood() {
    if (this.food.length >= this.maxFood) return;

    const x = Math.random() * this.width;
    const y = Math.random() * this.height;
    this.food.push(new Food(x, y, this.foodEnergyAmount));
  }

  /**
   * Update simulation by one time step
   */
  update() {
    this.time++;

    // Update all cells
    for (const cell of this.cells) {
      cell.update(this.width, this.height);
    }

    // Handle feeding (cells eat nearby food)
    this.handleFeeding();

    // Handle reproduction
    this.handleReproduction();

    // Remove dead cells
    this.handleDeath();

    // Spawn new food
    if (Math.random() < this.foodSpawnRate) {
      this.spawnFood();
    }

    // Remove depleted food
    this.food = this.food.filter(f => !f.isDepleted());

    // Prevent extinction - spawn new random cells if population too low
    if (this.cells.length < 5) {
      for (let i = 0; i < 5; i++) {
        const x = Math.random() * this.width;
        const y = Math.random() * this.height;
        this.cells.push(new Cell(x, y));
        this.totalBorn++;
      }
    }
  }

  /**
   * Cells consume nearby food
   */
  handleFeeding() {
    for (const cell of this.cells) {
      // Find nearest food within range
      let nearestFood = null;
      let nearestDistance = Infinity;

      for (const food of this.food) {
        const distance = food.distanceTo(cell.x, cell.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestFood = food;
        }
      }

      // If food is close enough, consume it
      if (nearestFood && nearestDistance < cell.size + nearestFood.radius) {
        const energyGained = nearestFood.consume(30);
        cell.eat(energyGained);
      }
    }
  }

  /**
   * Handle cell reproduction
   */
  handleReproduction() {
    // Population cap
    if (this.cells.length >= this.maxPopulation) return;

    const newborns = [];
    for (const cell of this.cells) {
      if (cell.canReproduce()) {
        const offspring = cell.reproduce();
        if (offspring) {
          newborns.push(offspring);
          this.totalBorn++;
        }
      }
    }

    // Add newborns to population
    this.cells.push(...newborns);

    // Update generation counter
    if (newborns.length > 0) {
      const maxGen = Math.max(...this.cells.map(c => c.generation));
      this.generation = maxGen;
    }
  }

  /**
   * Remove dead cells
   */
  handleDeath() {
    const initialCount = this.cells.length;
    this.cells = this.cells.filter(cell => !cell.isDead());
    this.totalDied += initialCount - this.cells.length;
  }

  /**
   * Get simulation statistics
   */
  getStats() {
    if (this.cells.length === 0) {
      return {
        population: 0,
        generation: this.generation,
        avgEnergy: 0,
        avgSize: 0,
        avgSpeed: 0,
        avgAge: 0,
        foodCount: this.food.length,
        totalBorn: this.totalBorn,
        totalDied: this.totalDied,
        time: this.time
      };
    }

    const avgEnergy = this.cells.reduce((sum, c) => sum + c.energy, 0) / this.cells.length;
    const avgSize = this.cells.reduce((sum, c) => sum + c.size, 0) / this.cells.length;
    const avgSpeed = this.cells.reduce((sum, c) => sum + c.speed, 0) / this.cells.length;
    const avgAge = this.cells.reduce((sum, c) => sum + c.age, 0) / this.cells.length;

    return {
      population: this.cells.length,
      generation: this.generation,
      avgEnergy: avgEnergy.toFixed(1),
      avgSize: avgSize.toFixed(2),
      avgSpeed: avgSpeed.toFixed(2),
      avgAge: avgAge.toFixed(0),
      foodCount: this.food.length,
      totalBorn: this.totalBorn,
      totalDied: this.totalDied,
      time: this.time
    };
  }

  /**
   * Reset the simulation
   */
  reset() {
    this.cells = [];
    this.food = [];
    this.generation = 0;
    this.totalBorn = 0;
    this.totalDied = 0;
    this.time = 0;
    this.initialize();
  }
}
