const p1 ={
    score: 0,
    button: document.querySelector('#player1'),
    display: document.querySelector('#playerOne')
}
const p2 ={
    score: 0,
    button: document.querySelector('#player2'),
    display: document.querySelector('#playerTwo')
}
const reset = document.querySelector('#resetScore');
const winningSelect = document.querySelector('#winningSelect');
let winningScore = 3;
let isGameOver =  false;


p1.button.addEventListener('click', function(){
    updateScores(p1,p2);
})

p2.button.addEventListener('click', function(){
    updateScores(p2,p1);
})

winningSelect.addEventListener('change',function () {
    winningScore = parseInt(this.value);
    resetValue();
})
function resetValue(){
    isGameOver = false;
   for(let p of [p1,p2]){
    p.score = 0;
    p.display.innerText = p.score;
    p.button.disabled = false;
    p.display.classList.remove('success','danger');
   }
}
function updateScores(player,opponent){
    if(!isGameOver){
         player.score = player.score+1;
        if(player.score === winningScore){
            isGameOver = true;
            player.display.classList.add('success');
            opponent.display.classList.add('danger');
            player.button.disabled = true;
            opponent.button.disabled = true;
        }
        player.display.innerText = player.score;
    }
}
reset.addEventListener('click',resetValue);
