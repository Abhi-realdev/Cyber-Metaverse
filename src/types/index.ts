import { Mesh, Vector3 } from '@babylonjs/core';

/**
 * TypeScript interfaces and types for the Cyber Metaverse
 */

/**
 * Area identifier for the four thematic areas
 */
export type AreaType = 'defense' | 'threats' | 'data' | 'network';

/**
 * Interface for concept classes
 */
export interface IConcept {
  /** The concept identifier */
  id: string;

  /** The display name */
  name: string;

  /** Reference to the main mesh */
  mesh: Mesh | null;

  /** Create the 3D visualization */
  create(): void;

  /** Start the animation loop */
  animate(): void;

  /** Handle click interaction */
  onClick(): void;

  /** Cleanup resources */
  dispose(): void;
}

/**
 * Interface for area scene creators
 */
export interface IArea {
  /** The area type identifier */
  areaType: AreaType;

  /** Create the area geometry and concepts */
  create(): void;

  /** Get the spawn position for this area */
  getSpawnPosition(): Vector3;

  /** Get all concept meshes for raycasting */
  getConceptMeshes(): Mesh[];

  /** Cleanup resources */
  dispose(): void;
}

/**
 * Player state information
 */
export interface PlayerState {
  position: Vector3;
  currentArea: AreaType | 'hub';
  conceptsVisited: string[];
  movementEnabled: boolean;
}

/**
 * Configuration for concept visualization
 */
export interface ConceptConfig {
  position: Vector3;
  scale?: number;
  rotation?: Vector3;
}

/**
 * Info panel content structure
 */
export interface InfoPanelContent {
  title: string;
  whatItIs: string;
  howItWorks: string[];
  realWorldUse: string;
  keyTerms: { term: string; definition: string }[];
}
