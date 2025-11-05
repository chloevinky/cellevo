/**
 * Simulation - Main simulation controller
 *
 * Manages the game loop, user input, and ties everything together
 */

import { Environment } from './Environment.js';
import { Renderer } from './Renderer.js';

export class Simulation {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = canvas.width;
    this.height = canvas.height;

    this.environment = new Environment(this.width, this.height);
    this.renderer = new Renderer(canvas);

    this.isRunning = false;
    this.isPaused = false;
    this.fps = 60;
    this.frameInterval = 1000 / this.fps;
    this.lastFrameTime = 0;

    this.setupControls();
  }

  /**
   * Setup keyboard and button controls
   */
  setupControls() {
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case ' ':
          this.togglePause();
          e.preventDefault();
          break;
        case 'r':
        case 'R':
          this.reset();
          break;
      }
    });

    // Button controls
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const speedSlider = document.getElementById('speedSlider');

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => this.togglePause());
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.reset());
    }

    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        this.fps = parseInt(e.target.value);
        this.frameInterval = 1000 / this.fps;
        document.getElementById('speedValue').textContent = this.fps;
      });
    }
  }

  /**
   * Start the simulation
   */
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastFrameTime = performance.now();
    this.loop();
  }

  /**
   * Stop the simulation
   */
  stop() {
    this.isRunning = false;
  }

  /**
   * Toggle pause state
   */
  togglePause() {
    this.isPaused = !this.isPaused;
    const pauseBtn = document.getElementById('pauseBtn');
    if (pauseBtn) {
      pauseBtn.textContent = this.isPaused ? 'Resume' : 'Pause';
    }
  }

  /**
   * Reset the simulation
   */
  reset() {
    this.environment.reset();
    this.isPaused = false;
    const pauseBtn = document.getElementById('pauseBtn');
    if (pauseBtn) {
      pauseBtn.textContent = 'Pause';
    }
  }

  /**
   * Main game loop
   */
  loop() {
    if (!this.isRunning) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastFrameTime;

    // Fixed time step update
    if (deltaTime >= this.frameInterval) {
      if (!this.isPaused) {
        this.update();
      }
      this.render();
      this.lastFrameTime = currentTime - (deltaTime % this.frameInterval);
    }

    requestAnimationFrame(() => this.loop());
  }

  /**
   * Update simulation state
   */
  update() {
    this.environment.update();
  }

  /**
   * Render the current state
   */
  render() {
    this.renderer.render(this.environment);

    if (this.isPaused) {
      this.renderer.drawPausedOverlay();
    }
  }
}
