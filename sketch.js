let cnv;
let centre;
let margin = 20

let colours = {
  bg: '#2f3e46',
  card: '#354f52',
  cardStroke: '#84a98c',
  text: '#cad2c5',
}

let projects = [
  {name: 'French/German Word Test', endPoint: 'frde', description: 'Use the Arrow Keys to sort common words by whether you know them in French or German. Enter german() or french() into the console to switch languages.' },
  { name: 'Underwater Diver', endPoint: 'diver', description: 'Swim around, pilot a submarine, discover fish and build structures on floating underwater islands.' },
  { name: 'Recycling Sorter', endPoint: 'recycle', description: 'Sort recycling items into their respective bins. Click the green circle to mark a bin for collection. Bins are collected on the hour, every hour. Spend money on bin upgrades and Robot helpers.' },
  { name: 'Date Guesser', endPoint: 'dateguessr', description: 'Enter a month and a date then guess the year of a random event that occurred on that day. 2 Player: whoever is furthest is dealt damage based on how far off they were.' },
  { name: 'Country Guesser', endPoint: 'cguesser', description: 'Guess which country is larger by population or by area before the timer runs out. Correct answers give extra time.' },
  { name: 'Music Genre Cards', endPoint: 'gcards', description: 'Generate a pile of cards with random musical genres or story prompts. Mark the cards as favourites or delete them to find ideas.' },
]

let cardW = 200
let cardH = cardW * 1.5

let cardStartPos = cardW * 0.6

function drawProjectCard(project, i) {

  let isHov = false
  let y = centre.y
  let x = cardStartPos + (i * (cardW * 1.2))

  if (mouseInBoundsCentre(x, centre.y, cardW, cardH)) {
    hoveredCard = project
    isHov = true
    y = (centre.y-30) + sin(frameCount/40)*20
  }


  fill(colours.card)
  strokeWeight(3)
  stroke(colours.cardStroke)
  rect(x, y, cardW, cardH)
  fill(colours.text)
  noStroke()
  //stroke(colours.textStroke)

  textSize(22)
  text(project.name, x, y - cardH * 0.45, cardW)

  textSize(12)
  text(project.description, x, y-cardH*0.2, cardW*0.75)


}

function setup() {
  cnv = createCanvas(windowWidth - margin, windowHeight - margin);
  cnv.position(margin / 2, margin / 2, 'fixed');
  //loadPhysics()
  textFont('Courier New');
  textAlign(CENTER, TOP)
  textWrap(WORD)
  rectMode(CENTER)
  centre = { x: width / 2, y: height / 2 }
}

function windowResized() {
  resizeCanvas(windowWidth - margin, windowHeight - margin);
  centre = { x: width / 2, y: height / 2 }
}

function draw() {
  background(colours.bg);
  let hoveredCard;

  for (let i = 0; i < projects.length; i++) {
    drawProjectCard(projects[i], i)
  }
}

function mousePressed() {
  window.open(`https://n90x.github.io/${hoveredCard.endPoint}`, '_blank', 'noopener,noreferrer')
}