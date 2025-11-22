import { Scene, Vector3 } from '@babylonjs/core';
import { IArea, AreaType } from '../types';
import { Encryption } from '../concepts/Encryption';
import { Hashing } from '../concepts/Hashing';
import { Backup } from '../concepts/Backup';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Data Protection Area - South from hub
 * Contains Encryption, Hashing, and Backup concepts
 */
export class DataArea implements IArea {
  areaType: AreaType = 'data';
  private scene: Scene;
  private concepts: BaseConcept[] = [];
  private centerPosition = new Vector3(0, 0, -35);

  constructor(scene: Scene) {
    this.scene = scene;
  }

  create(): void {
    // Create Encryption (center)
    const encryption = new Encryption(this.scene, {
      position: this.centerPosition.clone()
    });
    encryption.create();
    encryption.startAnimation();
    this.concepts.push(encryption);

    // Create Hashing (to the right)
    const hashing = new Hashing(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(10, 0, 0))
    });
    hashing.create();
    hashing.startAnimation();
    this.concepts.push(hashing);

    // Create Backup (to the left)
    const backup = new Backup(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(-10, 0, 0))
    });
    backup.create();
    backup.startAnimation();
    this.concepts.push(backup);

    console.log('Data Area created with 3 concepts');
  }

  getSpawnPosition(): Vector3 {
    return this.centerPosition.clone();
  }

  getConceptMeshes(): any[] {
    return this.concepts.map(c => c.getMesh()).filter(m => m !== null);
  }

  getConcepts(): BaseConcept[] {
    return this.concepts;
  }

  dispose(): void {
    this.concepts.forEach(concept => concept.dispose());
  }
}

