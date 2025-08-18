class Ball{
    constructor(x,y){
        var options={
            'restitution':0.6,
            'friction':0.3,
            'density':0.5
        }
        this.baseRadius = 35;
        this.creationScale = (typeof uiScale !== 'undefined') ? uiScale : 1;
        this.actualRadius = this.baseRadius * this.creationScale;
        this.body=Bodies.circle(x,y,this.actualRadius,options);
        this.height=this.actualRadius*2;
        this.width=this.actualRadius*2;
        World.add(world,this.body);
        this.image=loadImage('basketball.png');
    }
    display(){
        push();
        var angle=this.body.angle;
        translate(this.body.position.x,this.body.position.y);
        rotate(angle);
        imageMode(CENTER);
        var currentScale = (typeof uiScale !== 'undefined') ? uiScale : this.creationScale;
        var drawRadius = this.baseRadius * currentScale;
        image(this.image,0,0,drawRadius*2,drawRadius*2);
        pop();
    }
}