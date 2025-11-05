/**
 * Renderer - Handles visualization of the simulation
 *
 * Draws cells, food, and UI elements on the canvas
 */

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = canvas.width;
    this.height = canvas.height;
  }

  /**
   * Clear the canvas
   */
  clear() {
    this.ctx.fillStyle = '#0a0a0a';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  /**
   * Render the entire simulation state
   */
  render(environment) {
    this.clear();
    this.drawFood(environment.food);
    this.drawCells(environment.cells);
    this.drawStats(environment.getStats());
  }

  /**
   * Draw all food items
   */
  drawFood(foodArray) {
    for (const food of foodArray) {
      // Food glow effect
      const gradient = this.ctx.createRadialGradient(
        food.x, food.y, 0,
        food.x, food.y, food.radius * 2
      );

      const opacity = food.energy / food.maxEnergy;
      gradient.addColorStop(0, `rgba(100, 255, 100, ${opacity * 0.8})`);
      gradient.addColorStop(0.5, `rgba(50, 200, 50, ${opacity * 0.4})`);
      gradient.addColorStop(1, 'rgba(0, 150, 0, 0)');

      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(food.x, food.y, food.radius * 2, 0, Math.PI * 2);
      this.ctx.fill();

      // Food core
      this.ctx.fillStyle = `rgba(150, 255, 150, ${opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(food.x, food.y, food.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  /**
   * Draw all cells
   */
  drawCells(cells) {
    for (const cell of cells) {
      const { r, g, b } = cell.color;

      // Cell glow based on energy
      const energyRatio = Math.min(cell.energy / 200, 1);
      const glowRadius = cell.size * 1.5;

      const gradient = this.ctx.createRadialGradient(
        cell.x, cell.y, 0,
        cell.x, cell.y, glowRadius
      );

      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${energyRatio * 0.6})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(cell.x, cell.y, glowRadius, 0, Math.PI * 2);
      this.ctx.fill();

      // Cell body
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.7 + energyRatio * 0.3})`;
      this.ctx.beginPath();
      this.ctx.arc(cell.x, cell.y, cell.size, 0, Math.PI * 2);
      this.ctx.fill();

      // Cell outline
      this.ctx.strokeStyle = `rgba(${r * 1.3}, ${g * 1.3}, ${b * 1.3}, 0.8)`;
      this.ctx.lineWidth = 1;
      this.ctx.stroke();

      // Direction indicator (small line showing velocity)
      const speed = Math.sqrt(cell.vx * cell.vx + cell.vy * cell.vy);
      if (speed > 0.1) {
        const dirX = (cell.vx / speed) * (cell.size + 3);
        const dirY = (cell.vy / speed) * (cell.size + 3);

        this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.6)`;
        this.ctx.lineWidth = 1.5;
        this.ctx.beginPath();
        this.ctx.moveTo(cell.x, cell.y);
        this.ctx.lineTo(cell.x + dirX, cell.y + dirY);
        this.ctx.stroke();
      }
    }
  }

  /**
   * Draw statistics overlay
   */
  drawStats(stats) {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(10, 10, 280, 220);

    this.ctx.fillStyle = '#00ff00';
    this.ctx.font = 'bold 16px monospace';
    this.ctx.fillText('CELLEVO SIMULATION', 20, 30);

    this.ctx.font = '13px monospace';
    this.ctx.fillStyle = '#ffffff';

    const lines = [
      `Time: ${stats.time}`,
      `Population: ${stats.population}`,
      `Generation: ${stats.generation}`,
      ``,
      `Avg Energy: ${stats.avgEnergy}`,
      `Avg Size: ${stats.avgSize}`,
      `Avg Speed: ${stats.avgSpeed}`,
      `Avg Age: ${stats.avgAge}`,
      ``,
      `Food: ${stats.foodCount}`,
      `Total Born: ${stats.totalBorn}`,
      `Total Died: ${stats.totalDied}`
    ];

    lines.forEach((line, i) => {
      this.ctx.fillText(line, 20, 50 + i * 16);
    });
  }

  /**
   * Draw a paused overlay
   */
  drawPausedOverlay() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = 'bold 48px monospace';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('PAUSED', this.width / 2, this.height / 2);
    this.ctx.textAlign = 'left';
  }
}
