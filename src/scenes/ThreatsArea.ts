import { Scene, Vector3 } from '@babylonjs/core';
import { IArea, AreaType } from '../types';
import { Malware } from '../concepts/Malware';
import { Phishing } from '../concepts/Phishing';
import { DDoS } from '../concepts/DDoS';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Threats Area - East from hub
 * Contains Malware/Viruses, Phishing, and DDoS concepts
 */
export class ThreatsArea implements IArea {
  areaType: AreaType = 'threats';
  private scene: Scene;
  private concepts: BaseConcept[] = [];
  private centerPosition = new Vector3(35, 0, 0);

  constructor(scene: Scene) {
    this.scene = scene;
  }

  create(): void {
    // Create Malware (center)
    const malware = new Malware(this.scene, {
      position: this.centerPosition.clone()
    });
    malware.create();
    malware.startAnimation();
    this.concepts.push(malware);

    // Create Phishing (to the right/forward)
    const phishing = new Phishing(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(0, 0, 10))
    });
    phishing.create();
    phishing.startAnimation();
    this.concepts.push(phishing);

    // Create DDoS (to the left/back)
    const ddos = new DDoS(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(0, 0, -10))
    });
    ddos.create();
    ddos.startAnimation();
    this.concepts.push(ddos);

    console.log('Threats Area created with 3 concepts');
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
