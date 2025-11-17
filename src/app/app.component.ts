import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FaceSnapComponent } from './face-snap/face-snap.component';
import { FaceSnap } from './models/face-snap';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , FaceSnapComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  faceSnap! : FaceSnap[];
 mySnap!: FaceSnap; 
 ngOnInit(): void {
   this.faceSnap = [
     new FaceSnap(
      'Archiblad ' , 'Mon meilleur ami depuis toujours !','/assets/newborn.jpg',
       new Date(), 
        10 ),
    new FaceSnap(
    'Three Rock Moutain',
    'un endroit magnifique pour les randonnées.',
    '/assets/randonnées.webp',
     new Date(), 
    6
  ),
  new FaceSnap(
    'un bon repas',
    'Mmmh que c\'est bon !',
    '/assets/sushi.jpg',
    new Date(),
    156

  )
];

    
  this.faceSnap[1].setLocation("à la montagne")
 }
}
