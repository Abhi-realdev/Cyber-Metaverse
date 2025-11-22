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
 * Hashing concept visualization
 * Shows one-way funnel/crusher with varied inputs producing fixed outputs
 */
export class Hashing extends BaseConcept {
  private funnel!: Mesh;
  private hashGenerator!: Mesh;
  private inputParticles!: ParticleSystem;
  private outputParticles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'hashing', config);
  }

  create(): void {
    // Create wide input funnel (top)
    this.funnel = MeshBuilder.CreateCylinder(
      'hashingFunnel',
      {
        diameterTop: 5,
        diameterBottom: 1.5,
        height: 4
      },
      this.scene
    );
    this.funnel.position = this.position.clone().add(new Vector3(0, 3, 0));

    const funnelMaterial = createNeonMaterial(
      'hashingFunnelMat',
      Colors.DATA_PRIMARY,
      this.scene,
      0.6
    );
    this.funnel.material = funnelMaterial;

    // Create hash generator box (bottom)
    this.hashGenerator = MeshBuilder.CreateBox(
      'hashingGenerator',
      { width: 3, height: 2, depth: 3 },
      this.scene
    );
    this.hashGenerator.position = this.position.clone().add(new Vector3(0, 0, 0));

    const generatorMaterial = createNeonMaterial(
      'hashingGeneratorMat',
      Colors.DATA_PRIMARY,
      this.scene,
      1.0
    );
    this.hashGenerator.material = generatorMaterial;

    // Input particles (varied colors and sizes - different input data)
    this.inputParticles = createParticleSystem(
      'hashingInputParticles',
      500,
      this.scene,
      this.position.clone().add(new Vector3(0, 7, 0))
    );

    this.inputParticles.minSize = 0.1;
    this.inputParticles.maxSize = 0.5; // Varied sizes

    // Multiple colors for different inputs
    this.inputParticles.color1 = new Color4(
      Colors.DEFENSE_PRIMARY.r,
      Colors.DEFENSE_PRIMARY.g,
      Colors.DEFENSE_PRIMARY.b,
      1
    );
    this.inputParticles.color2 = new Color4(
      Colors.NETWORK_PRIMARY.r,
      Colors.NETWORK_PRIMARY.g,
      Colors.NETWORK_PRIMARY.b,
      1
    );

    this.inputParticles.emitRate = 15;
    this.inputParticles.direction1 = new Vector3(0, -1, 0);
    this.inputParticles.direction2 = new Vector3(0, -1, 0);
    this.inputParticles.minEmitPower = 2;
    this.inputParticles.maxEmitPower = 2;
    this.inputParticles.minLifeTime = 3;
    this.inputParticles.maxLifeTime = 3.5;
    this.inputParticles.gravity = new Vector3(0, -1, 0);

    // Output particles (uniform green cubes - fixed-length hashes)
    this.outputParticles = createParticleSystem(
      'hashingOutputParticles',
      300,
      this.scene,
      this.position.clone().add(new Vector3(0, -1.5, 0))
    );

    // All same size (fixed-length output)
    this.outputParticles.minSize = 0.25;
    this.outputParticles.maxSize = 0.25;

    // All same color (uniform hash format)
    this.outputParticles.color1 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );
    this.outputParticles.color2 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );

    this.outputParticles.emitRate = 8;
    this.outputParticles.direction1 = new Vector3(0, -1, 0);
    this.outputParticles.direction2 = new Vector3(0, -1, 0);
    this.outputParticles.minEmitPower = 1;
    this.outputParticles.maxEmitPower = 1;
    this.outputParticles.minLifeTime = 2;
    this.outputParticles.maxLifeTime = 2.5;
    this.outputParticles.gravity = new Vector3(0, -2, 0);

    this.mesh = this.hashGenerator;

    console.log('Hashing concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse hash generator when processing
      if (this.hashGenerator && this.hashGenerator.material) {
        const mat = this.hashGenerator.material as any;
        const pulseFactor = 0.8 + Math.sin(time * 4) * 0.2;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_PRIMARY.scale(pulseFactor);
        }
      }

      // Slight rotation of funnel
      if (this.funnel) {
        this.funnel.rotation.y += deltaTime * 0.3;
      }
    });

    this.inputParticles.start();
    this.outputParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.funnel?.dispose();
    this.inputParticles?.dispose();
    this.outputParticles?.dispose();
  }
}
