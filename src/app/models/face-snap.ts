export class FaceSnap {

    // proprétés optionnelles il suffit d'utiliser un point d'interrogation :
    location?: string;
//  mais cela ca va etre plus lisible et court 
  constructor(public title: string , 
                public description: string , 
                public imageUrl : string,
                public createdAt : Date,
                public snaps: number, ){}

    addSnap():void{
        this.snaps++;
    }
    removeSnap(): void{
        this.snaps--;
    }
    setLocation(location: string):void{
        this.location = location;
    }
}

// export class FaceSnap {
//   title: string;
//   description: string;
//   createdDate: Date;
//   snaps: number;
//   imageUrl: string;
  
//   constructor(title: string, description: string, imageUrl: string, createdDate: Date, snaps: number) {
//     this.title = title;
//     this.description = description;
//     this.imageUrl = imageUrl;
//     this.createdDate = createdDate;
//     this.snaps = snaps;
//   }
// }