import {
  Scene,
  ParticleSystem,
  Vector3,
  Color4,
  Texture,
  Color3,
  Mesh,
  MeshBuilder,
  StandardMaterial
} from '@babylonjs/core';

/**
 * Utility functions for creating particle systems
 */

/**
 * Creates a basic particle system with common settings
 */
export function createParticleSystem(
  name: string,
  capacity: number,
  scene: Scene,
  emitter: Vector3 | Mesh
): ParticleSystem {
  const particleSystem = new ParticleSystem(name, capacity, scene);

  // Use a simple sphere as particle texture (procedural)
  particleSystem.particleTexture = new Texture('https://assets.babylonjs.com/textures/flare.png', scene);

  particleSystem.emitter = emitter;

  // Default blend mode for glowing particles
  particleSystem.blendMode = ParticleSystem.BLENDMODE_ONEONE;

  return particleSystem;
}

/**
 * Creates a data stream particle system (flowing particles)
 */
export function createDataStreamParticles(
  name: string,
  scene: Scene,
  startPosition: Vector3,
  endPosition: Vector3,
  color: Color3,
  rate: number = 20
): ParticleSystem {
  const particleSystem = createParticleSystem(name, 1000, scene, startPosition);

  // Particle appearance
  particleSystem.minSize = 0.1;
  particleSystem.maxSize = 0.3;

  particleSystem.color1 = new Color4(color.r, color.g, color.b, 1);
  particleSystem.color2 = new Color4(color.r, color.g, color.b, 0.8);
  particleSystem.colorDead = new Color4(color.r, color.g, color.b, 0);

  // Emission
  particleSystem.minEmitPower = 2;
  particleSystem.maxEmitPower = 4;
  particleSystem.emitRate = rate;

  // Direction toward end position
  const direction = endPosition.subtract(startPosition).normalize();
  particleSystem.direction1 = direction.scale(0.9);
  particleSystem.direction2 = direction.scale(1.1);

  // Lifetime
  particleSystem.minLifeTime = 2;
  particleSystem.maxLifeTime = 3;

  // Gravity
  particleSystem.gravity = Vector3.Zero();

  return particleSystem;
}

/**
 * Creates a pulsing particle burst effect
 */
export function createBurstParticles(
  name: string,
  scene: Scene,
  position: Vector3,
  color: Color3
): ParticleSystem {
  const particleSystem = createParticleSystem(name, 500, scene, position);

  // Particle appearance
  particleSystem.minSize = 0.2;
  particleSystem.maxSize = 0.5;

  particleSystem.color1 = new Color4(color.r, color.g, color.b, 1);
  particleSystem.color2 = new Color4(color.r, color.g, color.b, 0.6);
  particleSystem.colorDead = new Color4(color.r, color.g, color.b, 0);

  // Burst emission - radial
  particleSystem.minEmitPower = 3;
  particleSystem.maxEmitPower = 6;
  particleSystem.createSphereEmitter(1);

  // Manual control for burst
  particleSystem.manualEmitCount = 0;
  particleSystem.emitRate = 0;

  // Lifetime
  particleSystem.minLifeTime = 0.5;
  particleSystem.maxLifeTime = 1.0;

  // Gravity
  particleSystem.gravity = new Vector3(0, -2, 0);

  return particleSystem;
}

/**
 * Creates an ambient particle effect (floating particles in area)
 */
export function createAmbientParticles(
  name: string,
  scene: Scene,
  position: Vector3,
  color: Color3
): ParticleSystem {
  const particleSystem = createParticleSystem(name, 200, scene, position);

  // Small, subtle particles
  particleSystem.minSize = 0.05;
  particleSystem.maxSize = 0.15;

  particleSystem.color1 = new Color4(color.r, color.g, color.b, 0.3);
  particleSystem.color2 = new Color4(color.r, color.g, color.b, 0.2);
  particleSystem.colorDead = new Color4(color.r, color.g, color.b, 0);

  // Slow floating
  particleSystem.minEmitPower = 0.2;
  particleSystem.maxEmitPower = 0.5;
  particleSystem.emitRate = 10;

  // Random directions
  particleSystem.createBoxEmitter(
    Vector3.One().negate(),
    Vector3.One(),
    Vector3.Zero(),
    Vector3.Zero()
  );

  // Long lifetime for ambient effect
  particleSystem.minLifeTime = 5;
  particleSystem.maxLifeTime = 10;

  return particleSystem;
}

/**
 * Helper to trigger a particle burst
 */
export function triggerBurst(particleSystem: ParticleSystem, count: number = 30): void {
  particleSystem.manualEmitCount += count;
}

/**
 * Creates simple sphere mesh particles for direct control
 * (Alternative to particle systems for more complex behavior)
 */
export function createMeshParticle(
  name: string,
  scene: Scene,
  color: Color3,
  size: number = 0.2
): Mesh {
  const sphere = MeshBuilder.CreateSphere(name, { diameter: size }, scene);

  // Use neon material
  const material = new StandardMaterial(name + '_mat', scene);
  material.emissiveColor = color;
  material.diffuseColor = color.scale(0.3);
  material.specularColor = Color3.Black();

  sphere.material = material;

  return sphere;
}
