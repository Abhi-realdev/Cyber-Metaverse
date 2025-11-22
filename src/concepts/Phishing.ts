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
 * Phishing concept visualization
 * Shows email envelope with fishing hook catching victim particles
 */
export class Phishing extends BaseConcept {
  private hook!: Mesh;
  private victimParticles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'phishing', config);
  }

  create(): void {
    // Create email envelope
    const envelopeBody = MeshBuilder.CreateBox(
      'phishingEnvelope',
      { width: 5, height: 3, depth: 1 },
      this.scene
    );
    envelopeBody.position = this.position;

    const envelopeMaterial = createNeonMaterial(
      'phishingEnvelopeMat',
      Colors.THREATS_PRIMARY,
      this.scene,
      0.8
    );
    envelopeBody.material = envelopeMaterial;

    // Create envelope flap (open at top)
    const flap1 = MeshBuilder.CreateBox(
      'phishingFlap1',
      { width: 5, height: 0.1, depth: 1.5 },
      this.scene
    );
    flap1.position = this.position.clone().add(new Vector3(-1.5, 1.5, 0));
    flap1.rotation.z = -Math.PI / 6;
    flap1.material = envelopeMaterial;

    const flap2 = MeshBuilder.CreateBox(
      'phishingFlap2',
      { width: 5, height: 0.1, depth: 1.5 },
      this.scene
    );
    flap2.position = this.position.clone().add(new Vector3(1.5, 1.5, 0));
    flap2.rotation.z = Math.PI / 6;
    flap2.material = envelopeMaterial;

    // Create fishing hook (torus + hook shape)
    const hookRing = MeshBuilder.CreateTorus(
      'phishingHookRing',
      { diameter: 1, thickness: 0.2, tessellation: 16 },
      this.scene
    );
    hookRing.position = this.position.clone().add(new Vector3(0, 3, 0));

    const hookPoint = MeshBuilder.CreateCylinder(
      'phishingHookPoint',
      { diameter: 0.2, height: 1 },
      this.scene
    );
    hookPoint.position = this.position.clone().add(new Vector3(0.5, 2.5, 0));
    hookPoint.rotation.z = Math.PI / 4;

    const hookMaterial = createNeonMaterial(
      'phishingHookMat',
      Colors.THREATS_SECONDARY, // Orange
      this.scene,
      1.5
    );
    hookRing.material = hookMaterial;
    hookPoint.material = hookMaterial;

    this.hook = hookRing;
    this.mesh = envelopeBody;

    // Create victim particles (cyan users being drawn to hook)
    this.victimParticles = createParticleSystem(
      'phishingVictimParticles',
      300,
      this.scene,
      this.position.clone().add(new Vector3(0, 0, 0))
    );

    this.victimParticles.minSize = 0.2;
    this.victimParticles.maxSize = 0.3;
    this.victimParticles.color1 = new Color4(
      Colors.PARTICLE_NEUTRAL.r,
      Colors.PARTICLE_NEUTRAL.g,
      Colors.PARTICLE_NEUTRAL.b,
      1
    );
    this.victimParticles.color2 = new Color4(
      Colors.THREATS_PRIMARY.r,
      Colors.THREATS_PRIMARY.g,
      Colors.THREATS_PRIMARY.b,
      1
    ); // Turn red when caught
    this.victimParticles.colorDead = new Color4(1, 0, 0, 0);

    // Emit particles in circle around envelope
    this.victimParticles.createSphereEmitter(8, 0);
    this.victimParticles.emitRate = 5;
    this.victimParticles.minEmitPower = 1;
    this.victimParticles.maxEmitPower = 2;

    // Particles slowly drift toward hook (using gravity/direction)
    this.victimParticles.minLifeTime = 4;
    this.victimParticles.maxLifeTime = 5;
    this.victimParticles.gravity = new Vector3(0, 0.5, 0); // Slight upward drift

    console.log('Phishing concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Hook bobbing animation (up and down)
      const bobOffset = Math.sin(time * 2) * 0.5;
      if (this.hook) {
        this.hook.position.y = this.position.y + 3 + bobOffset;
      }

      // Flash hook occasionally (enticing lure)
      if (Math.floor(time * 2) % 3 === 0) {
        if (this.hook && this.hook.material) {
          const mat = this.hook.material as any;
          const flashFactor = 1.5 + Math.sin(time * 10) * 0.5;
          if (mat.emissiveColor) {
            mat.emissiveColor = Colors.THREATS_SECONDARY.scale(flashFactor);
          }
        }
      }
    });

    this.victimParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.hook?.dispose();
    this.victimParticles?.dispose();
  }
}
