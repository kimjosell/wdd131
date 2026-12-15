//set up gaem board, initialize characters
const character = {
  image: new Image(),,
  x: 10,
  y: 450,
  velocityY: 0
};

let gravity = 1;

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;

let context = canvas.getContext("2d");
character.image.src = "";
character.image.onload = function( ) {
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

//2. Game loop
setInterval(update, 30);

function update (){

    context.clearRect(0,0, 800, 500)
    character.velocityY += gravity;
    character.y  += charecter.velocityY;
    context.drawImage(character.image, character.x, character.y, 50, 50);

}
//3. Helper funtion

document.addEventListener("keydown", (e) =>{
    if (e.code == "Space") {
        character.velocityY = -10;
    }
})
