import { Vector3, UniversalCamera } from '@babylonjs/core';
import { BaseConcept } from '../concepts/BaseConcept';

/**
 * Manages the proximity label that shows concept names
 * when the player is near a concept
 */
export class ProximityLabel {
  private labelElement: HTMLElement;
  private proximityDistance: number = 10; // Distance threshold for showing label
  private currentConcept: BaseConcept | null = null;

  constructor() {
    this.labelElement = document.getElementById('proximity-label')!;
  }

  /**
   * Update the proximity label based on player position
   */
  update(camera: UniversalCamera, concepts: BaseConcept[]): void {
    const cameraPosition = camera.position;
    let closestConcept: BaseConcept | null = null;
    let closestDistance = this.proximityDistance;

    // Find the closest concept within proximity distance
    for (const concept of concepts) {
      const conceptPosition = concept.getPosition();
      const distance = Vector3.Distance(cameraPosition, conceptPosition);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestConcept = concept;
      }
    }

    // Update label based on closest concept
    if (closestConcept && closestConcept !== this.currentConcept) {
      this.show(closestConcept.name);
      this.currentConcept = closestConcept;
    } else if (!closestConcept && this.currentConcept) {
      this.hide();
      this.currentConcept = null;
    }
  }

  /**
   * Show the label with concept name
   */
  private show(conceptName: string): void {
    this.labelElement.textContent = conceptName;
    this.labelElement.classList.add('visible');
  }

  /**
   * Hide the label
   */
  private hide(): void {
    this.labelElement.classList.remove('visible');
  }

  /**
   * Set the proximity distance threshold
   */
  setProximityDistance(distance: number): void {
    this.proximityDistance = distance;
  }
}
