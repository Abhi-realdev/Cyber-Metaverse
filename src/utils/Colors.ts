import { Color3 } from '@babylonjs/core';

/**
 * Color constants for the cyber metaverse neon theme
 * Organized by thematic areas
 */

export const Colors = {
  // Defense Area - Cyan/Blue theme
  DEFENSE_PRIMARY: Color3.FromHexString('#00ffff'), // Cyan
  DEFENSE_SECONDARY: Color3.FromHexString('#0088ff'), // Blue

  // Threats Area - Red/Orange theme
  THREATS_PRIMARY: Color3.FromHexString('#ff0044'), // Red
  THREATS_SECONDARY: Color3.FromHexString('#ff6600'), // Orange

  // Data Protection Area - Green/Yellow theme
  DATA_PRIMARY: Color3.FromHexString('#00ff88'), // Green
  DATA_SECONDARY: Color3.FromHexString('#ffff00'), // Yellow

  // Network Security Area - Purple/Magenta theme
  NETWORK_PRIMARY: Color3.FromHexString('#ff00ff'), // Magenta
  NETWORK_SECONDARY: Color3.FromHexString('#8800ff'), // Purple

  // Common colors
  WHITE: Color3.White(),
  BLACK: Color3.Black(),
  GRAY: Color3.Gray(),
  DARK_GRAY: new Color3(0.2, 0.2, 0.2),

  // Particle colors
  PARTICLE_SAFE: Color3.FromHexString('#00ff00'), // Green - safe data
  PARTICLE_DANGER: Color3.FromHexString('#ff0000'), // Red - malicious data
  PARTICLE_NEUTRAL: Color3.FromHexString('#00ffff'), // Cyan - neutral
  PARTICLE_ENCRYPTED: Color3.FromHexString('#ffdd00'), // Gold - encrypted

  // Hub colors
  HUB_PRIMARY: Color3.FromHexString('#00ffff'), // Cyan
  HUB_FLOOR: new Color3(0.1, 0.1, 0.2), // Dark blue-gray
};

/**
 * Hex string versions for UI/CSS
 */
export const HexColors = {
  DEFENSE_PRIMARY: '#00ffff',
  THREATS_PRIMARY: '#ff0044',
  DATA_PRIMARY: '#00ff88',
  NETWORK_PRIMARY: '#ff00ff',
  HUB_PRIMARY: '#00ffff',
};
