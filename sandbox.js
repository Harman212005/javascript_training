// break and continue

const scores = [ 33, 50, 0, 20, 100, 69, 89];

for(let i = 0; i < scores.length; i++){

  if(scores[i] === 0){
    continue;
  }

  console.log('your score: ', scores[i]);

  if(scores[i] === 100){
    console.log("congo, thats high score!");
    break;
  }
}
