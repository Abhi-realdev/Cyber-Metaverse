/**
 * Welcome Screen Manager
 * Handles the attractive welcome/intro screen with visual diagrams and explanations
 */

export class WelcomeScreen {
  private welcomeScreen: HTMLElement;
  private currentSlide: number = 0;
  private slides: HTMLElement[] = [];
  private onStartCallback?: () => void;

  constructor() {
    this.welcomeScreen = document.getElementById('welcome-screen')!;
    this.setupSlides();
    this.setupEventListeners();
    this.startAnimations();
  }

  /**
   * Set up the slide content
   */
  private setupSlides(): void {
    // Create slides
    this.createSlide1();
    this.createSlide2();
    this.createSlide3();
    
    // Show first slide
    if (this.slides.length > 0) {
      this.slides[0].classList.add('active');
    }
  }

  /**
   * Create slide 1: Hero/Welcome
   */
  private createSlide1(): void {
    const slide = document.createElement('div');
    slide.className = 'welcome-slide';
    slide.innerHTML = `
      <div class="hero-content">
        <div class="cyber-logo">
          <div class="logo-circle"></div>
          <div class="logo-inner"></div>
          <div class="logo-particles"></div>
        </div>
        <h1 class="hero-title">
          <span class="title-line">CYBER</span>
          <span class="title-line">METAVERSE</span>
        </h1>
        <p class="hero-subtitle">Explore Cybersecurity in 3D</p>
        <p class="hero-description">
          Step into an immersive 3D world where cybersecurity concepts come to life.
          Learn through interactive visualizations and hands-on exploration.
        </p>
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-number">12</div>
            <div class="stat-label">Concepts</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">4</div>
            <div class="stat-label">Areas</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">3D</div>
            <div class="stat-label">Interactive</div>
          </div>
        </div>
      </div>
      <div class="slide-indicator">1 / 3</div>
    `;
    this.welcomeScreen.appendChild(slide);
    this.slides.push(slide);
  }

  /**
   * Create slide 2: Areas Overview
   */
  private createSlide2(): void {
    const slide = document.createElement('div');
    slide.className = 'welcome-slide';
    slide.innerHTML = `
      <div class="areas-content">
        <h2 class="slide-title">Explore Four Thematic Areas</h2>
        <div class="areas-grid">
          <div class="area-card" data-area="defense">
            <div class="area-icon defense-icon">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <path d="M25 5 L45 15 L45 25 L25 35 L5 25 L5 15 Z" fill="#00ffff" opacity="0.9"/>
                <path d="M25 10 L40 18 L40 25 L25 32 L10 25 L10 18 Z" fill="none" stroke="#00ffff" stroke-width="2"/>
              </svg>
            </div>
            <h3>DEFENSE</h3>
            <p>Firewalls, IDS, Authentication</p>
            <div class="area-concepts">3 Concepts</div>
          </div>
          <div class="area-card" data-area="threats">
            <div class="area-icon threats-icon">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="15" fill="#ff0044" opacity="0.9"/>
                <circle cx="25" cy="25" r="8" fill="#ff0044"/>
                <line x1="10" y1="25" x2="40" y2="25" stroke="#ff0044" stroke-width="3"/>
                <line x1="25" y1="10" x2="25" y2="40" stroke="#ff0044" stroke-width="3"/>
              </svg>
            </div>
            <h3>THREATS</h3>
            <p>Malware, Phishing, DDoS</p>
            <div class="area-concepts">3 Concepts</div>
          </div>
          <div class="area-card" data-area="data">
            <div class="area-icon data-icon">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <rect x="15" y="20" width="20" height="25" fill="none" stroke="#00ff88" stroke-width="3"/>
                <rect x="18" y="10" width="14" height="12" fill="#00ff88" opacity="0.9"/>
                <circle cx="25" cy="30" r="3" fill="#00ff88"/>
                <line x1="20" y1="38" x2="30" y2="38" stroke="#00ff88" stroke-width="2"/>
              </svg>
            </div>
            <h3>DATA</h3>
            <p>Encryption, Hashing, Backup</p>
            <div class="area-concepts">3 Concepts</div>
          </div>
          <div class="area-card" data-area="network">
            <div class="area-icon network-icon">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <circle cx="15" cy="15" r="5" fill="#ff00ff" opacity="0.9"/>
                <circle cx="35" cy="15" r="5" fill="#ff00ff" opacity="0.9"/>
                <circle cx="25" cy="35" r="5" fill="#ff00ff" opacity="0.9"/>
                <line x1="15" y1="15" x2="35" y2="15" stroke="#ff00ff" stroke-width="2"/>
                <line x1="15" y1="15" x2="25" y2="35" stroke="#ff00ff" stroke-width="2"/>
                <line x1="35" y1="15" x2="25" y2="35" stroke="#ff00ff" stroke-width="2"/>
              </svg>
            </div>
            <h3>NETWORK</h3>
            <p>VPN, SSL, Proxy</p>
            <div class="area-concepts">3 Concepts</div>
          </div>
        </div>
        <p class="areas-description">
          Each area contains interactive 3D visualizations that demonstrate
          how cybersecurity concepts work in the real world.
        </p>
      </div>
      <div class="slide-indicator">2 / 3</div>
    `;
    this.welcomeScreen.appendChild(slide);
    this.slides.push(slide);
  }

