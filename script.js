function solveQueens(){

let n=document.getElementById("n").value;
let board=Array(n).fill(-1);

function isSafe(row,col){

for(let i=0;i<row;i++){

if(board[i]==col || Math.abs(board[i]-col)==Math.abs(i-row))
return false;

}

return true;

}

function backtrack(row){

if(row==n){
drawBoard();
return true;
}

for(let col=0;col<n;col++){

if(isSafe(row,col)){

board[row]=col;

if(backtrack(row+1))
return true;

board[row]=-1;

}

}

return false;

}

function drawBoard(){

let boardDiv=document.getElementById("board");

boardDiv.innerHTML="";
boardDiv.style.gridTemplateColumns=`repeat(${n},40px)`;

for(let i=0;i<n;i++){

for(let j=0;j<n;j++){

let cell=document.createElement("div");

cell.className="cell";

if(board[i]==j)
cell.innerHTML="♛";

boardDiv.appendChild(cell);

}

}

}

backtrack(0);

}