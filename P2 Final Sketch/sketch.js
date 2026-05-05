/*
THE THREE KEY FUNCTIONS I TOOK FROM MY EXERCISE ARE:

1. Solving an equation to determine which shape appears
2. Shapes appear after each other to build a drawing
3. Shapes are placed in specific positions
*/


let input;
let STEP = -1;

let f_1 = 4; 
let f_1_answer;
let shape_1 = false;

let f_2 = 3;
let f_2_answer;
let shape_2 = false;

let f_3 = 4;
let f_3_answer;
let shape_3 = false;

let f_4 = 2;
let f_4_answer;
let shape_4 = false;

let f_5 = 3;
let f_5_answer;
let shape_5 = false;

let f_6 = 2;
let f_6_answer;
let shape_6 = false;


function setup() {
  createCanvas (windowWidth, windowHeight);
  input = createInput();
}

function grid () 
{
  for (let i = 0; i < height; i+=20) {
  stroke ('#EBE7DD');
  strokeWeight (1);
  line (0, i, width, i);
  }
  
  for (let j = 0; j < width; j+=20) {
    stroke ('#EBE7DD');
    strokeWeight (1);
    line (j, 0, j, height);
  }  
}

function drawShape_1() 
{
  noStroke();
  textSize (18);
  //textFont('Nanum Gothic');
  
  fill ('#38352E')
  text ("Formula 1: \n", 60, 190);
  text ("X - CIRCLE = SQUARE \n", 60, 230);
  text ("X = ", 60, 280)
  
  input.position (100, 263);
  input.size (40);
  f_1_answer = int(input.value());
  
  if (f_1_answer == f_1) {
    fill('#519C5A');
    text ("Correct! You can click after the line to show your FIRST shape. \n", 60, 325);
  }
}

function drawShape_2 ()
{
  fill ('#38352E');
  textSize (18);
  //textFont('Nanum Gothic');

  text ("Formula 2:", 60, 190);
  text ("RECTANGLE - X = CIRCLE \n", 60, 230);
  text ("X = ", 60, 280)
  
  input.position (100, 263);
  input.size (40);
  f_2_answer = int(input.value());
  
  if (f_2_answer == f_2)
    {
      fill('#519C5A');
      text ("Correct! You can click after the line to show your SECOND shape. \n", 60, 325);
    }
}

function drawShape_3 ()
{
  fill ('#38352E');
  textSize (18);
  //textFont('Nanum Gothic');

  text ("Formula 3:\n", 60, 190);
  text ("X - SQUARE = CIRCLE \n", 60, 230);
  text ("X = ", 60, 280)
  
  input.position (100, 263);
  input.size (40);
  f_3_answer = int(input.value());
  
  if (f_3_answer == f_3)
    {
      fill('#519C5A');
      text ("Correct! You can click after the line to show your THIRD shape. \n", 60, 325);
    }
}

function drawShape_4 ()
{
  fill ('#38352E');
  textSize (18);
  //textFont('Nanum Gothic');
  
  text ("X = ", 60, 280)

  text ("Formula 4:\n", 60, 190);
  text ("CIRCLE + X = SQUARE \n", 60, 230);
  
  input.position (100, 263);
  input.size (40);
  f_4_answer = int(input.value());
  
  if (f_4_answer == f_4)
    {
      fill('#519C5A');
      text ("Correct! You can click after the line to show your FOURTH shape. \n", 60, 325);
    }
}

function drawShape_5 ()
{
  fill ('#38352E');
  textSize (18);
  //textFont('Nanum Gothic');

  text ("Formula 5:\n", 60, 190);
  text ("CIRCLE + TRIANGLE = X \n", 60, 230);
  text ("X = ", 60, 280)
  
  input.position (100, 263);
  input.size (40);
  f_5_answer = int(input.value());
  
  if (f_5_answer == f_5)
    {
      fill('#519C5A');
      text ("Correct! You can click after the line to show your FIFTH shape. \n", 60, 325);
    }
}

