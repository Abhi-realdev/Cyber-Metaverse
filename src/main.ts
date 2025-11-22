import { Engine } from '@babylonjs/core';
import { Game } from './Games';
import { WelcomeScreen } from './ui/WelcomeScreen';

/**
 * Entry point for the Cyber Metaverse application
 */

// Get canvas element
const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement;

if (!canvas) {
  throw new Error('Canvas element not found');
}

// Initialize welcome screen
const welcomeScreen = new WelcomeScreen();

// Create Babylon engine
const engine = new Engine(canvas, true, {
  preserveDrawingBuffer: true,
  stencil: true,
  powerPreference: 'high-performance'
});

// Create game instance
const game = new Game(engine, canvas);

// Function to start the game
function startGame() {
  // Show loading screen
  const loadingScreen = document.getElementById('loading-screen');
  const progressBar = document.querySelector('.loading-progress-bar') as HTMLElement;
  
  if (loadingScreen) {
    loadingScreen.classList.remove('hidden');
  }

  // Simulate loading progress
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;
    if (progressBar) {
      progressBar.style.width = progress + '%';
    }
    if (progress >= 100) {
      clearInterval(progressInterval);
    }
  }, 200);

  // Initialize the game
  game.initialize().then(() => {
    console.log('Cyber Metaverse initialized');

    // Hide loading screen
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }

    // Start render loop
    engine.runRenderLoop(() => {
      game.update();
      game.render();
    });
  }).catch((error) => {
    console.error('Failed to initialize Cyber Metaverse:', error);
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
  });
}

// Set up welcome screen callback
welcomeScreen.onStart(() => {
  startGame();
});

// Handle window resize
window.addEventListener('resize', () => {
  engine.resize();
});

// Handle browser visibility changes (pause when tab not visible)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Optionally pause animations when tab not visible
  } else {
    // Resume animations
  }
});
