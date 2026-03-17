let turn = "O";

let winner = [
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8], [0,4,8],[2,4,6]
];

const board_array = new Array(9).fill("E");
const boxes = document.querySelectorAll(".box");
const restart = document.getElementById("restart");

function checkWinner(){
    for(let [a,b,c] of winner){
        if(
            board_array[a] !== "E" && board_array[a] === board_array[b] && board_array[b] === board_array[c]
        ){
            alert(board_array[a] + " Wins");
            return true;
        }
    }
    return false;
}

boxes.forEach(box => {

    box.addEventListener("click", function(){

        const id = box.id;

        if(board_array[id] === "E"){

            box.innerHTML = turn;
            board_array[id] = turn;

            if(checkWinner()) return;

            turn = (turn === "O") ? "X" : "O";
        }

    });

});

restart.addEventListener("click", function(){

    board_array.fill("E");

    boxes.forEach(box => {
        box.innerHTML = "";
    });

    turn = "O";

});
