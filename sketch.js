//constant variable
const Bodies=Matter.Bodies;
const World=Matter.World;
const Engine=Matter.Engine;
const Constraint=Matter.Constraint;

var lastBounceAt = 0;         
var BOUNCE_COOLDOWN = 80; 

//in game variables
var engine,world,ball,ground,launcher,stand,ballimg,background,basket,ball1,ball2,ball3,
ball4,ball5,ball6,ball7,ball8,ball9;
var balls=[],index=0;
var basket1,basket2,basket3,celebration,basket4,basket5;
var score=0;
var gameState="attached";
var Ball1X = 150;
var maxChances = 10;

// responsive base and scale
const BASE_W = 1366;
const BASE_H = 768;
var uiScale = 1;
var spritesInitialized = false;

//loading images and sound
function preload(){
sound1=loadSound("bounce.mp3");
celebration=loadSound("nice shot.mp3");
ballimg=loadImage("basketball.png");
backgroundimg=loadImage("background.png");
stand=loadImage("stand1.png");
}

//declaring class variables, creating engine and canvas
function setup() {
  pixelDensity(1);
  createCanvas(windowWidth,windowHeight);
  uiScale = Math.min(width/BASE_W, height/BASE_H);
  engine=Engine.create();
  world=engine.world;
   ball=new Ball(width - 200*uiScale, height - 400*uiScale);
   ground=new Ground(0, height - 250*uiScale);
   launcher=new Launcher(ball.body,{x: width - 200*uiScale, y: height - 400*uiScale});
   basket=new Basket(width - 1050*uiScale, height - 600*uiScale, 20*uiScale, 280*uiScale);
   basket1=new Basket(width - 865*uiScale, height - 550*uiScale, 20*uiScale, 30*uiScale);
   basket2=new Basket(width - 880*uiScale, height - 500*uiScale, 10*uiScale, 35*uiScale);
   basket3=new Basket(width - 997*uiScale, height - 520*uiScale, 10*uiScale, 30*uiScale);
   basket4=new Basket(width - 873*uiScale, height - 515*uiScale, 10*uiScale, 25*uiScale);
   basket5=new Basket(width - 1074*uiScale, height - 350*uiScale, 20*uiScale, 100*uiScale);

   // add labels (these properties exist in your code paths)
  ball.body.label = "ball";
  ground.ground.label = "ground";
  [basket, basket1, basket2, basket3, basket4, basket5].forEach(b => b.body.label = "basket");

  // make successive hits sound crisp (don’t overlap)
if (sound1 && sound1.playMode) sound1.playMode('restart');

// play bounce when the ball hits ground or any basket
Matter.Events.on(engine, "collisionStart", function(evt) {
  for (let i = 0; i < evt.pairs.length; i++) {
    const a = evt.pairs[i].bodyA.label;
    const b = evt.pairs[i].bodyB.label;

    const involvesBall   = (a === "ball"   || b === "ball");
    const hitsSurface    = (a === "ground" || b === "ground" || a === "basket" || b === "basket");

    if (involvesBall && hitsSurface) {
      // optional: ignore very soft contacts
      if (ball.body.speed < 2) continue;

      const now = millis();
      if (now - lastBounceAt > BOUNCE_COOLDOWN) {
        sound1.play();
        lastBounceAt = now;
      }
    }
  }
});

  sprites();
}

//function for ball sprites
function sprites(){
  for (var i=0; i < maxChances-1; i++){
    balls[i] = createSprite(width - (Ball1X*uiScale + (i*80*uiScale)), height - 196*uiScale, 50*uiScale, 50*uiScale);
    balls[i].addImage("ball"+i,ballimg);
    if (balls[i].scale !== undefined) {
      balls[i].scale = uiScale;
    }
  }
  spritesInitialized = true;
}

function layoutSprites(){
  if (!spritesInitialized) return;
  for (var i=0; i < maxChances-1; i++){
    if (balls[i] && balls[i].position){
      balls[i].position.x = width - (Ball1X*uiScale + (i*80*uiScale));
      balls[i].position.y = height - 196*uiScale;
      if (balls[i].scale !== undefined) {
        balls[i].scale = uiScale;
      }
    }
  }
}

var hasPlayedCelebration = false;

