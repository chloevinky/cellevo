/**
 * Food - Represents a food source in the environment
 *
 * Food provides energy to cells that consume it.
 * Food appears randomly and has a limited energy value.
 */

export class Food {
  constructor(x, y, energy = 50) {
    this.x = x;
    this.y = y;
    this.energy = energy;
    this.maxEnergy = energy;
    this.radius = 4;
  }

  /**
   * Cell consumes some food energy
   */
  consume(amount) {
    const consumed = Math.min(amount, this.energy);
    this.energy -= consumed;
    return consumed;
  }

  /**
   * Check if food is depleted
   */
  isDepleted() {
    return this.energy <= 0;
  }

  /**
   * Get distance to a position
   */
  distanceTo(x, y) {
    const dx = this.x - x;
    const dy = this.y - y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
