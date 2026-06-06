/*
1. mouse:
  - 마우스 이동 시 눈동자가 따라 움직인다.
  - 마우스 클릭 시 옷 색상이 랜덤으로 바뀐다.

2. keyboard:
  - '1' 키를 누르면 오른쪽 눈을 감는다
  - '2' 키를 누르면 오른쪽 눈을 다시 뜬다.
  - '3' 키를 누르면 눈이 > < 모양으로 변한다.
  - '4' 키를 누르면 원래 눈으로 돌아온다.
  - '5' 키를 누르면 10초 간 GIF 파일로 저장한다.
*/

let eyeOffset = 0;
let clothColor;
let wink = false;
let squeeze = false;

function setup() {
  createCanvas(600, 400);
  clothColor = color(197, 217, 197);
}

function draw() {
  background(230, 230, 250);
  
  noStroke(); // 머리 아래 왼쪽
  fill(88, 59, 39);
  rect(205, 160, 50, 250);
  
  fill(clothColor); // 옷
  rect(206, 320, 188, 90);
  arc(300, 320, 190, 60, PI, TWO_PI);
  
  fill(249, 227, 202); // 목
  rect(273, 240, 56, 55);
  arc(301, 295, 56, 30, 0, PI);
  
  noFill(); // 목걸이
  stroke(255, 255, 226);
  strokeWeight(3);
  arc(301, 286, 54, 30, 0, PI); 
  
  fill(255, 255, 226);
  stroke(242, 242, 142);
  strokeWeight(1.5);
  ellipse(301, 300, 10, 10);
  
  noFill(); // 팔
  stroke(150);
  strokeWeight(2);
  line(200, 450, 250, 350);
  line(340, 350, 390, 450);
  
  fill(clothColor);
  noStroke();
  triangle(160, 400, 208, 312, 210, 400);
  triangle(390, 310, 390, 400, 440, 400);
  
  noStroke(); // 얼굴
  fill(250, 235, 215); 
  ellipse(300, 170, 160, 180);
  
  fill(88, 59, 39); // 윗머리
  arc(300, 160, 190, 180, PI, TWO_PI);
  fill(250, 235, 215); // 이마
  triangle(220, 160, 315, 125, 366, 170);
  
  fill(88, 59, 39); // 머리 아래 오른쪽
  rect(355, 160, 40, 250);
  
  // 눈동자 이동
  eyeOffset = map(mouseX, 0, width, -5, 5);
  
  // 눈 
  if (squeeze) {
    stroke(0);
    strokeWeight(3);
    
    // 왼쪽 눈 >
    line(250, 175, 265, 183);
    line(250, 191, 265, 183);
    
    // 오른쪽 눈 <
    line(335, 175, 320, 183);
    line(335, 191, 320, 183);
    
  } else {
    // 왼쪽 눈
    noStroke();
    fill(255);
    ellipse(260, 183, 33, 18);
    
    fill(88, 59, 39);
    ellipse(261 + eyeOffset, 183, 12, 15);
    
    noFill(); // 속눈썹
    stroke(0);
    strokeWeight(1.5);
    arc(260, 183, 33, 18, PI, TWO_PI);
    line(244, 180, 241, 178);
    line(248, 177, 245, 175);
    
    // 오른쪽 눈
    if (wink) {
      stroke(0);
      strokeWeight(2);
      line(309, 183, 341, 183);
    } else {
      noStroke();
      fill(255);
      ellipse(325, 183, 33, 18);
      
      fill(88, 59, 39);
      ellipse(326 + eyeOffset, 183, 12, 15);
      
      noFill();
      stroke(0);
      strokeWeight(1.5);
      arc(325, 183, 33, 18, PI, TWO_PI);
      
      line(341, 180, 344, 178);
      line(337, 177, 340, 175);
    }
  }
  
  strokeWeight(1);
  stroke(0);
  noFill();
  
  stroke(227, 209, 192); // 눈썹
  strokeWeight(4);
  arc(260, 165, 40, 12, PI, TWO_PI);
  arc(325, 165, 40, 12, PI, TWO_PI);
  
  stroke(88, 59, 39); // 앞머리
  strokeWeight(4);
  arc(270, 140, 45, 60, HALF_PI, PI + HALF_PI);
  arc(295, 135, 45, 62, HALF_PI, PI + HALF_PI);
  arc(325, 133, 45, 65, HALF_PI, PI + HALF_PI);
  arc(355, 140, 45, 60, HALF_PI, PI + HALF_PI);
  
  stroke(200);// 코
  strokeWeight(2);
  line(290, 190, 285, 205);
  line(285, 205, 290, 215);
  
  noFill(); // 입
  stroke(239, 111, 130);
  strokeWeight(4);
  arc(294, 233, 30, 15, 0, PI);
  
  noStroke(); // 볼터치
  fill(255, 228, 225);
  ellipse(240, 215, 28, 18);
  ellipse(345, 215, 28, 18);
}

// 마우스 클릭 시 옷 색상 변경
function mousePressed() {
  clothColor = color(random(100,255), random(100,255), random(100,255));
}

// 키보드
function keyPressed() {
  if (key === '1') {
    wink = true;
  }
  if (key === '2') {
    wink = false;
  }
  if (key === '3') {
    squeeze = true;
  }
  if (key === '4') {
    squeeze = false;
  }
  if (key === '5') {
    saveGif('과제3', 10);
  }
}