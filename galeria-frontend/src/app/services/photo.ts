import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Photo } from '../models/photo';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  private apiUrl = 'http://localhost:3000';

  photos = signal<Photo[]>([]);

  constructor(private http: HttpClient) {}

  getPhotos() {

    this.http.get<Photo[]>(`${this.apiUrl}/fotos`)
      .subscribe({
        next: (response) => {
          this.photos.set(response);
        },
        error: (err) => {
          console.log(err);
        }
      });

  }

  uploadPhoto(file: File) {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<Photo>(
      `${this.apiUrl}/upload`,
      formData
    );
  }

}