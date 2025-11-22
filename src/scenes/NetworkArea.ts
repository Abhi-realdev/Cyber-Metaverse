import { Scene, Vector3 } from '@babylonjs/core';
import { IArea, AreaType } from '../types';
import { VPN } from '../concepts/VPN';
import { SSL } from '../concepts/SSL';
import { Proxy } from '../concepts/Proxy';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Network Security Area - West from hub
 * Contains VPN, SSL/TLS, and Proxy concepts
 */
export class NetworkArea implements IArea {
  areaType: AreaType = 'network';
  private scene: Scene;
  private concepts: BaseConcept[] = [];
  private centerPosition = new Vector3(-35, 0, 0);

  constructor(scene: Scene) {
    this.scene = scene;
  }

  create(): void {
    // Create VPN (center)
    const vpn = new VPN(this.scene, {
      position: this.centerPosition.clone()
    });
    vpn.create();
    vpn.startAnimation();
    this.concepts.push(vpn);

    // Create SSL (to the right/forward)
    const ssl = new SSL(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(0, 0, 10))
    });
    ssl.create();
    ssl.startAnimation();
    this.concepts.push(ssl);

    // Create Proxy (to the left/back)
    const proxy = new Proxy(this.scene, {
      position: this.centerPosition.clone().add(new Vector3(0, 0, -10))
    });
    proxy.create();
    proxy.startAnimation();
    this.concepts.push(proxy);

    console.log('Network Area created with 3 concepts');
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

