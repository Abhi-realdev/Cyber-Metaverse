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
 * SSL/TLS concept visualization
 * Shows handshake process between client and server with certificate validation
 */
export class SSL extends BaseConcept {
  private client!: Mesh;
  private server!: Mesh;
  private certificate!: Mesh;
  private lockIcon!: Mesh;
  private handshakeParticles!: ParticleSystem;
  private secureConnection!: Mesh;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'ssl', config);
  }

  create(): void {
    // Create client (left)
    this.client = MeshBuilder.CreateBox(
      'sslClient',
      { width: 2, height: 3, depth: 1 },
      this.scene
    );
    this.client.position = this.position.clone().add(new Vector3(-4, 0, 0));

    const clientMaterial = createNeonMaterial(
      'sslClientMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.8
    );
    this.client.material = clientMaterial;

    // Create server (right)
    this.server = MeshBuilder.CreateBox(
      'sslServer',
      { width: 2, height: 3, depth: 1 },
      this.scene
    );
    this.server.position = this.position.clone().add(new Vector3(4, 0, 0));

    const serverMaterial = createNeonMaterial(
      'sslServerMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.8
    );
    this.server.material = serverMaterial;

    // Create certificate (floating above server)
    this.certificate = MeshBuilder.CreateBox(
      'sslCertificate',
      { width: 1.5, height: 2, depth: 0.2 },
      this.scene
    );
    this.certificate.position = this.position.clone().add(new Vector3(4, 2.5, 0));

    const certificateMaterial = createNeonMaterial(
      'sslCertificateMat',
      Colors.DATA_SECONDARY, // Yellow/gold for certificate
      this.scene,
      1.2
    );
    this.certificate.material = certificateMaterial;

    // Create lock icon (above connection)
    this.lockIcon = MeshBuilder.CreateBox(
      'sslLock',
      { width: 1, height: 1.5, depth: 0.5 },
      this.scene
    );
    this.lockIcon.position = this.position.clone().add(new Vector3(0, 1.5, 0));

    const lockMaterial = createNeonMaterial(
      'sslLockMat',
      Colors.PARTICLE_SAFE, // Green for secure
      this.scene,
      1.5
    );
    this.lockIcon.material = lockMaterial;

    // Create secure connection line
    this.secureConnection = MeshBuilder.CreateBox(
      'sslConnection',
      { width: 8, height: 0.3, depth: 0.3 },
      this.scene
    );
    this.secureConnection.position = this.position;

    const connectionMaterial = createNeonMaterial(
      'sslConnectionMat',
      Colors.PARTICLE_SAFE, // Green for secure
      this.scene,
      0.6
    );
    this.secureConnection.material = connectionMaterial;

    // Create handshake particles (flowing between client and server)
    this.handshakeParticles = createParticleSystem(
      'sslHandshakeParticles',
      400,
      this.scene,
      this.client.position
    );

    this.handshakeParticles.minSize = 0.2;
    this.handshakeParticles.maxSize = 0.3;
    this.handshakeParticles.color1 = new Color4(
      Colors.NETWORK_PRIMARY.r,
      Colors.NETWORK_PRIMARY.g,
      Colors.NETWORK_PRIMARY.b,
      1
    );
    this.handshakeParticles.color2 = new Color4(
      Colors.PARTICLE_SAFE.r,
      Colors.PARTICLE_SAFE.g,
      Colors.PARTICLE_SAFE.b,
      1
    );
    this.handshakeParticles.emitRate = 12;
    this.handshakeParticles.direction1 = new Vector3(1, 0, 0);
    this.handshakeParticles.direction2 = new Vector3(1, 0, 0);
    this.handshakeParticles.minEmitPower = 4;
    this.handshakeParticles.maxEmitPower = 4;
    this.handshakeParticles.minLifeTime = 2;
    this.handshakeParticles.maxLifeTime = 2.5;
    this.handshakeParticles.gravity = Vector3.Zero();

    this.mesh = this.secureConnection;

    console.log('SSL concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse client and server
      if (this.client && this.client.material) {
        const mat = this.client.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      if (this.server && this.server.material) {
        const mat = this.server.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2 + 0.5) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      // Certificate floating animation
      if (this.certificate) {
        this.certificate.position.y = this.position.y + 2.5 + Math.sin(time * 1.5) * 0.3;
        this.certificate.rotation.y += deltaTime * 0.2;
      }

      // Pulse certificate (validation process)
      if (this.certificate && this.certificate.material) {
        const mat = this.certificate.material as any;
        const pulseFactor = 1.0 + Math.sin(time * 3) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.DATA_SECONDARY.scale(pulseFactor);
        }
      }

      // Pulse lock icon (secure indicator)
      if (this.lockIcon && this.lockIcon.material) {
        const mat = this.lockIcon.material as any;
        const pulseFactor = 1.2 + Math.sin(time * 4) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.PARTICLE_SAFE.scale(pulseFactor);
        }
      }

      // Pulse secure connection
      if (this.secureConnection && this.secureConnection.material) {
        const mat = this.secureConnection.material as any;
        const pulseFactor = 0.5 + Math.sin(time * 3) * 0.5;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.PARTICLE_SAFE.scale(pulseFactor);
        }
      }
    });

    this.handshakeParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.client?.dispose();
    this.server?.dispose();
    this.certificate?.dispose();
    this.lockIcon?.dispose();
    this.secureConnection?.dispose();
    this.handshakeParticles?.dispose();
  }
}

