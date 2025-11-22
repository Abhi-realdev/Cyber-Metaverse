import {
  Engine,
  Scene,
  HemisphericLight,
  Vector3,
  Color3
} from '@babylonjs/core';
import { CameraController } from './players/CameraController';
import { PlayerController } from './players/PlayerController';
import { InfoPanel } from './ui/InfoPanel';
import { HUD } from './ui/HUD';
import { ProximityLabel } from './ui/ProximityLabel';
import { SceneManager } from './scenes/SceneManager';
import { ensureGlowLayer } from './utils/Materials';

/**
 * Main game controller class
 * Manages the overall game state, scene, camera, and player
 */
export class Game {
  private engine: Engine;
  private canvas: HTMLCanvasElement;
  private scene!: Scene;
  private cameraController!: CameraController;
  private playerController!: PlayerController;
  private sceneManager!: SceneManager;
  private infoPanel!: InfoPanel;
  private hud!: HUD;
  private proximityLabel!: ProximityLabel;

  constructor(engine: Engine, canvas: HTMLCanvasElement) {
    this.engine = engine;
    this.canvas = canvas;
  }

  /**
   * Initialize the game
   */
  async initialize(): Promise<void> {
    // Create scene
    this.scene = new Scene(this.engine);
    this.scene.clearColor = new Color3(0, 0, 0).toColor4();

    // Create ambient lighting
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), this.scene);
    light.intensity = 0.3; // Low ambient light for neon aesthetic

    // Enable glow layer for neon effects
    ensureGlowLayer(this.scene);

    // Initialize camera and player at hub spawn position
    const hubSpawnPosition = new Vector3(0, 2, 0);
    this.cameraController = new CameraController(this.scene, this.canvas, hubSpawnPosition);
    this.cameraController.activate();

    this.playerController = new PlayerController(
      this.cameraController.getCamera(),
      this.scene
    );

    // Initialize UI
    this.infoPanel = new InfoPanel();
    this.hud = new HUD();
    this.proximityLabel = new ProximityLabel();

    // Set up info panel callback to re-enable movement when closed
    this.infoPanel.onClose(() => {
      this.playerController.setMovementEnabled(true);
      this.cameraController.setControlsEnabled(true);
    });

    // Initialize scene manager (creates all areas and concepts)
    this.sceneManager = new SceneManager(this.scene);
    await this.sceneManager.initialize();

    // Set up click interaction for concepts
    this.setupClickInteraction();

    console.log('Game initialized successfully');
  }

  /**
   * Set up raycasting for clicking on concepts
   */
  private setupClickInteraction(): void {
    this.canvas.addEventListener('click', () => {
      // Don't interact if info panel is open
      if (this.infoPanel.getIsVisible()) {
        return;
      }

      // Cast ray from camera center
      const camera = this.cameraController.getCamera();
      const ray = camera.getForwardRay(100);

      // Check for intersections with concept meshes
      const allConcepts = this.sceneManager.getAllConcepts();

      for (const concept of allConcepts) {
        const mesh = concept.getMesh();
        if (mesh) {
          const hit = ray.intersectsMesh(mesh);
          if (hit.hit) {
            // Concept was clicked
            concept.onClick();

            // Disable movement while panel is open
            this.playerController.setMovementEnabled(false);
            this.cameraController.setControlsEnabled(false);

            break;
          }
        }
      }
    });
  }

  /**
   * Update game state (called every frame)
   */
  update(): void {
    // Update player movement
    this.playerController.update();

    // Update proximity label
    const camera = this.cameraController.getCamera();
    const allConcepts = this.sceneManager.getAllConcepts();
    this.proximityLabel.update(camera, allConcepts);

    // Update HUD
    this.hud.update();
  }

  /**
   * Render the scene (called every frame)
   */
  render(): void {
    this.scene.render();
  }

  /**
   * Get the scene instance
   */
  getScene(): Scene {
    return this.scene;
  }
}
