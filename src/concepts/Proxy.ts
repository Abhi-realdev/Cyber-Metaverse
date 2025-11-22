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
 * Proxy Server concept visualization
 * Shows client requests going through proxy server before reaching destination
 */
export class Proxy extends BaseConcept {
  private client!: Mesh;
  private proxyServer!: Mesh;
  private destinationServer!: Mesh;
  private clientToProxyParticles!: ParticleSystem;
  private proxyToServerParticles!: ParticleSystem;
  private connections: Mesh[] = [];

  constructor(scene: Scene, config: ConceptConfig) {
    super(scene, 'proxy', config);
  }

  create(): void {
    // Create client (left)
    this.client = MeshBuilder.CreateSphere(
      'proxyClient',
      { diameter: 1.5, segments: 16 },
      this.scene
    );
    this.client.position = this.position.clone().add(new Vector3(-6, 0, 0));

    const clientMaterial = createNeonMaterial(
      'proxyClientMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.8
    );
    this.client.material = clientMaterial;

    // Create proxy server (center)
    this.proxyServer = MeshBuilder.CreateBox(
      'proxyServer',
      { width: 2.5, height: 3, depth: 2 },
      this.scene
    );
    this.proxyServer.position = this.position;

    const proxyMaterial = createNeonMaterial(
      'proxyServerMat',
      Colors.NETWORK_SECONDARY, // Purple for proxy
      this.scene,
      1.0
    );
    this.proxyServer.material = proxyMaterial;

    // Create destination server (right)
    this.destinationServer = MeshBuilder.CreateBox(
      'proxyDestination',
      { width: 2, height: 3, depth: 1 },
      this.scene
    );
    this.destinationServer.position = this.position.clone().add(new Vector3(6, 0, 0));

    const destinationMaterial = createNeonMaterial(
      'proxyDestinationMat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.8
    );
    this.destinationServer.material = destinationMaterial;

    // Create connection from client to proxy
    const connection1 = MeshBuilder.CreateBox(
      'proxyConnection1',
      { width: 6, height: 0.2, depth: 0.2 },
      this.scene
    );
    connection1.position = this.position.clone().add(new Vector3(-3, 0, 0));

    const connection1Material = createNeonMaterial(
      'proxyConnection1Mat',
      Colors.NETWORK_PRIMARY,
      this.scene,
      0.4
    );
    connection1.material = connection1Material;
    this.connections.push(connection1);

    // Create connection from proxy to server
    const connection2 = MeshBuilder.CreateBox(
      'proxyConnection2',
      { width: 6, height: 0.2, depth: 0.2 },
      this.scene
    );
    connection2.position = this.position.clone().add(new Vector3(3, 0, 0));

    const connection2Material = createNeonMaterial(
      'proxyConnection2Mat',
      Colors.NETWORK_SECONDARY,
      this.scene,
      0.4
    );
    connection2.material = connection2Material;
    this.connections.push(connection2);

    // Create particles from client to proxy
    this.clientToProxyParticles = createParticleSystem(
      'proxyClientToProxyParticles',
      300,
      this.scene,
      this.client.position
    );

    this.clientToProxyParticles.minSize = 0.2;
    this.clientToProxyParticles.maxSize = 0.3;
    this.clientToProxyParticles.color1 = new Color4(
      Colors.NETWORK_PRIMARY.r,
      Colors.NETWORK_PRIMARY.g,
      Colors.NETWORK_PRIMARY.b,
      1
    );
    this.clientToProxyParticles.color2 = new Color4(
      Colors.NETWORK_PRIMARY.r,
      Colors.NETWORK_PRIMARY.g,
      Colors.NETWORK_PRIMARY.b,
      0.8
    );
    this.clientToProxyParticles.emitRate = 10;
    this.clientToProxyParticles.direction1 = new Vector3(1, 0, 0);
    this.clientToProxyParticles.direction2 = new Vector3(1, 0, 0);
    this.clientToProxyParticles.minEmitPower = 4;
    this.clientToProxyParticles.maxEmitPower = 4;
    this.clientToProxyParticles.minLifeTime = 1.5;
    this.clientToProxyParticles.maxLifeTime = 2;
    this.clientToProxyParticles.gravity = Vector3.Zero();

    // Create particles from proxy to server
    this.proxyToServerParticles = createParticleSystem(
      'proxyProxyToServerParticles',
      300,
      this.scene,
      this.proxyServer.position
    );

    this.proxyToServerParticles.minSize = 0.2;
    this.proxyToServerParticles.maxSize = 0.3;
    this.proxyToServerParticles.color1 = new Color4(
      Colors.NETWORK_SECONDARY.r,
      Colors.NETWORK_SECONDARY.g,
      Colors.NETWORK_SECONDARY.b,
      1
    );
    this.proxyToServerParticles.color2 = new Color4(
      Colors.NETWORK_SECONDARY.r,
      Colors.NETWORK_SECONDARY.g,
      Colors.NETWORK_SECONDARY.b,
      0.8
    );
    this.proxyToServerParticles.emitRate = 10;
    this.proxyToServerParticles.direction1 = new Vector3(1, 0, 0);
    this.proxyToServerParticles.direction2 = new Vector3(1, 0, 0);
    this.proxyToServerParticles.minEmitPower = 4;
    this.proxyToServerParticles.maxEmitPower = 4;
    this.proxyToServerParticles.minLifeTime = 1.5;
    this.proxyToServerParticles.maxLifeTime = 2;
    this.proxyToServerParticles.gravity = Vector3.Zero();

    this.mesh = this.proxyServer;

    console.log('Proxy concept created');
  }

  animate(): void {
    let time = 0;

    this.scene.registerBeforeRender(() => {
      if (!this.animationActive) return;

      const deltaTime = this.scene.getEngine().getDeltaTime() / 1000;
      time += deltaTime;

      // Pulse client
      if (this.client && this.client.material) {
        const mat = this.client.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      // Pulse proxy server (more prominent)
      if (this.proxyServer && this.proxyServer.material) {
        const mat = this.proxyServer.material as any;
        const pulseFactor = 0.8 + Math.sin(time * 3) * 0.4;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_SECONDARY.scale(pulseFactor);
        }
      }

      // Pulse destination server
      if (this.destinationServer && this.destinationServer.material) {
        const mat = this.destinationServer.material as any;
        const pulseFactor = 0.7 + Math.sin(time * 2 + 0.5) * 0.3;
        if (mat.emissiveColor) {
          mat.emissiveColor = Colors.NETWORK_PRIMARY.scale(pulseFactor);
        }
      }

      // Pulse connections
      this.connections.forEach((conn, index) => {
        if (conn && conn.material) {
          const mat = conn.material as any;
          const pulseFactor = 0.4 + Math.sin(time * 4 + index) * 0.3;
          if (mat.emissiveColor) {
            mat.emissiveColor = (index === 0 ? Colors.NETWORK_PRIMARY : Colors.NETWORK_SECONDARY).scale(pulseFactor);
          }
        }
      });

      // Rotate proxy server slowly (processing requests)
      if (this.proxyServer) {
        this.proxyServer.rotation.y += deltaTime * 0.1;
      }
    });

    this.clientToProxyParticles.start();
    this.proxyToServerParticles.start();
  }

  dispose(): void {
    super.dispose();
    this.client?.dispose();
    this.proxyServer?.dispose();
    this.destinationServer?.dispose();
    this.connections.forEach(conn => conn.dispose());
    this.clientToProxyParticles?.dispose();
    this.proxyToServerParticles?.dispose();
  }
}

