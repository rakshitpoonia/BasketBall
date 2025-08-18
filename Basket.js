class Basket{
    constructor(x,y,width,height){
        var options={
            isStatic:true
        }
    this.body=Bodies.rectangle(x,y,width,height,options);
    this.width=width;
    this.height=height;
    World.add(world,this.body);
    this.image=loadImage("hoop.png");
    }
    display(){
        imageMode(CENTER);
        var scaleFactor = (typeof uiScale !== 'undefined') ? uiScale : 1;
        image(this.image, width - 900*scaleFactor, height - 590*scaleFactor, 280*scaleFactor, 300*scaleFactor);
        //image for stand
        imageMode(CENTER);
        image(stand, width - 1139*scaleFactor, height - 550*scaleFactor, 600*scaleFactor, 700*scaleFactor);
        }
}