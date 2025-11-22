import {
  Scene,
  MeshBuilder,
  Vector3,
  ParticleSystem,
  Color4,
  Mesh
} from '@babylonjs/core';
import { BaseConcept } from './BaseConcept';
import { ConceptConfig } from '../types';
import { Colors } from '../utils/Colors';
import { createNeonMaterial } from '../utils/Materials';
import { createParticleSystem } from '../utils/ParticleHelpers';

/**
 * Firewall concept visualization
 * Shows vertical barrier with green/red particles (safe/malicious data)
 */
export class Firewall extends BaseConcept {
  private wall!: Mesh;
  private safeParticles!: ParticleSystem;
  private maliciousParticles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'firewall', config);
  }

  create(): void {
    // Create vertical wall barrier (3-4 stacked planes)
    const wallGroup = new Mesh('firewallGroup', this.scene);
    wallGroup.position = this.position;

    for (let i = 0; i < 4; i++) {
      const plane = MeshBuilder.CreatePlane(
        `firewallPlane_${i}`,
        { width: 12, height: 1.5 },
        this.scene
      );

      plane.position.y = i * 2.2;
      const material = createNeonMaterial(
        `firewallMat_${i}`,
        Colors.DEFENSE_PRIMARY,
        this.scene,
        1.0
      );
      plane.material = material;
      plane.parent = wallGroup;
    }

    this.wall = wallGroup;
    this.mesh = wallGroup;

    // Create safe data particles (green - pass through)
    this.safeParticles = createParticleSystem(
      'firewallSafeParticles',
      500,
      this.scene,
      this.position.clone().add(new Vector3(-8, 4, 0))
    );

    this.safeParticles.minSize = 0.2;
    this.safeParticles.maxSize = 0.4;
    this.safeParticles.color1 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );
    this.safeParticles.color2 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      0.8
    );
    this.safeParticles.colorDead = new Color4(0, 1, 0, 0);

    this.safeParticles.emitRate = 10;
    this.safeParticles.minEmitPower = 5;
    this.safeParticles.maxEmitPower = 5;
    this.safeParticles.direction1 = new Vector3(1, 0, 0);
    this.safeParticles.direction2 = new Vector3(1, 0, 0);

    this.safeParticles.minLifeTime = 3;
    this.safeParticles.maxLifeTime = 3;
    this.safeParticles.gravity = Vector3.Zero();

    // Create malicious data particles (red - blocked)
    this.maliciousParticles = createParticleSystem(
      'firewallMaliciousParticles',
      500,
      this.scene,
      this.position.clone().add(new Vector3(-8, 2, 0))
    );

    this.maliciousParticles.minSize = 0.2;
    this.maliciousParticles.maxSize = 0.4;
    this.maliciousParticles.color1 = new Color4(
      Colors.PARTICLE_DANGER.r,
      Colors.PARTICLE_DANGER.g,
      Colors.PARTICLE_DANGER.b,
      1
    );
    this.maliciousParticles.color2 = new Color4(
      Colors.PARTICLE_DANGER.r,
      Colors.PARTICLE_DANGER.g,
      Colors.PARTICLE_DANGER.b,
      0.8
    );
    this.maliciousParticles.colorDead = new Color4(1, 0, 0, 0);

    this.maliciousParticles.emitRate = 8;
    this.maliciousParticles.minEmitPower = 5;
    this.maliciousParticles.maxEmitPower = 5;
    this.maliciousParticles.direction1 = new Vector3(1, 0, 0);
    this.maliciousParticles.direction2 = new Vector3(1, 0, 0);

    // Shorter lifetime - particles "bounce" off wall
    this.maliciousParticles.minLifeTime = 1.2;
    this.maliciousParticles.maxLifeTime = 1.5;
    this.maliciousParticles.gravity = Vector3.Zero();

    console.log('Firewall concept created');
  }

  animate(): void {
    // Start particle systems
    this.safeParticles.start();
    this.maliciousParticles.start();

    // Wall pulse animation
    let time = 0;
    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      time += this.scene.getEngine().getDeltaTime() / 1000;

      // Pulse effect on wall
      const pulseFactor = 0.8 + Math.sin(time * 2) * 0.2;
      if (this.wall && this.wall.material) {
        const mat = this.wall.material as any;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DEFENSE_PRIMARY.scale(pulseFactor);
        }
      }
    });
  }

  dispose(): void {
    super.dispose();
    this.safeParticles?.dispose();
    this.maliciousParticles?.dispose();
  }
}
