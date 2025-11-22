import {
  Scene,
  MeshBuilder,
  Vector3,
  Mesh,
  ParticleSystem,
  Color4
} from '@babylonjs/core';
import { BaseConcept } from './BaseConcept';
import { ConceptConfig } from '../types';
import { Colors } from '../utils/Colors';
import { createNeonMaterial } from '../utils/Materials';
import { createParticleSystem } from '../utils/ParticleHelpers';

/**
 * Multi-Factor Authentication (MFA) concept visualization
 * Shows three-layer verification structure with particles passing through
 */
export class Authentication extends BaseConcept {
  private layers: Mesh[] = [];
  private particles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'authentication', config);
  }

  create(): void {
    // Create three layers representing MFA factors
    const layerSpacing = 2.5;

    // Layer 1: Password (keyhole symbol)
    const layer1 = this.createLayer(0, 'Password');
    this.layers.push(layer1);

    // Layer 2: Phone/Token (something you have)
    const layer2 = this.createLayer(layerSpacing, 'Phone');
    this.layers.push(layer2);

    // Layer 3: Biometric (something you are)
    const layer3 = this.createLayer(layerSpacing * 2, 'Biometric');
    this.layers.push(layer3);

    // Set main mesh for raycasting (use middle layer)
    this.mesh = layer2;

    // Create particle stream that passes through layers
    this.particles = createParticleSystem(
      'authParticles',
      300,
      this.scene,
      this.position.clone().add(new Vector3(0, -2, 0))
    );

    this.particles.minSize = 0.15;
    this.particles.maxSize = 0.25;

    // Start as cyan, will turn green as they pass through
    this.particles.color1 = new Color4(
      Colors.DEFENSE_PRIMARY.r,
      Colors.DEFENSE_PRIMARY.g,
      Colors.DEFENSE_PRIMARY.b,
      1
    );
    this.particles.color2 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );
    this.particles.colorDead = new Color4(0, 1, 0, 0);

    this.particles.emitRate = 8;
    this.particles.minEmitPower = 1;
    this.particles.maxEmitPower = 1;
    this.particles.direction1 = new Vector3(0, 1, 0);
    this.particles.direction2 = new Vector3(0, 1, 0);

    this.particles.minLifeTime = 6;
    this.particles.maxLifeTime = 7;
    this.particles.gravity = Vector3.Zero();

    console.log('Authentication concept created');
  }

  /**
   * Create a single authentication layer
   */
  private createLayer(heightOffset: number, label: string): Mesh {
    const layer = MeshBuilder.CreateBox(
      `authLayer_${label}`,
      { width: 3, height: 0.2, depth: 3 },
      this.scene
    );

    layer.position = this.position.clone().add(new Vector3(0, heightOffset, 0));

    const material = createNeonMaterial(
      `authLayerMat_${label}`,
      Colors.DEFENSE_PRIMARY,
      this.scene,
      0.8
    );
    layer.material = material;

    // Add symbol on layer
    const symbol = this.createSymbol(label);
    symbol.parent = layer;
    symbol.position = new Vector3(0, 0.5, 0);

    return layer;
  }

  /**
   * Create a simple symbol for each factor
   */
  private createSymbol(type: string): Mesh {
    let symbol: Mesh;

    if (type === 'Password') {
      // Keyhole shape (cylinder + box)
      symbol = MeshBuilder.CreateCylinder(
        'passwordSymbol',
        { diameter: 0.5, height: 0.1 },
        this.scene
      );
    } else if (type === 'Phone') {
      // Phone shape (rectangle)
      symbol = MeshBuilder.CreateBox(
        'phoneSymbol',
        { width: 0.5, height: 0.8, depth: 0.1 },
        this.scene
      );
    } else {
      // Fingerprint (torus approximation)
      symbol = MeshBuilder.CreateTorus(
        'biometricSymbol',
        { diameter: 0.6, thickness: 0.1, tessellation: 16 },
        this.scene
      );
    }

    const symbolMaterial = createNeonMaterial(
      `symbolMat_${type}`,
      Colors.DEFENSE_PRIMARY,
      this.scene,
      1.5
    );
    symbol.material = symbolMaterial;

    return symbol;
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse layers in sequence (cascading effect)
      this.layers.forEach((layer, index) => {
        if (layer.material) {
          const mat = layer.material as any;
          const pulseFactor = 0.6 + Math.sin(time * 2 + index * 0.5) * 0.4;
          if (mat.emissiveColor) {
            mat.emissiveColor = Colors.DEFENSE_PRIMARY.scale(pulseFactor);
          }
        }
      });
    });

    // Start particles
    this.particles.start();
  }

  dispose(): void {
    super.dispose();
    this.layers.forEach(layer => layer.dispose());
    this.particles?.dispose();
  }
}