function drawShape_6 ()
{
  fill ('#38352E');
  textSize (18);
  //textFont('Nanum Gothic');
  
  text ("Formula 6:\n", 60, 190);
  text ("RECTANGLE - X = TRIANGLE \n", 60, 230);
  text ("X = ", 60, 280)
  
  input.position (100, 263);
  input.size (40);
  f_6_answer = int(input.value());
  
  if (f_6_answer == f_6)
    {
      fill('#519C5A');
      text ("Correct! You can click after the line to show your SIXTH shape. \n", 60, 325);
    }
}


function draw() 
{
  background ('#F8F5EE');
  grid ();

    
  if (STEP == -1) {
    textSize(75);
    fill ('#38352E');
    textAlign (CENTER, CENTER);
    textFont('Marhey');
    text ("CLICK TO START", width/2, height/2);
  }
  
  textAlign (LEFT, BASELINE);
  
  if (STEP >= 0){ 
  stroke ('#38352E');
  strokeWeight (1.5);
  line (windowWidth / 2, 20, windowWidth / 2, windowHeight - 20);
  
  stroke ('#38352E');
  strokeWeight (1.5);
  line (20, 140, windowWidth / 2, 140);
  
  noStroke();
  fill ('#38352E');
  textSize (16);
  textFont ('Marhey');
  
  text ("~ USE THE VALUES BELOW TO SOLVE THE EQUATIONS AND REVEAL THE DRAWING ~ \n", 45, 60)
  
  textSize (16);
  text ("   CIRLCE = 1   |   TRIANGLE = 2   |   SQUARE = 3   |   RECTANGLE = 4 \n", 45, 110);
  
  fill ('#38352E');
  text ("HINT: Nothing appeared? Try another answer.", 45, height - 50);
  }
  

  
  if (STEP >= 0 && STEP <= 1) {
    drawShape_1 ();
  }
  
  if (shape_1) {
    fill ('#EC8B10')
    rect (width - 225, height - 450, 100, 400);
  }
  
  if (STEP == 2) {
    drawShape_2 ();
  }
  
  if (shape_2) {  
    fill ('#E33333')
    square (width - 525, height - 350, 300);
  }
  
  if (STEP == 3) {
    drawShape_3 ();
  }
  
  if (shape_3) {
    fill ('#EC8B10')
    rect (width - 610, height - 450, 100, 400);
  }

  if (STEP == 4) {
    drawShape_4 ();
  }
  
  if (shape_4) {
    fill ('#519C5A')
      triangle(width - 225, height - 450, width - 125, height - 450, width - 175, height - 536.6);
  }  

  if (STEP == 5) {
    drawShape_5 ();
  }
  
  if (shape_5) {
    fill ('#e33333')
    square(width - 489, height - 390, 30); 
    square(width - 423, height - 390, 30); 
    square(width - 357, height - 390, 30); 
    square(width - 291, height - 390, 30); 
  } 
  
  if (STEP >= 6) {
    drawShape_6 ();
  }
  
  if (shape_6) {
    fill ('#519C5A')
    triangle(width - 610, height - 450, width - 510, height - 450, width - 560, height - 536.6);
  } 
  
  if (STEP == 7) {
    fill ('#38352E');
    textSize(55);
    textAlign (CENTER, CENTER);
    text ("DONE!", width - 375 , 125);
    }
}


function mousePressed()
{
  if (STEP == -1) 
    {
      STEP = 0;
    }
  else if (STEP == 0) 
    {
      STEP = 1;
    }
  else if(STEP == 1 && mouseX > width / 2 && f_1_answer == f_1)
    {
      shape_1 = true;
      STEP = 2;

    }
  else if (STEP == 2 && mouseX > width / 2 && f_2_answer == f_2)
    {
      shape_2 = true;
      STEP = 3;
    }
  else if (STEP == 3 && mouseX > width / 2 && f_3_answer == f_3)
    {
      shape_3 = true;
      STEP = 4;
    }
  else if (STEP == 4 && mouseX > width / 2 && f_4_answer == f_4)
    {
      shape_4 = true;
      STEP = 5;
    }
  else if (STEP == 5 && mouseX > width / 2 && f_5_answer == f_5)
    {
      shape_5 = true;
      STEP = 6;
    }
  else if (STEP == 6 && mouseX > width / 2 && f_6_answer == f_6)
    {
      shape_6 = true;
      STEP = 7;
    }
  else if (STEP == 7)
    {
    }
  
}
