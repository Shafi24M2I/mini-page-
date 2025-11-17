import { Component, Input, OnInit } from '@angular/core';
import { FaceSnap } from '../models/face-snap';
import { CurrencyPipe, DatePipe, DecimalPipe, NgClass, NgStyle, PercentPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-face-snap',
  standalone:true,
  imports: [NgStyle , NgClass , UpperCasePipe , DatePipe ,DecimalPipe, PercentPipe , CurrencyPipe ],
  templateUrl: './face-snap.component.html',
  styleUrl: './face-snap.component.scss'
})
export class FaceSnapComponent implements OnInit{
  @Input() faceSnap!: FaceSnap;
  snapButtonText!: string;
  userHasSnapped!: boolean;

 ngOnInit(): void {
   this.snapButtonText = "Oh snap!";
   this.userHasSnapped = false;
  //  myLargeNumber: number = 46679.76;
  // myPerecentage: number = 0,3367;
  // myPrice : number = 336,74

}
// methode de onsnap et j'ai mes la condition 
onSnap():void{
  if (this.userHasSnapped){
    this.unSnap()
  }else {
    this.snap();
  }
}
 // if il a click pour deminuer la total ca va  affiche on snap 
unSnap(){
  this.faceSnap.removeSnap();
    this.snapButtonText = 'on snap!';
    this.userHasSnapped = false;
}
// else il a click pour augmanter la total ca va affice opps unsnap 
snap(){
  this.faceSnap.addSnap();
    this.snapButtonText = 'oops unSnap';
    this.userHasSnapped= true;

}
}
