import {
  Scene,
  MeshBuilder,
  Vector3,
  Mesh
} from '@babylonjs/core';
import { BaseConcept } from './BaseConcept';
import { ConceptConfig } from '../types';
import { Colors } from '../utils/Colors';
import { createNeonMaterial } from '../utils/Materials';
import { createBurstParticles, triggerBurst } from '../utils/ParticleHelpers';

/**
 * Intrusion Detection System (IDS) concept visualization
 * Shows monitoring console with pulsing alerts
 */
export class IDS extends BaseConcept {
  private console!: Mesh;
  private antenna!: Mesh;
  private screens: Mesh[] = [];
  private alertParticles: any;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'ids', config);
  }

  create(): void {
    // Create main console box
    this.console = MeshBuilder.CreateBox(
      'idsConsole',
      { width: 4, height: 3, depth: 2 },
      this.scene
    );
    this.console.position = this.position;

    const consoleMaterial = createNeonMaterial(
      'idsConsoleMat',
      Colors.DEFENSE_PRIMARY,
      this.scene,
      0.8
    );
    this.console.material = consoleMaterial;

    // Create multiple screen rectangles on front face
    for (let i = 0; i < 4; i++) {
      const screen = MeshBuilder.CreatePlane(
        `idsScreen_${i}`,
        { width: 0.8, height: 0.6 },
        this.scene
      );

      const row = Math.floor(i / 2);
      const col = i % 2;
      screen.position = new Vector3(
        this.position.x - 0.8 + col * 1.6,
        this.position.y + 0.6 - row * 1.2,
        this.position.z + 1.05
      );

      const screenMaterial = createNeonMaterial(
        `idsScreenMat_${i}`,
        Colors.DEFENSE_PRIMARY.scale(0.5),
        this.scene,
        0.5
      );
      screen.material = screenMaterial;
      this.screens.push(screen);
    }

    // Create rotating antenna on top
    this.antenna = MeshBuilder.CreateCylinder(
      'idsAntenna',
      { diameter: 0.3, height: 1.5 },
      this.scene
    );
    this.antenna.position = this.position.clone().add(new Vector3(0, 2.25, 0));

    const antennaMaterial = createNeonMaterial(
      'idsAntennaMat',
      Colors.DEFENSE_PRIMARY,
      this.scene,
      1.2
    );
    this.antenna.material = antennaMaterial;

    // Set main mesh for raycasting
    this.mesh = this.console;

    // Create alert particle system
    this.alertParticles = createBurstParticles(
      'idsAlertParticles',
      this.scene,
      this.position.clone().add(new Vector3(0, 1.5, 0)),
      Colors.THREATS_SECONDARY // Orange for alerts
    );

    console.log('IDS concept created');
  }

  animate(): void {
    let time = 0;
    let lastAlert = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Rotate antenna continuously
      if (this.antenna) {
        this.antenna.rotation.y += deltaTime * 0.5; // 30 degrees per second
      }

      // Pulse console
      const pulseFactor = 0.7 + Math.sin(time * 3) * 0.3;
      if (this.console && this.console.material) {
        const mat = this.console.material as any;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DEFENSE_PRIMARY.scale(pulseFactor);
        }
      }

      // Flicker screens
      this.screens.forEach((screen, index) => {
        if (screen.material) {
          const mat = screen.material as any;
          const flickerFactor = 0.3 + Math.sin(time * 4 + index) * 0.2;
          if (mat.emissiveColor) {
            mat.emissiveColor = Colors.DEFENSE_PRIMARY.scale(flickerFactor);
          }
        }
      });

      // Trigger alert burst every 5 seconds
      if (time - lastAlert > 5) {
        if (this.alertParticles) {
          triggerBurst(this.alertParticles, 20);

          // Flash console orange briefly
          if (this.console && this.console.material) {
            const mat = this.console.material as any;
            if (mat.emissiveColor) {
              mat.emissiveColor = Colors.THREATS_SECONDARY;
              setTimeout(() => {
                if (mat.emissiveColor) {
                  mat.emissiveColor = Colors.DEFENSE_PRIMARY.scale(0.8);
                }
              }, 300);
            }
          }
        }
        lastAlert = time;
      }
    });

    // Start alert particles
    this.alertParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.antenna?.dispose();
    this.screens.forEach(screen => screen.dispose());
    this.alertParticles?.dispose();
  }
}
