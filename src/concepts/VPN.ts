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
import { createNeonMaterial, createTransparentNeonMaterial } from '../utils/Materials';
import { createParticleSystem } from '../utils/ParticleHelpers';

/**
 * VPN Tunnel concept visualization
 * Shows encrypted tunnel with data flowing through it
 */
export class VPN extends BaseConcept {
  private tunnel!: Mesh;
  private clientNode!: Mesh;
  private serverNode!: Mesh;
  private encryptedParticles!: ParticleSystem;
  private tunnelMaterial: any;

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'vpn', config);
  }

  create(): void {
    // Create client node (left)
    this.clientNode = MeshBuilder.CreateSphere(
      'vpnClient',
      { diameter: 1.5, segments: 16 },
      this.scene
    );
    this.clientNode.position = this.position.clone().add(new Vector3(-6, 0, 0));

    const clientMaterial = createNeonMaterial(
      'vpnClientMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      1.0
    );
    this.clientNode.material = clientMaterial;

    // Create server node (right)
    this.serverNode = MeshBuilder.CreateSphere(
      'vpnServer',
      { diameter: 1.5, segments: 16 },
      this.scene
    );
    this.serverNode.position = this.position.clone().add(new Vector3(6, 0, 0));

    const serverMaterial = createNeonMaterial(
      'vpnServerMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      1.0
    );
    this.serverNode.material = serverMaterial;

    // Create tunnel (cylinder connecting client and server)
    this.tunnel = MeshBuilder.CreateCylinder(
      'vpnTunnel',
      {
        diameter: 2,
        height: 12,
        tessellation: 16
      },
      this.scene
    );
    this.tunnel.position = this.position;
    this.tunnel.rotation.z = Math.PI / 2; // Rotate to be horizontal

    this.tunnelMaterial = createTransparentNeonMaterial(
      'vpnTunnelMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.3
    );
    this.tunnel.material = this.tunnelMaterial;

    // Create encrypted particles flowing through tunnel
    this.encryptedParticles = createParticleSystem(
      'vpnEncryptedParticles',
      500,
      this.scene,
      this.clientNode.position
    );

    this.encryptedParticles.minSize = 0.15;
    this.encryptedParticles.maxSize = 0.25;
    this.encryptedParticles.color1 = new Color4(
      Colors.NETWORK_PRIMARY.r,
      Colors.NETWORK_PRIMARY.g,
      Colors.NETWORK_PRIMARY.b,
      1
    );
    this.encryptedParticles.color2 = new Color4(
      Colors.NETWORK_SECONDARY.r,
      Colors.NETWORK_SECONDARY.g,
      Colors.NETWORK_SECONDARY.b,
      1
    );
    this.encryptedParticles.emitRate = 15;
    this.encryptedParticles.direction1 = new Vector3(1, 0, 0);
    this.encryptedParticles.direction2 = new Vector3(1, 0, 0);
    this.encryptedParticles.minEmitPower = 5;
    this.encryptedParticles.maxEmitPower = 5;
    this.encryptedParticles.minLifeTime = 2.5;
    this.encryptedParticles.maxLifeTime = 3;
    this.encryptedParticles.gravity = Vector3.Zero();

    // Create inner tunnel effect (smaller cylinder inside)
    const innerTunnel = MeshBuilder.CreateCylinder(
      'vpnInnerTunnel',
      {
        diameter: 1.5,
        height: 12,
        tessellation: 16
      },
      this.scene
    );
    innerTunnel.position = this.position;
    innerTunnel.rotation.z = Math.PI / 2;

    const innerMaterial = createTransparentNeonMaterial(
      'vpnInnerTunnelMat',
      Colors.NETWORK_SECONDARY,
      this.scene,
      0.2
    );
    innerTunnel.material = innerMaterial;

    this.mesh = this.tunnel;

    console.log('VPN concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse client and server nodes
      if (this.clientNode && this.clientNode.material) {
        const mat = this.clientNode.material as any;
        const pulseFactor = 0.8 + Math.sin(time * 2) * 0.2;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      if (this.serverNode && this.serverNode.material) {
        const mat = this.serverNode.material as any;
        const pulseFactor = 0.8 + Math.sin(time * 2 + 0.5) * 0.2;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      // Pulse tunnel (encryption visualization)
      if (this.tunnelMaterial) {
        const pulseFactor = 0.3 + Math.sin(time * 3) * 0.2;
        this.tunnelMaterial.alpha = pulseFactor;
      }

      // Rotate tunnel slowly
      if (this.tunnel) {
        this.tunnel.rotation.y += deltaTime * 0.1;
      }
    });

    this.encryptedParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.clientNode?.dispose();
    this.serverNode?.dispose();
    this.tunnel?.dispose();
    this.encryptedParticles?.dispose();
  }
}

