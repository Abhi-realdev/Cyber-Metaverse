import {
  Scene,
  MeshBuilder,
  Vector3,
  Color3
} from '@babylonjs/core';
import { Colors } from '../utils/Colors';
import { createFloorMaterial, createNeonMaterial, ensureGlowLayer } from '../utils/Materials';

/**
 * Central hub - the starting area where players spawn
 * Contains portals/pathways to the four thematic areas
 */
export class CentralHub {
  private scene: Scene;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  /**
   * Create the central hub geometry
   */
  create(): void {
    // Ensure glow layer exists
    ensureGlowLayer(this.scene);

    // Create main hub platform (circular area)
    const hubFloor = MeshBuilder.CreateCylinder(
      'hubFloor',
      {
        diameter: 30,
        height: 0.5,
        tessellation: 32
      },
      this.scene
    );
    hubFloor.position.y = 0;

    // Apply floor material
    const floorMaterial = createFloorMaterial('hubFloorMat', Colors.HUB_FLOOR, this.scene);
    hubFloor.material = floorMaterial;

    // Make floor solid (collision)
    hubFloor.checkCollisions = true;

    // Create central pillar/beacon
    const beacon = MeshBuilder.CreateCylinder(
      'beacon',
      {
        diameter: 2,
        height: 8,
        tessellation: 16
      },
      this.scene
    );
    beacon.position = new Vector3(0, 4, 0);

    const beaconMaterial = createNeonMaterial('beaconMat', Colors.HUB_PRIMARY, this.scene, 1.5);
    beacon.material = beaconMaterial;

    // Create four pathways leading to each area
    this.createPathway('north', new Vector3(0, 0.25, 20), Colors.DEFENSE_PRIMARY);
    this.createPathway('east', new Vector3(20, 0.25, 0), Colors.THREATS_PRIMARY);
    this.createPathway('south', new Vector3(0, 0.25, -20), Colors.DATA_PRIMARY);
    this.createPathway('west', new Vector3(-20, 0.25, 0), Colors.NETWORK_PRIMARY);

    // Create area platforms connected to pathways
    this.createAreaPlatform('defense', new Vector3(0, 0, 35), Colors.DEFENSE_PRIMARY);
    this.createAreaPlatform('threats', new Vector3(35, 0, 0), Colors.THREATS_PRIMARY);
    this.createAreaPlatform('data', new Vector3(0, 0, -35), Colors.DATA_PRIMARY);
    this.createAreaPlatform('network', new Vector3(-35, 0, 0), Colors.NETWORK_PRIMARY);

    console.log('Central hub created');
  }

  /**
   * Create a pathway leading to an area
   */
  private createPathway(direction: string, position: Vector3, color: Color3): void {
    const pathway = MeshBuilder.CreateBox(
      `pathway_${direction}`,
      {
        width: 5,
        height: 0.5,
        depth: 10
      },
      this.scene
    );

    pathway.position = position;
    pathway.checkCollisions = true;

    const material = createFloorMaterial(`pathway_${direction}_mat`, color.scale(0.3), this.scene);
    pathway.material = material;

    // Add glowing edge markers
    const marker1 = MeshBuilder.CreateBox(
      `marker_${direction}_1`,
      { size: 0.5 },
      this.scene
    );
    marker1.position = position.clone().add(new Vector3(-2, 1, 0));

    const marker2 = MeshBuilder.CreateBox(
      `marker_${direction}_2`,
      { size: 0.5 },
      this.scene
    );
    marker2.position = position.clone().add(new Vector3(2, 1, 0));

    const markerMaterial = createNeonMaterial(`marker_${direction}_mat`, color, this.scene);
    marker1.material = markerMaterial;
    marker2.material = markerMaterial;
  }

  /**
   * Create an area platform where concepts will be placed
   */
  private createAreaPlatform(name: string, position: Vector3, color: Color3): void {
    const platform = MeshBuilder.CreateCylinder(
      `platform_${name}`,
      {
        diameter: 40,
        height: 0.5,
        tessellation: 32
      },
      this.scene
    );

    platform.position = position;
    platform.checkCollisions = true;

    const material = createFloorMaterial(`platform_${name}_mat`, color.scale(0.2), this.scene);
    platform.material = material;

    // Add perimeter boundary markers
    this.createPerimeterBoundary(name, position, 20, color);
  }

  /**
   * Create boundary markers around area perimeter
   */
  private createPerimeterBoundary(areaName: string, center: Vector3, radius: number, color: Color3): void {
    const segments = 16;
    const angleStep = (Math.PI * 2) / segments;

    for (let i = 0; i < segments; i++) {
      const angle = i * angleStep;
      const x = center.x + Math.cos(angle) * radius;
      const z = center.z + Math.sin(angle) * radius;

      const pillar = MeshBuilder.CreateBox(
        `boundary_${areaName}_${i}`,
        {
          width: 0.5,
          height: 3,
          depth: 0.5
        },
        this.scene
      );

      pillar.position = new Vector3(x, 1.5, z);

      const material = createNeonMaterial(`boundary_${areaName}_mat`, color, this.scene, 0.5);
      pillar.material = material;

      // Make boundaries solid
      pillar.checkCollisions = true;
    }
  }

  /**
   * Get the spawn position for the hub
   */
  getSpawnPosition(): Vector3 {
    return new Vector3(0, 2, 0);
  }

  /**
   * Cleanup
   */
  dispose(): void {
    // Dispose is handled automatically by Babylon when scene is disposed
  }
}
