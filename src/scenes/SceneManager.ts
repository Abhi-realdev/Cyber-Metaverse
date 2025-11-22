import { Scene } from '@babylonjs/core';
import { CentralHub } from './CentralHub';
import { DefenseArea } from './DefenseArea';
import { ThreatsArea } from './ThreatsArea';
import { DataArea } from './DataArea';
import { NetworkArea } from './NetworkArea';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Manages all areas and scenes in the cyber world
 * Coordinates the hub and four thematic areas
 */
export class SceneManager {
  private scene: Scene;
  private centralHub!: CentralHub;
  private defenseArea!: DefenseArea;
  private threatsArea!: ThreatsArea;
  private dataArea!: DataArea;
  private networkArea!: NetworkArea;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  /**
   * Initialize all areas
   */
  async initialize(): Promise<void> {
    // Create central hub
    this.centralHub = new CentralHub(this.scene);
    this.centralHub.create();

    // Create all thematic areas
    this.defenseArea = new DefenseArea(this.scene);
    this.defenseArea.create();

    this.threatsArea = new ThreatsArea(this.scene);
    this.threatsArea.create();

    this.dataArea = new DataArea(this.scene);
    this.dataArea.create();

    this.networkArea = new NetworkArea(this.scene);
    this.networkArea.create();

    console.log('All areas initialized');
  }

  /**
   * Get all concept instances from all areas
   */
  getAllConcepts(): BaseConcept[] {
    const concepts: BaseConcept[] = [];

    // Collect concepts from all areas
    if (this.defenseArea) {
      concepts.push(...this.defenseArea.getConcepts());
    }
    if (this.threatsArea) {
      concepts.push(...this.threatsArea.getConcepts());
    }
    if (this.dataArea) {
      concepts.push(...this.dataArea.getConcepts());
    }
    if (this.networkArea) {
      concepts.push(...this.networkArea.getConcepts());
    }

    return concepts;
  }

  /**
   * Get the central hub
   */
  getCentralHub(): CentralHub {
    return this.centralHub;
  }

  /**
   * Cleanup all areas
   */
  dispose(): void {
    this.centralHub?.dispose();
    this.defenseArea?.dispose();
    this.threatsArea?.dispose();
    this.dataArea?.dispose();
    this.networkArea?.dispose();
  }
}
