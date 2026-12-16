// Files and Maps
// Jack Breckon
// 12/16/2026


let textFile;
let imgFile, rows, cols, colourMap;

async function loadAssets(){
  textFile = await loadStrings("assets/info.txt");
  imgFile = await loadStrings("assets/colorimage.txt");
}


async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();
  noLoop();

  colourMap = new Map ([
    ["b", "brown"],
    ["w",color(255)],
    ["r","orange"],
    ["l","yellow"],
    ["p","black"]


    
  ]);

  rows = imgFile.length;
  cols = imgFile[0].length;
}

function draw() {
  background(220);
  processText();
  drawImage();
}

function processText(){
  // look at 3 different ways to split up larger string into chars or strings split() and spread syntax
  print("SPLIT() into words");
  let splitWords = textFile[0].split(" ");
  print(splitWords);
  print("SPLIT() into characters");
  let splitChars = textFile[1].split("");
  print(splitChars);
  print("SPREAD into characters");
  let spreadChars = [...textFile[2]];
  print(spreadChars);
}


function drawImage(){
  // read through our text info and construct an image
  let pixelSize = 30;
  for(let y = 0; y < rows; y++){
    let currentRow = imgFile[y];
    for (let x = 0; x<cols; x++){
      let currentkey = currentRow[x];
      fill(colourMap.get(currentkey));
      square(x*pixelSize, y*pixelSize, pixelSize);
    }
  }
}