// conditions, sprites and display setup
function draw() {
  image(backgroundimg, 0, 0, width, height);
  stroke("white");
  strokeWeight(3);
  textSize(30*uiScale);
  textStyle(BOLD);

  //gameState formation and score system
  if ((ball.body.position.x>width - 954*uiScale && ball.body.position.x<width - 886*uiScale) 
  && (ball.body.position.y>height - 510*uiScale && ball.body.position.y<height - 444*uiScale) ){
    score=score+5;
    gameState="win";
    
  }

 //score display
  text("Score : "+score, width - 400*uiScale, height - 700*uiScale);

  //gameState formation1
  if(ball.body.position.y>=height - 315*uiScale){
    gameState="onground";
  }

  //gameState formation2
  if(ball.body.position.x>width || ball.body.position.y<height - 950*uiScale || ball.body.position.x<width - 1300*uiScale){
    gameState="outofscreen";
  }

  //reset condition
  if (gameState=="onground" || gameState=="outofscreen"){
    textSize(40*uiScale);
    textAlign(CENTER);
    text("Press space key for more chances", width - 700*uiScale, height - 400*uiScale);
  }

  // game over condition
  if (index>(maxChances-2)){
    textSize(40*uiScale);
    text("Game Over", width - 700*uiScale, height - 400*uiScale);
    text("Your total score is: "+score, width - 700*uiScale, height - 360*uiScale);
  }
  

  // Play celebration sound once when player wins
  if (gameState=="win" && !hasPlayedCelebration) {
    celebration.play();
    hasPlayedCelebration = true;
  }
  // play celebration sound
  if (gameState=="win" && round(ball.body.position.y)>height - 315*uiScale){
    gameState="onground";
    hasPlayedCelebration = false; // reset for next win
  }

  
  //display system
  Engine.update(engine);  
  ball.display();
  ground.display();
  basket.display();
  launcher.display();
  basket1.display();
  basket2.display();
  basket3.display();
  basket4.display();
  basket5.display();
  drawSprites();
}

// extra functions
function mouseDragged(){
  if(index>(maxChances-2)){
    return false;
  }
  if (gameState=="attached"){
  Matter.Body.setPosition(ball.body,{x:mouseX,y:mouseY});
  }
}

function mouseReleased(){
  if (index>(maxChances-2)){
    return false;
  }
  launcher.fly();
  gameState="launched";
} 

// space bar reset to launch next ball
function keyPressed(){
  if((keyCode === 32 && gameState=="onground") || gameState=="outofscreen"){
    gameState="attached";
    launcher.attach(ball.body);  
    Matter.Body.setPosition(ball.body, {x: width - 200*uiScale, y: height - 400*uiScale}); 
    balls[index].destroy();
    index++;
    hasPlayedCelebration = false;
  }
}

// handle window resize
function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  uiScale = Math.min(width/BASE_W, height/BASE_H);
  layoutSprites();
  rebuildScene();
}

function rebuildScene(){
  // clean up old bodies/constraints if present
  try { if (launcher && launcher.launcher){ World.remove(world, launcher.launcher); } } catch (e) {}
  try { if (ball && ball.body){ World.remove(world, ball.body); } } catch (e) {}
  try { if (ground && ground.ground){ World.remove(world, ground.ground); } } catch (e) {}
  try { if (basket && basket.body){ World.remove(world, basket.body); } } catch (e) {}
  try { if (basket1 && basket1.body){ World.remove(world, basket1.body); } } catch (e) {}
  try { if (basket2 && basket2.body){ World.remove(world, basket2.body); } } catch (e) {}
  try { if (basket3 && basket3.body){ World.remove(world, basket3.body); } } catch (e) {}
  try { if (basket4 && basket4.body){ World.remove(world, basket4.body); } } catch (e) {}
  try { if (basket5 && basket5.body){ World.remove(world, basket5.body); } } catch (e) {}

  // recreate with current scale and canvas size
  ball=new Ball(width - 200*uiScale, height - 400*uiScale);
  ground=new Ground(0, height - 250*uiScale);
  launcher=new Launcher(ball.body,{x: width - 200*uiScale, y: height - 400*uiScale});
  basket=new Basket(width - 1050*uiScale, height - 600*uiScale, 20*uiScale, 280*uiScale);
  basket1=new Basket(width - 865*uiScale, height - 550*uiScale, 20*uiScale, 30*uiScale);
  basket2=new Basket(width - 880*uiScale, height - 500*uiScale, 10*uiScale, 35*uiScale);
  basket3=new Basket(width - 997*uiScale, height - 520*uiScale, 10*uiScale, 30*uiScale);
  basket4=new Basket(width - 873*uiScale, height - 515*uiScale, 10*uiScale, 25*uiScale);
  basket5=new Basket(width - 1074*uiScale, height - 350*uiScale, 20*uiScale, 100*uiScale);
}
    



