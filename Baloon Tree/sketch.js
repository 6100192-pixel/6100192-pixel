// Baloon Tree
// Jack Breckon
// 11/27/2026



let scale = 35
let leafdepth = 5


function setup() {
  createCanvas(windowWidth,windowHeight)
  background(255)
  
}

function draw() {
  background(120)
  drawTree(width/2, height*0.9, 90, 6)
}

function drawLine( x1,  y1,  x2,  y2,  depth) {
  //draw a line segment connecting (x1,y1) to (x2,y2)
  strokeWeight(depth)
  line(x1, y1, x2, y2)
  drawLeaf(x2,y2,depth)
}

function drawLeaf(x,y,depth){

  let r = random(255)
  let g = random(255)
  let b = random(255)
  let d = random(40,100) - depth *10;
  strokeWeight(0)
  if (depth < leafdepth){
    fill(r,g,b)
    circle(x,y,d)
  }
}

function keyPressed(){
  if (key === 'z'){
    leafdepth ++
  }
  else if (key === 'x'){
    leafdepth --
  }
}




function drawTree(x1, y1, angle, depth) {
  if (depth > 0) {
    let x2 = x1 + cos(radians(angle))*depth*scale    //calculate endpoints of current branch
    let y2 = y1 - sin(radians(angle))*depth*scale     //using trig ratios. Get shorter based on depth

    drawLine(x1, y1, x2, y2, depth)

    //for a 2-branch tree:
    drawTree(x2, y2, angle-18-mouseX/30, depth-1)
    drawTree(x2, y2, angle+mouseX/30+18, depth-1)
    drawTree(x2, y2, angle, depth-1)
  }
}