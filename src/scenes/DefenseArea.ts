import { Scene, Vector3 } from '@babylonjs/core';
import { IArea, AreaType } from '../types';
import { Firewall } from '../concepts/Firewall';
import { IDS } from '../concepts/IDS';
import { Authentication } from '../concepts/Authentication';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Defense Area - North from hub
 * Contains Firewall, IDS, and Authentication/MFA concepts
 */
export class DefenseArea implements IArea {
  areaType: AreaType = 'defense';
  private scene: Scene;
  private concepts: BaseConcept[] = [];
  private centerPosition = new Vector3(0, 0, 35);

  constructor(scene: Scene) {
    this.scene = scene;
  }

  create(): void {
    // Create Firewall (center)
    const firewall = new Firewall(this.scene, {
      position: this.centerPosition.clone()
    });
    firewall.create();
    firewall.startAnimation();
    this.concepts.push(firewall);

    // Create IDS (to the right)
    const ids = new IDS(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(10, 0, 0))
    });
    ids.create();
    ids.startAnimation();
    this.concepts.push(ids);

    // Create Authentication (to the left)
    const authentication = new Authentication(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(-10, 0, 0))
    });
    authentication.create();
    authentication.startAnimation();
    this.concepts.push(authentication);

    console.log('Defense Area created with 3 concepts');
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
