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
 * Encryption concept visualization
 * Shows encryption machine with input/output and processing chamber
 */
export class Encryption extends BaseConcept {
  private inputTunnel!: Mesh;
  private processingChamber!: Mesh;
  private outputTunnel!: Mesh;
  private gears: Mesh[] = [];
  private inputParticles!: ParticleSystem;
  private outputParticles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'encryption', config);
  }

  create(): void {
    // Input tunnel (left side)
    this.inputTunnel = MeshBuilder.CreateBox(
      'encryptionInput',
      { width: 2, height: 2, depth: 3 },
      this.scene
    );
    this.inputTunnel.position = this.position.clone().add(new Vector3(-5, 0, 0));

    const inputMaterial = createNeonMaterial(
      'encryptionInputMat',
      Colors.DATA_PRIMARY,
      this.scene,
      0.5
    );
    this.inputTunnel.material = inputMaterial;

    // Processing chamber (center)
    this.processingChamber = MeshBuilder.CreateBox(
      'encryptionChamber',
      { size: 4 },
      this.scene
    );
    this.processingChamber.position = this.position;

    const chamberMaterial = createNeonMaterial(
      'encryptionChamberMat',
      Colors.DATA_PRIMARY,
      this.scene,
      1.2
    );
    this.processingChamber.material = chamberMaterial;

    // Output tunnel (right side)
    this.outputTunnel = MeshBuilder.CreateBox(
      'encryptionOutput',
      { width: 2, height: 2, depth: 3 },
      this.scene
    );
    this.outputTunnel.position = this.position.clone().add(new Vector3(5, 0, 0));

    const outputMaterial = createNeonMaterial(
      'encryptionOutputMat',
      Colors.DATA_SECONDARY, // Yellow for encrypted
      this.scene,
      0.5
    );
    this.outputTunnel.material = outputMaterial;

    // Create rotating gears inside chamber (visible through transparency)
    for (let i = 0; i < 3; i++) {
      const gear = MeshBuilder.CreateTorus(
        `encryptionGear_${i}`,
        { diameter: 2 - i * 0.5, thickness: 0.2, tessellation: 8 },
        this.scene
      );

      gear.position = this.position.clone();
      gear.rotation.x = (Math.PI / 3) * i;

      const gearMaterial = createNeonMaterial(
        `encryptionGearMat_${i}`,
        Colors.DATA_PRIMARY.scale(0.7),
        this.scene,
        0.8
      );
      gear.material = gearMaterial;

      this.gears.push(gear);
    }

    // Input particles (green plaintext data)
    this.inputParticles = createParticleSystem(
      'encryptionInputParticles',
      300,
      this.scene,
      this.inputTunnel.position.clone().add(new Vector3(-2, 0, 0))
    );

    this.inputParticles.minSize = 0.2;
    this.inputParticles.maxSize = 0.3;
    this.inputParticles.color1 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );
    this.inputParticles.emitRate = 10;
    this.inputParticles.direction1 = new Vector3(1, 0, 0);
    this.inputParticles.direction2 = new Vector3(1, 0, 0);
    this.inputParticles.minEmitPower = 3;
    this.inputParticles.maxEmitPower = 3;
    this.inputParticles.minLifeTime = 2.5;
    this.inputParticles.maxLifeTime = 3;
    this.inputParticles.gravity = Vector3.Zero();

    // Output particles (yellow encrypted data)
    this.outputParticles = createParticleSystem(
      'encryptionOutputParticles',
      300,
      this.scene,
      this.outputTunnel.position.clone().add(new Vector3(2, 0, 0))
    );

    this.outputParticles.minSize = 0.2;
    this.outputParticles.maxSize = 0.3;
    this.outputParticles.color1 = new Color4(
      Colors.PARTICLE_ENCRYPTED.r,
      Colors.PARTICLE_ENCRYPTED.g,
      Colors.PARTICLE_ENCRYPTED.b,
      1
    );
    this.outputParticles.emitRate = 10;
    this.outputParticles.direction1 = new Vector3(1, 0, 0);
    this.outputParticles.direction2 = new Vector3(1, 0, 0);
    this.outputParticles.minEmitPower = 3;
    this.outputParticles.maxEmitPower = 3;
    this.outputParticles.minLifeTime = 2;
    this.outputParticles.maxLifeTime = 2.5;
    this.outputParticles.gravity = Vector3.Zero();

    this.mesh = this.processingChamber;

    console.log('Encryption concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Rotate processing chamber slowly
      if (this.processingChamber) {
        this.processingChamber.rotation.y += deltaTime * 0.2;
      }

      // Rotate gears at different speeds
      this.gears.forEach((gear, i) => {
        const speed = (i + 1) * 0.5;
        gear.rotation.z += deltaTime * speed * (i % 2 === 0 ? 1 : -1);
      });

      // Pulse chamber
      if (this.processingChamber && this.processingChamber.material) {
        const mat = this.processingChamber.material as any;
        const pulseFactor = 1.0 + Math.sin(time * 2) * 0.2;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_PRIMARY.scale(pulseFactor);
        }
      }
    });

    this.inputParticles.start();
    this.outputParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.inputTunnel?.dispose();
    this.outputTunnel?.dispose();
    this.gears.forEach(gear => gear.dispose());
    this.inputParticles?.dispose();
    this.outputParticles?.dispose();
  }
}
