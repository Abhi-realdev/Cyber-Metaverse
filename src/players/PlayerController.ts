import { Scene, UniversalCamera, Vector3 } from '@babylonjs/core';

/**
 * Handles player movement using WASD keys
 */
export class PlayerController {
  private camera: UniversalCamera;
  private moveSpeed: number = 0.5;
  private movementEnabled: boolean = true;

  // Key state tracking
  private keys: { [key: string]: boolean } = {
    w: false,
    a: false,
    s: false,
    d: false
  };

  constructor(camera: UniversalCamera, _scene: Scene) {
    this.camera = camera;
    this.setupKeyboardControls();
  }

  /**
   * Set up keyboard input listeners
   */
  private setupKeyboardControls(): void {
    // Key down
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (key in this.keys) {
        this.keys[key] = true;
      }
    });

    // Key up
    window.addEventListener('keyup', (event) => {
      const key = event.key.toLowerCase();
      if (key in this.keys) {
        this.keys[key] = false;
      }
    });
  }

  /**
   * Update player position based on key input
   * Called every frame
   */
  update(): void {
    if (!this.movementEnabled) {
      return;
    }

    // Get camera's forward and right vectors (in world space)
    const forward = this.camera.getDirection(Vector3.Forward());
    const right = this.camera.getDirection(Vector3.Right());

    // Zero out Y component for horizontal movement only
    forward.y = 0;
    right.y = 0;
    forward.normalize();
    right.normalize();

    // Calculate movement vector
    const movement = Vector3.Zero();

    if (this.keys.w) {
      movement.addInPlace(forward.scale(this.moveSpeed));
    }
    if (this.keys.s) {
      movement.addInPlace(forward.scale(-this.moveSpeed));
    }
    if (this.keys.d) {
      movement.addInPlace(right.scale(this.moveSpeed));
    }
    if (this.keys.a) {
      movement.addInPlace(right.scale(-this.moveSpeed));
    }

    // Apply movement to camera
    if (movement.length() > 0) {
      this.camera.position.addInPlace(movement);
    }
  }

  /**
   * Enable or disable player movement
   */
  setMovementEnabled(enabled: boolean): void {
    this.movementEnabled = enabled;

    // Clear all keys when disabling
    if (!enabled) {
      Object.keys(this.keys).forEach(key => {
        this.keys[key] = false;
      });
    }
  }

  /**
   * Check if movement is enabled
   */
  isMovementEnabled(): boolean {
    return this.movementEnabled;
  }

  /**
   * Set movement speed
   */
  setMoveSpeed(speed: number): void {
    this.moveSpeed = speed;
  }

  /**
   * Get current position
   */
  getPosition(): Vector3 {
    return this.camera.position.clone();
  }

  /**
   * Set position
   */
  setPosition(position: Vector3): void {
    this.camera.position = position.clone();
  }
}
