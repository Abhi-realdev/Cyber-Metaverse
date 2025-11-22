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
 * Backup concept visualization
 * Shows data being copied to backup storage (duplication process)
 */
export class Backup extends BaseConcept {
  private sourceStorage!: Mesh;
  private backupStorage!: Mesh;
  private connection!: Mesh;
  private backupParticles!: ParticleSystem;
  private sourceParticles!: ParticleSystem;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'backup', config);
  }

  create(): void {
    // Create source storage (left)
    this.sourceStorage = MeshBuilder.CreateBox(
      'backupSource',
      { width: 2, height: 4, depth: 2 },
      this.scene
    );
    this.sourceStorage.position = this.position.clone().add(new Vector3(-4, 0, 0));

    const sourceMaterial = createNeonMaterial(
      'backupSourceMat',
      Colors.DATA_PRIMARY,
      this.scene,
      0.8
    );
    this.sourceStorage.material = sourceMaterial;

    // Create backup storage (right)
    this.backupStorage = MeshBuilder.CreateBox(
      'backupTarget',
      { width: 2, height: 4, depth: 2 },
      this.scene
    );
    this.backupStorage.position = this.position.clone().add(new Vector3(4, 0, 0));

    const backupMaterial = createNeonMaterial(
      'backupTargetMat',
      Colors.DATA_SECONDARY, // Yellow
      this.scene,
      0.8
    );
    this.backupStorage.material = backupMaterial;

    // Create connection line between storages
    this.connection = MeshBuilder.CreateBox(
      'backupConnection',
      { width: 8, height: 0.2, depth: 0.2 },
      this.scene
    );
    this.connection.position = this.position.clone().add(new Vector3(0, 0, 0));

    const connectionMaterial = createNeonMaterial(
      'backupConnectionMat',
      Colors.DATA_PRIMARY,
      this.scene,
      0.5
    );
    this.connection.material = connectionMaterial;

    // Source particles (data being backed up)
    this.sourceParticles = createParticleSystem(
      'backupSourceParticles',
      200,
      this.scene,
      this.sourceStorage.position
    );

    this.sourceParticles.minSize = 0.15;
    this.sourceParticles.maxSize = 0.25;
    this.sourceParticles.color1 = new Color4(
      Colors.DATA_PRIMARY.r,
      Colors.DATA_PRIMARY.g,
      Colors.DATA_PRIMARY.b,
      1
    );
    this.sourceParticles.color2 = new Color4(
      Colors.DATA_PRIMARY.r,
      Colors.DATA_PRIMARY.g,
      Colors.DATA_PRIMARY.b,
      0.8
    );
    this.sourceParticles.emitRate = 8;
    this.sourceParticles.createBoxEmitter(
      new Vector3(-0.5, -0.5, -0.5),
      new Vector3(0.5, 0.5, 0.5),
      new Vector3(0, 0, 0),
      new Vector3(0, 0, 0)
    );
    this.sourceParticles.minLifeTime = 1;
    this.sourceParticles.maxLifeTime = 1.5;
    this.sourceParticles.gravity = Vector3.Zero();

    // Backup particles (flowing from source to backup)
    this.backupParticles = createParticleSystem(
      'backupParticles',
      300,
      this.scene,
      this.sourceStorage.position
    );

    this.backupParticles.minSize = 0.2;
    this.backupParticles.maxSize = 0.3;
    this.backupParticles.color1 = new Color4(
      Colors.DATA_SECONDARY.r,
      Colors.DATA_SECONDARY.g,
      Colors.DATA_SECONDARY.b,
      1
    );
    this.backupParticles.color2 = new Color4(
      Colors.DATA_SECONDARY.r,
      Colors.DATA_SECONDARY.g,
      Colors.DATA_SECONDARY.b,
      0.8
    );
    this.backupParticles.emitRate = 10;
    this.backupParticles.direction1 = new Vector3(1, 0, 0);
    this.backupParticles.direction2 = new Vector3(1, 0, 0);
    this.backupParticles.minEmitPower = 4;
    this.backupParticles.maxEmitPower = 4;
    this.backupParticles.minLifeTime = 2;
    this.backupParticles.maxLifeTime = 2.5;
    this.backupParticles.gravity = Vector3.Zero();

    this.mesh = this.connection;

    console.log('Backup concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse source storage
      if (this.sourceStorage && this.sourceStorage.material) {
        const mat = this.sourceStorage.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_PRIMARY.scale(pulseFactor);
        }
      }

      // Pulse backup storage (slightly offset)
      if (this.backupStorage && this.backupStorage.material) {
        const mat = this.backupStorage.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2 + 0.5) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_SECONDARY.scale(pulseFactor);
        }
      }

      // Pulse connection line
      if (this.connection && this.connection.material) {
        const mat = this.connection.material as any;
        const pulseFactor = 0.5 + Math.sin(time * 3) * 0.5;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_PRIMARY.scale(pulseFactor);
        }
      }

      // Animate connection scaling (data flow visualization)
      const scaleX = 1 + Math.sin(time * 4) * 0.1;
      if (this.connection) {
        this.connection.scaling.x = scaleX;
      }
    });

    this.sourceParticles.start();
    this.backupParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.sourceStorage?.dispose();
    this.backupStorage?.dispose();
    this.connection?.dispose();
    this.sourceParticles?.dispose();
    this.backupParticles?.dispose();
  }
}

