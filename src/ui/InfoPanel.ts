import { InfoPanelContent } from '../types';

/**
 * Manages the information panel that displays educational content
 * for each cybersecurity concept
 */
export class InfoPanel {
  private panelElement: HTMLElement;
  private titleElement: HTMLElement;
  private contentElement: HTMLElement;
  private closeButton: HTMLElement;
  private isVisible: boolean = false;
  private onCloseCallback?: () => void;

  constructor() {
    // Get references to DOM elements
    this.panelElement = document.getElementById('info-panel')!;
    this.titleElement = document.getElementById('panel-title')!;
    this.contentElement = document.getElementById('panel-content')!;
    this.closeButton = document.getElementById('close-panel')!;

    this.setupEventListeners();
  }

  /**
   * Set up event listeners for panel interactions
   */
  private setupEventListeners(): void {
    // Close button click
    this.closeButton.addEventListener('click', () => {
      this.hide();
    });

    // ESC key to close
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isVisible) {
        this.hide();
      }
    });

    // Click outside panel to close
    this.panelElement.addEventListener('click', (event) => {
      if (event.target === this.panelElement) {
        this.hide();
      }
    });

    // Listen for concept info events from concepts
    window.addEventListener('showConceptInfo', ((event: CustomEvent) => {
      this.show(event.detail);
    }) as EventListener);
  }

  /**
   * Show the panel with content
   */
  show(content: InfoPanelContent): void {
    // Set title
    this.titleElement.textContent = content.title;

    // Build content HTML
    let contentHtml = '';

    // What It Is section
    contentHtml += '<h2>What It Is</h2>';
    contentHtml += `<p>${content.whatItIs}</p>`;

    // How It Works section
    contentHtml += '<h2>How It Works</h2>';
    contentHtml += '<ul>';
    content.howItWorks.forEach(step => {
      contentHtml += `<li>${step}</li>`;
    });
    contentHtml += '</ul>';

    // Real-World Use section
    contentHtml += '<h2>Real-World Use</h2>';
    contentHtml += `<p>${content.realWorldUse}</p>`;

    // Key Terms section
    contentHtml += '<h2>Key Terms</h2>';
    content.keyTerms.forEach(term => {
      contentHtml += `<p><span class="key-term">${term.term}:</span> ${term.definition}</p>`;
    });

    this.contentElement.innerHTML = contentHtml;

    // Show panel
    this.panelElement.classList.add('visible');
    this.isVisible = true;

    // Scroll to top
    this.panelElement.scrollTop = 0;
  }

  /**
   * Hide the panel
   */
  hide(): void {
    this.panelElement.classList.remove('visible');
    this.isVisible = false;

    // Call callback if set
    if (this.onCloseCallback) {
      this.onCloseCallback();
    }
  }

  /**
   * Check if panel is currently visible
   */
  getIsVisible(): boolean {
    return this.isVisible;
  }

  /**
   * Set callback for when panel closes
   */
  onClose(callback: () => void): void {
    this.onCloseCallback = callback;
  }
}
