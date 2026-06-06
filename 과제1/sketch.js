function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(230, 230, 250); // 배경색 설정
  
  noStroke();
  fill(255); // 구름 설정
  ellipse(120, 300, 57, 48);
  ellipse(90, 320, 60, 43);
  ellipse(150, 320, 60, 43);
  ellipse(120, 320, 60, 45);
  fill(255, 240, 245); // 두번째 구름
  ellipse(520, 40, 67, 58);
  ellipse(500, 60, 70, 53);
  ellipse(540, 60, 70, 53);
  ellipse(460, 60, 70, 47);
  ellipse(580, 60, 70, 47);
  
  stroke(141, 242, 242);
  strokeWeight(2);
  fill(224, 255, 255);
  triangle(80, 110, 250, 90, 150, 180);
  
  stroke(51, 140, 195);
  fill(135, 206, 250);
  triangle(400, 350, 500, 160, 550, 320);
  
  stroke(255, 204, 153); // 태양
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
  fill(131, 220, 183);
  quad(150, 200, 300, 200, 300, 300, 150, 300);
  
  fill(124, 227, 225);
  circle(400, 300, 120);

  fill(235, 255, 235);
  ellipse(230, 140, 120, 80);
  
  stroke(160);
  strokeWeight(2);
  fill(255, 235, 255);
  rect(380, 110, 90, 160);

  stroke(242, 242, 142);
  strokeWeight(2);
  fill(255, 255, 230);
  triangle(230, 310, 310, 230, 420, 350);

  noStroke();
  fill(176, 196, 222);
  ellipse(540, 230, 60, 100);

  fill(255, 191, 139);
  rect(80, 140, 60, 120);
  
  stroke(144, 238, 144); // 직선 그리기
  strokeWeight(6);
  line(180, 180, 260, 120);
  line(260, 120, 360, 220);
  line(360, 220, 470, 170);
  stroke(127, 155, 255); // 두번째 직선
  strokeWeight(3);
  line(300, 70, 430, 130);

  noFill(); // 곡선 그리기
  stroke(240, 128, 128);
  strokeWeight(5);
  arc(190, 330, 100, 50, PI, TWO_PI);
  stroke(255, 150, 150); // 두번째 곡선
  strokeWeight(4);
  arc(470, 350, 150, 60, 0, HALF_PI);

  noStroke();
  fill(255);
  circle(330, 90, 22);
  circle(400, 80, 50);
  stroke(255, 139, 225); // 음표
  strokeWeight(4);
  line(560, 120, 560, 165);
  noStroke();
  fill(255, 139, 225);
  ellipse(550, 165, 16, 12);
  triangle(560, 120, 575, 125, 560, 135);
}
