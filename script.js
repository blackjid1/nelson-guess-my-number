'use strict';

// const x = function(){
//   console.log(23);
// }

// document.querySelector('.check').addEventListener('click',function(){
//  const guess = ('.guess').value
//   document.querySelector('.message').textContent = 'correct number'
// });

// let output = [];

//  function fib(n){

// if (n===1) {output = [0]

// } else {if (n===2) {output = [0,1]

// } else {
//   output = [0,1]
// }
// for(let i = 2; i < n; i++){
//   output.push(output[output.length-1] + output[output.length-2])
// }
//  return output;
// }
// }

// let lit = fib(5)
// console.log(lit)

// console.log(output)

// function calAge(avg){
//   let sum = 0
//   for(let i=0; i<avg.length; i++){
//     sum = sum + avg[i];
//   }
//   return sum/avg.length
// }

// console.log(calAge([23,4,5]))

// function HOUSEKEEPER(name,age,gender){
//  this.name = name;
//  this.age = age;
//  this.gender = gender;
// }

// let housekeeper = new HOUSEKEEPER('jide',26,'male')
// console.log(housekeeper.age)

// document.querySelector('.message').textContent = 'correct number';

// document.querySelector('.score').textContent = 27;
// document.querySelector('.guess').value = 27;

let secretNumber = Math.trunc(Math.random() * 20) + 1;

let score = 20;
let highscore = 0;

function value(data){
document.querySelector('.message').textContent=data;
}

document
  .querySelector('.check')
  .addEventListener('click', function name(params) {
    const guess = Number(document.querySelector('.guess').value);

    if (!guess) {
      // document.querySelector('.message').textContent = 'No number';
      value('⛔no number')
    } else if (guess === secretNumber) {
      // document.querySelector('.message').textContent = 'correct number';
      value('🎉correct number')
      document.querySelector('body').style.backgroundColor = '#60B347';
      document.querySelector('.number').textContent = secretNumber;
      document.querySelector('.number').style.width = '30rem';
      
      if (score>highscore) {
        highscore=score;
        document.querySelector('.highscore').
        textContent=score;
    }
    
    } else if (guess !== secretNumber) {
      if (score > 1) {
        // document.querySelector('.message').textContent =
        //   guess > secretNumber ? 'too high' : 'too low';
        value( guess > secretNumber ? '📈too high' : '📉too low');
        score--;
        document.querySelector('.score').textContent = score;
      } else {
        // document.querySelector('.message').textContent = '😒you lost the game';
        value('😒you lost the game');

        document.querySelector('.score').textContent = 0;
        document.querySelector('body').style.backgroundColor = '#b34747';
      }

      //     } else if (guess > secretNumber) {

      //     } else if (guess < secretNumber) {if (score>1) {
      //         document.querySelector('.message').textContent = 'too low';
      //        score--;
      //       document.querySelector('.score').textContent = score;

      //        }
      //         else{
      //         document.querySelector('.score').textContent = 0;
      //    document.querySelector('body').style.backgroundColor = '#b34747';
      //   document.querySelector('.message').textContent = 'you lost the game';}
    }
  });

document.querySelector('.again').addEventListener('click', function () {
    score = 20;
  document.querySelector('.message').textContent = 'correct number';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.message').textContent = 'start guessing...';
   document.querySelector('.score').textContent = score;
//   document.querySelector('.highscore').textContent = 0;
  document.querySelector('.guess').value = '';
  secretNumber = Math.trunc(Math.random() * 20) + 1;
});
