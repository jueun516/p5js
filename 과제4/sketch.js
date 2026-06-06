let angle = 0;
let circleSize = 50;

let bigCircleSize = 120;

// 노란색 삼각형
let yellowTriangle = 0;

// 구름의 위치
let cloud1 = 0;
let cloud2 = 0;

// 구름 속도 설정
let cloudSpeed1 = 60;
let cloudSpeed2 = 90;


let blueStartTime;
let greenStartTime;


let blueColor;
let greenColor;


let rectColor1, rectColor2;

function setup() {
  createCanvas(600, 400);

  // 타이머
  blueStartTime = millis();
  greenStartTime = millis();

  blueColor = color(135, 206, 250);
  greenColor = color(131, 220, 183);

  rectColor1 = color(255, 235, 255);
  rectColor2 = color(255, 182, 220);
}

function changeFrameRate(){

  if (keyIsPressed && key === '2') {
    frameRate(30);
  } 
  else if (keyIsPressed && key === '3') {
    frameRate(120);
  }  
}

function draw() {
  background(230, 230, 250);

  changeFrameRate();

  // 프레임과 관계없이 일정 속도 유지하기
  cloud1 += cloudSpeed1 * deltaTime / 1000;
  cloud2 += cloudSpeed2 * deltaTime / 1000;

  if (cloud1 > width + 120) {
    cloud1 = -120;
  }

  if (cloud2 > width + 200) {
    cloud2 = -200;
  }

let blueElapsedTime = millis() - blueStartTime;
let greenElapsedTime = millis() - greenStartTime;

  // 3초마다 파란색 삼각형 색깔 변경
  if (blueElapsedTime > 3000) {

    blueColor = color(
      random(50, 150),
      random(100, 220),
      random(200, 255)
    );

    blueStartTime = millis();
  }

  // 2초마다 연두색 사각형 색깔 변경
  if (greenElapsedTime > 2000) {

    greenColor = color(
      random(50, 150),
      random(180, 255),
      random(50, 150)
    );

    greenStartTime = millis();
  }

let rectAmt = (sin(frameCount * 0.03) + 1) / 2;
let currentRectColor = lerpColor(rectColor1, rectColor2, rectAmt);

  // 분홍색 직사각형
  let rectY = 110 + sin(frameCount * 0.05) * 30;

  // 가장 큰 원
  bigCircleSize = 120 + sin(frameCount * 0.05) * 40;

  // 노란색 삼각형 
  yellowTriangle = sin(frameCount * 0.03) * 40;

  noStroke();

  // 아래 구름
  fill(255);

  ellipse(120 + cloud1, 300, 57, 48);
  ellipse(90 + cloud1, 320, 60, 43);
  ellipse(150 + cloud1, 320, 60, 43);
  ellipse(120 + cloud1, 320, 60, 45);

  // 위 구름 색깔 변화
  if (frameCount % 100 < 60) {
    fill(255, 105, 180);
  } else {
    fill(255, 240, 245);
  }

  ellipse(520 - cloud2, 40, 67, 58);
  ellipse(500 - cloud2, 60, 70, 53);
  ellipse(540 - cloud2, 60, 70, 53);
  ellipse(460 - cloud2, 60, 70, 47);
  ellipse(580 - cloud2, 60, 70, 47);
  
  // 하늘색 삼각형
  stroke(141, 242, 242);
  strokeWeight(2);
  fill(224, 255, 255);
  triangle(80, 110, 250, 90, 150, 180);
  
  // 파란색 삼각형
  stroke(51, 140, 195);
  fill(blueColor);
  triangle(400, 350, 500, 160, 550, 320);
  
  stroke(255, 204, 153);
  strokeWeight(4);
  fill(255, 255, 128);
  arc(0, 0, 200, 200, 0, HALF_PI);

  stroke(255, 176, 128);
  strokeWeight(5);
  line(30, 110, 50, 170);

  stroke(162, 221, 172);
  strokeWeight(5);
  line(90, 80, 170, 140);

  stroke(255, 182, 193);
  strokeWeight(5);
  line(120, 30, 200, 50);

  noStroke();

  // 색상 변하는 연두색 사각형
  fill(greenColor);
  quad(150, 200, 300, 200, 300, 300, 150, 300);
  
  // 크기 변화하는 가장 큰 원
  fill(124, 227, 225);
  circle(400, 300, bigCircleSize);

  fill(235, 255, 235);
  ellipse(230, 140, 120, 80);
  
  // 색상 변화 + 위아래 움직이는 분홍색 직사각형
  stroke(160);
  strokeWeight(2);
  fill(currentRectColor);
  rect(380, rectY, 90, 160);

  // 노란색 삼각형
  stroke(242, 242, 142);
  strokeWeight(2);
  fill(255, 255, 230);
  triangle(230 + yellowTriangle, 310, 310 + yellowTriangle, 230, 420 + yellowTriangle, 350);

  // 회색 타원
  noStroke();
  fill(176, 196, 222);
  ellipse(540, 230, 60, 100);

  // 주황색 직사각형 
  angle += 0.02;

  translate(110, 200);
  rotate(angle);

  fill(255, 191, 139);
  rect(-30, -60, 60, 120);

  rotate(-angle);
  translate(-110, -200);

  stroke(144, 238, 144);
  strokeWeight(6);
  line(180, 180, 260, 120);
  line(260, 120, 360, 220);
  line(360, 220, 470, 170);

  stroke(127, 155, 255);
  strokeWeight(3);
  line(300, 70, 430, 130);

  noFill();
  stroke(240, 128, 128);
  strokeWeight(5);
  arc(190, 330, 100, 50, PI, TWO_PI);

  stroke(255, 150, 150);
  strokeWeight(4);
  arc(470, 350, 150, 60, 0, HALF_PI);

  noStroke();
  fill(255);

  // 작은 흰색 원
  circle(330, 90, 22);

  // 점점 커지는 큰 흰색 원
  circle(400, 80, circleSize);

  circleSize += 2;
  circleSize %= 90;

  if (circleSize < 50) {
    circleSize = 50;
  }

  stroke(255, 139, 225);
  strokeWeight(4);
  line(560, 120, 560, 165);

  noStroke();
  fill(255, 139, 225);
  ellipse(550, 165, 16, 12);
  triangle(560, 120, 575, 125, 560, 135);
}

// 키보드
function keyPressed() {

  if (key === '1') {

    saveGif('과제4', 5);
  }
}