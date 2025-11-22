/**
 * Manages the Heads-Up Display (HUD) elements
 * Currently includes crosshair (handled by CSS)
 * Can be extended with additional HUD elements
 */
export class HUD {
  private crosshairElement: HTMLElement;

  constructor() {
    // Get reference to crosshair element
    this.crosshairElement = document.getElementById('crosshair')!;
  }

  /**
   * Show the crosshair
   */
  showCrosshair(): void {
    this.crosshairElement.style.display = 'block';
  }

  /**
   * Hide the crosshair
   */
  hideCrosshair(): void {
    this.crosshairElement.style.display = 'none';
  }

  /**
   * Update HUD based on game state
   * Can be extended with more HUD elements
   */
  update(): void {
    // Currently minimal - crosshair always visible
    // Can add: area name, concept counter, etc.
  }
}
