import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";

interface Particle {
  id: number;
  left: number; // percent
  delay: number; // s
  size?: number;
  color?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  title = 'happybirthday';
  @ViewChild("audioEl") audioEl!: ElementRef<HTMLAudioElement>;

  THEME_PINK = "#ffb3c6";
  THEME_WHITE = "#ffffff";

  BACKGROUND_IMAGE = "assets/bg2.jpg"; // place your image in assets and reference here
  BACKGROUND_MUSIC = "assets/music.mp3"; // place music.mp3 in assets

  pdfFiles = [
    { name: "Birthday Gift PDF 1", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
    { name: "Birthday Gift PDF 2", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
    { name: "Birthday Gift PDF 3", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
    { name: "Birthday Gift PDF 4", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
    { name: "Birthday Gift PDF 5", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
  ];

  confetti: Particle[] = [];
  balloons: Particle[] = [];
  sparkles: Particle[] = [];

  isMuted = false;
  audioStarted = false;
  expandedCard: string | null = null;

  // keep any intervals/timeouts in arrays so we can clean up
  private timeouts: number[] = [];

  constructor(private host: ElementRef) {}

  ngOnInit(): void {
    // create confetti
    this.confetti = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1,
    }));

    // create balloons
    this.balloons = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 30 + 40,
      delay: Math.random() * 3,
      color: ["#ffc2d1", "#ffe5ec", "#ffb3c6", "#ffd6ff"][Math.floor(Math.random() * 4)],
    }));

    // create sparkles
    this.sparkles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 5 + 3,
      delay: Math.random() * 2,
    }));
  }

  ngAfterViewInit(): void {
    // ensure audio element exists
    const el = this.audioEl?.nativeElement;
    if (el) {
      // Keep audio muted initially (required for autoplay logic)
      el.muted = true;
      el.loop = true;
      // don't call play() yet - wait for user interaction
    }
  }

  // Listen for first user interaction to start music (Method 2)
  @HostListener("window:click")
@HostListener("window:touchstart")
startAudioOnInteraction() {
  const el = this.audioEl?.nativeElement;
  if (!el || this.audioStarted === true) return;

  setTimeout(() => {
    el.muted = false;
    el.play().catch(() => console.warn("Playback blocked"));
    this.audioStarted = true;
  }, 50);
}

  toggleMute(): void {
    const el = this.audioEl?.nativeElement;
    if (!el) return;
    if (this.isMuted) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
    this.isMuted = !this.isMuted;
  }

  toggleCard(cardName: string) {
    this.expandedCard = this.expandedCard === cardName ? null : cardName;
  }

  downloadPDF(url: string, filename: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.target = "_blank";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  ngOnDestroy(): void {
    // clear timeouts
    this.timeouts.forEach((t) => clearTimeout(t));
  }
}
