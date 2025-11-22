import { Scene, UniversalCamera, Vector3 } from '@babylonjs/core';

/**
 * Manages the first-person camera with mouse look controls
 */
export class CameraController {
  private camera: UniversalCamera;
  private scene: Scene;
  private canvas: HTMLCanvasElement;

  constructor(scene: Scene, canvas: HTMLCanvasElement, initialPosition: Vector3 = new Vector3(0, 2, 0)) {
    this.scene = scene;
    this.canvas = canvas;

    // Create first-person camera
    this.camera = new UniversalCamera('camera', initialPosition, scene);

    // Set camera properties for first-person view
    this.camera.minZ = 0.1; // Near clipping plane
    this.camera.speed = 0.5; // Movement speed (handled by PlayerController)
    this.camera.angularSensibility = 2000; // Mouse sensitivity

    // Point camera forward initially
    this.camera.setTarget(new Vector3(0, 2, 10));

    // Attach mouse controls to canvas
    this.camera.attachControl(canvas, true);

    // Configure pointer lock for better mouse control
    this.setupPointerLock();
  }

  /**
   * Set up pointer lock for immersive mouse control
   */
  private setupPointerLock(): void {
    // Request pointer lock on canvas click
    this.canvas.addEventListener('click', () => {
      this.canvas.requestPointerLock();
    });

    // Babylon.js handles pointer lock automatically when attached
    // This just makes the initial click more intuitive
  }

  /**
   * Get the camera instance
   */
  getCamera(): UniversalCamera {
    return this.camera;
  }

  /**
   * Set camera position
   */
  setPosition(position: Vector3): void {
    this.camera.position = position.clone();
  }

  /**
   * Get camera position
   */
  getPosition(): Vector3 {
    return this.camera.position.clone();
  }

  /**
   * Set camera rotation (in radians)
   */
  setRotation(rotation: Vector3): void {
    this.camera.rotation = rotation.clone();
  }

  /**
   * Get camera rotation
   */
  getRotation(): Vector3 {
    return this.camera.rotation.clone();
  }

  /**
   * Make this camera active
   */
  activate(): void {
    this.scene.activeCamera = this.camera;
  }

  /**
   * Enable/disable camera controls
   */
  setControlsEnabled(enabled: boolean): void {
    if (enabled) {
      this.camera.attachControl(this.canvas, true);
    } else {
      this.camera.detachControl();
    }
  }
}
