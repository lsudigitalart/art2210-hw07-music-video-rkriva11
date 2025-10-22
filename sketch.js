let jamPlay;


function preload() {
     catImg = loadImage('images/CatGuitar.png');
     jamPlay=loadSound('songs/DaftPunkSolo.mp3');
}


var catImg;
var flipped = false;



function setup() {
  createCanvas(800, 600);
  imageMode(CENTER);
  background(0);
}

function draw() {
  background(250);

  fill(0);
  textSize(24);
  text('Press G to Play Music', 10, 85);
  text('Click screen to make kitty play guitar!', 10, 50);

  
  if (!catImg) {
    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text('No image', width/2, height/2);
    return;
  }

  push();
  translate(width/2, height/2);
  if (flipped) {
    scale(-1, 1);
  } else {
    scale(1, 1);
  }
  image(catImg, 0, 0, 300, 300);
  pop();
}

function mousePressed() {
  flipped = !flipped; // toggle flip 
}
	
function keyPressed(){
    if(key=== 'g'){
        jamPlay.play();
    
    }
}
