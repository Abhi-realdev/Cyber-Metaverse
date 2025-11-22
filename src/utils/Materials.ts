import {
  Scene,
  StandardMaterial,
  Color3,
  GlowLayer
} from '@babylonjs/core';

/**
 * Utility functions for creating neon-styled materials
 */

/**
 * Creates a glowing neon material with emissive properties
 */
export function createNeonMaterial(
  name: string,
  color: Color3,
  scene: Scene,
  emissiveIntensity: number = 1.0
): StandardMaterial {
  const material = new StandardMaterial(name, scene);

  // Set emissive color for glow effect
  material.emissiveColor = color.scale(emissiveIntensity);

  // Slight diffuse color
  material.diffuseColor = color.scale(0.3);

  // No specular for flat neon look
  material.specularColor = Color3.Black();

  return material;
}

/**
 * Creates a material for floor/ground surfaces with grid texture
 */
export function createFloorMaterial(
  name: string,
  baseColor: Color3,
  scene: Scene
): StandardMaterial {
  const material = new StandardMaterial(name, scene);

  // Dark base with slight emissive glow
  material.diffuseColor = baseColor;
  material.emissiveColor = baseColor.scale(0.2);
  material.specularColor = Color3.Black();

  return material;
}

/**
 * Creates a semi-transparent glowing material for particle effects
 */
export function createParticleMaterial(
  name: string,
  color: Color3,
  scene: Scene
): StandardMaterial {
  const material = new StandardMaterial(name, scene);

  material.emissiveColor = color;
  material.diffuseColor = color.scale(0.5);
  material.specularColor = Color3.Black();
  material.alpha = 0.8;

  return material;
}

/**
 * Creates a transparent material for tunnel/barrier effects
 */
export function createTransparentNeonMaterial(
  name: string,
  color: Color3,
  scene: Scene,
  alpha: number = 0.3
): StandardMaterial {
  const material = new StandardMaterial(name, scene);

  material.emissiveColor = color;
  material.diffuseColor = color.scale(0.2);
  material.specularColor = Color3.Black();
  material.alpha = alpha;

  return material;
}

/**
 * Creates or gets the glow layer for the scene
 * Glow layer creates the bloom/glow effect for emissive materials
 */
export function ensureGlowLayer(scene: Scene): GlowLayer {
  // Check if glow layer already exists
  let glowLayer = scene.getGlowLayerByName('glowLayer');

  if (!glowLayer) {
    glowLayer = new GlowLayer('glowLayer', scene);
    glowLayer.intensity = 0.8;
  }

  return glowLayer;
}

/**
 * Creates a dark background material for walls/barriers
 */
export function createDarkMaterial(
  name: string,
  scene: Scene
): StandardMaterial {
  const material = new StandardMaterial(name, scene);

  material.diffuseColor = new Color3(0.05, 0.05, 0.08);
  material.emissiveColor = Color3.Black();
  material.specularColor = Color3.Black();

  return material;
}
