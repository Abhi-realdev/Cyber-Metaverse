import {
  Scene,
  MeshBuilder,
  Vector3,
  Mesh,
  Color3,
  ParticleSystem
} from '@babylonjs/core';
import { BaseConcept } from './BaseConcept';
import { ConceptConfig } from '../types';
import { Colors } from '../utils/Colors';
import { createNeonMaterial } from '../utils/Materials';
import { createDataStreamParticles } from '../utils/ParticleHelpers';

/**
 * DDoS Attacks concept visualization
 * Shows server under attack from multiple attacker nodes
 */
export class DDoS extends BaseConcept {
  private server!: Mesh;
  private attackerNodes: Mesh[] = [];
  private attackStreams: ParticleSystem[] = [];
  private serverHealth = 1.0; // 1.0 = healthy, 0.0 = overwhelmed

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'ddos', config);
  }

  create(): void {
    // Create central server (target)
    this.server = MeshBuilder.CreateBox(
      'ddosServer',
      { width: 2, height: 6, depth: 2 },
      this.scene
    );
    this.server.position = this.position;

    const serverMaterial = createNeonMaterial(
      'ddosServerMat',
      Colors.DEFENSE_PRIMARY, // Starts cyan (healthy)
      this.scene,
      1.0
    );
    this.server.material = serverMaterial;

    // Create attacker nodes in circle around server
    const attackerCount = 12;
    const radius = 10;

    for (let i = 0; i < attackerCount; i++) {
      const angle = (Math.PI * 2 * i) / attackerCount;
      const x = this.position.x + Math.cos(angle) * radius;
      const z = this.position.z + Math.sin(angle) * radius;

      const attacker = MeshBuilder.CreateBox(
        `ddosAttacker_${i}`,
        { size: 1 },
        this.scene
      );
      attacker.position = new Vector3(x, this.position.y, z);

      const attackerMaterial = createNeonMaterial(
        `ddosAttackerMat_${i}`,
        Colors.THREATS_PRIMARY,
        this.scene,
        0.8
      );
      attacker.material = attackerMaterial;

      this.attackerNodes.push(attacker);

      // Create attack stream from this attacker to server
      const stream = createDataStreamParticles(
        `ddosStream_${i}`,
        this.scene,
        attacker.position,
        this.position,
        Colors.THREATS_PRIMARY,
        15
      );

      this.attackStreams.push(stream);
    }

    this.mesh = this.server;

    console.log('DDoS concept created');
  }

  animate(): void {
    let time = 0;
    const cycleDuration = 10; // 10 second attack cycle

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Calculate server health based on time in cycle
      const cycleProgress = (time % cycleDuration) / cycleDuration;

      if (cycleProgress < 0.8) {
        // Under attack - health decreasing
        this.serverHealth = 1.0 - cycleProgress / 0.8;
      } else {
        // Recovery phase
        this.serverHealth = (cycleProgress - 0.8) / 0.2;
      }

      // Update server color based on health
      if (this.server && this.server.material) {
        const mat = this.server.material as any;
        if (mat.emissiveColor) {
          let color: Color3;

          if (this.serverHealth > 0.7) {
            // Healthy - cyan
            color = Colors.DEFENSE_PRIMARY;
          } else if (this.serverHealth > 0.4) {
            // Under load - yellow
            color = Colors.DATA_SECONDARY;
          } else if (this.serverHealth > 0.2) {
            // Heavy load - orange
            color = Colors.THREATS_SECONDARY;
          } else {
            // Overwhelmed - red, flashing
            const flashFactor = Math.sin(time * 10) > 0 ? 1.5 : 0.5;
            color = Colors.THREATS_PRIMARY.scale(flashFactor);
          }

          mat.emissiveColor = color;
        }
      }

      // Server shake when overwhelmed
      if (this.serverHealth < 0.3) {
        const shakeAmount = (0.3 - this.serverHealth) * 0.5;
        this.server.position.x = this.position.x + (Math.random() - 0.5) * shakeAmount;
        this.server.position.z = this.position.z + (Math.random() - 0.5) * shakeAmount;
      } else {
        // Reset position
        this.server.position.x = this.position.x;
        this.server.position.z = this.position.z;
      }

      // Pulse attacker nodes
      this.attackerNodes.forEach((node, i) => {
        if (node.material) {
          const mat = node.material as any;
          const pulseFactor = 0.6 + Math.sin(time * 3 + i * 0.3) * 0.4;
          if (mat.emissiveColor) {
            mat.emissiveColor = Colors.THREATS_PRIMARY.scale(pulseFactor);
          }
        }
      });
    });

    // Start all attack streams
    this.attackStreams.forEach(stream => stream.start());
  }

  dispose(): void {
    super.dispose();
    this.attackerNodes.forEach(node => node.dispose());
    this.attackStreams.forEach(stream => stream.dispose());
  }
}