  /**
   * Create slide 3: How to Play
   */
  private createSlide3(): void {
    const slide = document.createElement('div');
    slide.className = 'welcome-slide';
    slide.innerHTML = `
      <div class="instructions-content">
        <h2 class="slide-title">How to Explore</h2>
        <div class="instructions-grid">
          <div class="instruction-item">
            <div class="instruction-icon">🖱️</div>
            <h3>Move Around</h3>
            <p>Use <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> keys to walk through the metaverse</p>
          </div>
          <div class="instruction-item">
            <div class="instruction-icon">👁️</div>
            <h3>Look Around</h3>
            <p>Move your mouse to look around and explore the 3D world</p>
          </div>
          <div class="instruction-item">
            <div class="instruction-icon">🖱️</div>
            <h3>Click Concepts</h3>
            <p>Click on any concept visualization to learn more about it</p>
          </div>
          <div class="instruction-item">
            <div class="instruction-icon">📚</div>
            <h3>Learn & Explore</h3>
            <p>Read educational content and see concepts in action</p>
          </div>
        </div>
        <div class="start-section">
          <button id="start-button" class="start-button">
            <span>ENTER METAVERSE</span>
            <div class="button-glow"></div>
          </button>
          <p class="start-hint">Press ENTER or click to begin your journey</p>
        </div>
      </div>
      <div class="slide-indicator">3 / 3</div>
      <div class="slide-nav-hint">← Use arrow keys to navigate →</div>
    `;
    this.welcomeScreen.appendChild(slide);
    this.slides.push(slide);
  }

  /**
   * Set up event listeners
   */
  private setupEventListeners(): void {
    // Next slide on arrow key or click
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || (e.key === 'Enter' && this.currentSlide < this.slides.length - 1)) {
        if (this.currentSlide < this.slides.length - 1) {
          this.nextSlide();
        }
      } else if (e.key === 'ArrowLeft') {
        this.prevSlide();
      } else if (e.key === 'Enter' && this.currentSlide === this.slides.length - 1) {
        this.start();
      } else if (e.key === 'Escape') {
        this.start(); // Allow skipping with ESC
      }
    });

    // Start button (will be created in slide 3)
    setTimeout(() => {
      const startButton = document.getElementById('start-button');
      if (startButton) {
        startButton.addEventListener('click', () => this.start());
      }
    }, 100);

    // Update navigation arrows when slide changes
    this.updateNavigation();
  }

  /**
   * Update navigation arrows visibility
   */
  private updateNavigation(): void {
    // Navigation arrows are handled by CSS based on slide state
    // Could add arrow buttons here if needed
  }

  /**
   * Go to next slide
   */
  private nextSlide(): void {
    if (this.currentSlide < this.slides.length - 1) {
      this.slides[this.currentSlide].classList.remove('active');
      this.currentSlide++;
      this.slides[this.currentSlide].classList.add('active');
      this.updateNavigation();
    }
  }

  /**
   * Go to previous slide
   */
  private prevSlide(): void {
    if (this.currentSlide > 0) {
      this.slides[this.currentSlide].classList.remove('active');
      this.currentSlide--;
      this.slides[this.currentSlide].classList.add('active');
      this.updateNavigation();
    }
  }

  /**
   * Start the metaverse (hide welcome screen)
   */
  private start(): void {
    this.welcomeScreen.classList.add('fade-out');
    setTimeout(() => {
      this.welcomeScreen.classList.add('hidden');
      if (this.onStartCallback) {
        this.onStartCallback();
      }
    }, 500);
  }

  /**
   * Set callback for when user starts
   */
  onStart(callback: () => void): void {
    this.onStartCallback = callback;
  }

  /**
   * Start background animations
   */
  private startAnimations(): void {
    // Particle animation is handled by CSS
    // Logo rotation is handled by CSS
  }

  /**
   * Show the welcome screen
   */
  show(): void {
    this.welcomeScreen.classList.remove('hidden', 'fade-out');
  }

  /**
   * Hide the welcome screen
   */
  hide(): void {
    this.welcomeScreen.classList.add('hidden');
  }
}


