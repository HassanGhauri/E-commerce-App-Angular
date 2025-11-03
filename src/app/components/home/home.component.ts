import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, OnDestroy {
  ads_data = [
    {
      img_url:
        'https://images.unsplash.com/photo-1577020914435-7ae6b1091ebd?auto=format&fit=crop&q=80&w=735',
    },
    {
      img_url:
        'https://images.unsplash.com/photo-1647412983566-1957e341807c?auto=format&fit=crop&q=80&w=1471',
    },
  ];

  activeIndex = 0;
  private intervalId: number | null = null;
  private readonly AUTOPLAY_INTERVAL_MS = 4000; // 4 seconds
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.startCarousel();
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.stopCarousel();
    }
  }

  startCarousel(): void {
    // Only run in browser
    if (!this.isBrowser) return;

    // Ensure there's more than one image to autoplay
    if (!this.ads_data || this.ads_data.length <= 1) {
      this.stopCarousel();
      return;
    }

    // Prevent duplicate intervals
    this.stopCarousel();

    this.intervalId = window.setInterval(() => {
      this.nextImage();
    }, this.AUTOPLAY_INTERVAL_MS);
  }

  stopCarousel(): void {
    if (!this.isBrowser) return;

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  nextImage(): void {
    if (!this.ads_data || this.ads_data.length === 0) return;
    this.activeIndex = (this.activeIndex + 1) % this.ads_data.length;
  }

  prevImage(): void {
    if (!this.ads_data || this.ads_data.length === 0) return;
    this.activeIndex =
      (this.activeIndex - 1 + this.ads_data.length) % this.ads_data.length;
  }

  goToImage(index: number): void {
    if (!this.ads_data || this.ads_data.length === 0) return;
    this.activeIndex = index;

    // Reset autoplay timer so user has full interval to view selected image
    if (this.isBrowser) {
      this.startCarousel();
    }
  }

  pauseOnHover(): void {
    if (this.isBrowser) {
      this.stopCarousel();
    }
  }

  resumeOnHover(): void {
    if (this.isBrowser) {
      this.startCarousel();
    }
  }
}
