import { Scene, Mesh, Vector3 } from '@babylonjs/core';
import { IConcept, ConceptConfig } from '../types';
import { ConceptData, ConceptInfo } from '../utils/ConceptData';

/**
 * Abstract base class for all cybersecurity concepts
 * Provides common interface and behavior
 */
export abstract class BaseConcept implements IConcept {
  public id: string;
  public name: string;
  public mesh: Mesh | null = null;
  protected scene: Scene;
  protected position: Vector3;
  protected conceptInfo: ConceptInfo;
  protected animationActive: boolean = false;

  constructor(scene: Scene, id: string, config: ConceptConfig) {
    this.scene = scene;
    this.id = id;
    this.position = config.position;

    // Get concept info from data
    this.conceptInfo = ConceptData[id];
    this.name = this.conceptInfo.name;
  }

  /**
   * Create the 3D visualization
   * Must be implemented by each concept
   */
  abstract create(): void;

  /**
   * Start the animation loop
   * Must be implemented by each concept
   */
  abstract animate(): void;

  /**
   * Handle click interaction
   * Shows the info panel with educational content
   */
  onClick(): void {
    // This will be connected to the InfoPanel
    // For now, log to console (will be replaced with proper UI)
    this.showInfoPanel();
  }

  /**
   * Show the info panel with concept information
   */
  protected showInfoPanel(): void {
    // Dispatch custom event that InfoPanel will listen for
    const event = new CustomEvent('showConceptInfo', {
      detail: {
        title: this.conceptInfo.name,
        whatItIs: this.conceptInfo.whatItIs,
        howItWorks: this.conceptInfo.howItWorks,
        realWorldUse: this.conceptInfo.realWorldUse,
        keyTerms: this.conceptInfo.keyTerms
      }
    });
    window.dispatchEvent(event);
  }

  /**
   * Get the position of this concept
   */
  getPosition(): Vector3 {
    return this.position;
  }

  /**
   * Get the main mesh for raycasting
   */
  getMesh(): Mesh | null {
    return this.mesh;
  }

  /**
   * Get the concept info
   */
  getInfo(): ConceptInfo {
    return this.conceptInfo;
  }

  /**
   * Start animations if not already running
   */
  startAnimation(): void {
    if (!this.animationActive) {
      this.animationActive = true;
      this.animate();
    }
  }

  /**
   * Stop animations
   */
  stopAnimation(): void {
    this.animationActive = false;
  }

  /**
   * Cleanup resources
   */
  dispose(): void {
    this.stopAnimation();
    if (this.mesh) {
      this.mesh.dispose();
    }
  }
}
