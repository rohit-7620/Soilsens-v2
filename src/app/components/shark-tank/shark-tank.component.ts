import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-shark-tank',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shark-tank.component.html',
  styleUrls: ['./shark-tank.component.css']
})
export class SharkTankComponent {
  readonly youtubeEmbedUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    this.youtubeEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/wD9nAmTfN44?si=3gsDKMOZ3xvwip8y&rel=0&modestbranding=1'
    );
  }
}
