import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../../services/photo';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery implements OnInit {

  photoService = inject(PhotoService);

  loading = true;

  ngOnInit(): void {

    this.photoService.getPhotos();

    setTimeout(() => {
      this.loading = false;
    }, 1000);

  }

  onFileSelected(event: any) {

    const file = event.target.files[0];

    if (!file) return;

    this.photoService.uploadPhoto(file)
      .subscribe({
        next: (photo) => {

          this.photoService.photos.update((photos) => [
            photo,
            ...photos
          ]);

        },
        error: (err) => {
          console.log(err);
        }
      });

  }

}