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
  left: number;
  delay: number;
  size?: number;
  color?: string;
}

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("audioEl") audioEl!: ElementRef<HTMLAudioElement>;

  BACKGROUND_IMAGE = "assets/bg2.jpg";
  BACKGROUND_MUSIC = "assets/music.mp3";

  pdfFiles = [
    { name: "Birthday Gift 1", url: "assets/gift1.png" },
    { name: "Birthday Gift 2", url: "assets/gift1.pdf" },
    { name: "Birthday Gift 3", url: "assets/gift2.pdf" },
    { name: "Birthday Gift 4", url: "assets/gift3.png" },
    { name: "Birthday Gift 5", url: "assets/image.png" },
  ];

  confetti: Particle[] = [];
  balloons: Particle[] = [];
  sparkles: Particle[] = [];

  isMuted = false;
  audioStarted = false;
  expandedCard: string | null = null;

  private timeouts: number[] = [];

  ngOnInit(): void {
    this.confetti = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1,
    }));

    this.balloons = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 30 + 40,
      delay: Math.random() * 3,
      color: ["#ffc2d1", "#ffe5ec", "#ffb3c6", "#ffd6ff"][
        Math.floor(Math.random() * 4)
      ],
    }));

    this.sparkles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 5 + 3,
      delay: Math.random() * 2,
    }));
  }

  ngAfterViewInit(): void {
    const el = this.audioEl?.nativeElement;
    if (el) {
      el.muted = true;
      el.loop = true;
    }
  }

  @HostListener("window:click")
  @HostListener("window:touchstart")
  startAudioOnInteraction() {
    const el = this.audioEl?.nativeElement;
    if (!el || this.audioStarted) return;

    setTimeout(() => {
      el.muted = false;
      el.play().catch(() => console.warn("Playback blocked"));
      this.audioStarted = true;
    }, 50);
  }

  toggleMute() {
    const el = this.audioEl.nativeElement;
    if (this.isMuted) el.play().catch(() => {});
    else el.pause();
    this.isMuted = !this.isMuted;
  }

  toggleCard(cardName: string) {
    this.expandedCard = this.expandedCard === cardName ? null : cardName;
  }

  openGift(url: string) {
    window.open(url, "_blank");
  }

  ngOnDestroy(): void {
    this.timeouts.forEach((t) => clearTimeout(t));
  }
}
