'use strict';

// console.log(document.querySelector('.message').textContent);

// document.querySelector('.message').textContent='Correct Number';
let score = 20;
let highscore = 0;
let value = Math.trunc(Math.random() * 20 + 1);

document.querySelector('.check').addEventListener('click', function () {
  const guessNumber = Number(document.querySelector('.guess').value);

  if (score > 1) {
    if (!guessNumber) {
      document.querySelector('.message').textContent = 'No Number!';
      document.querySelector('.score').textContent = score;
    } else if (value !== guessNumber) {
      document.querySelector('.message').textContent =
        value > guessNumber ? 'too low' : 'too high';
      score--;
      document.querySelector('.score').textContent = score;
    } else if (value === guessNumber) {
      document.querySelector('.message').textContent = 'you won!!!';
      document.querySelector('.score').textContent = score;
      document.querySelector('.number').textContent = value;
      document.querySelector('body').style.backgroundColor = '#60b347';
      document.querySelector('.number').style.width = '30rem';
      if (score > highscore) {
        highscore = score;
        document.querySelector('.highscore').textContent = highscore;
      }
    }
  } else {
    document.querySelector('.message').textContent = 'you lost!';
    document.querySelector('.score').textContent = 0;
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.score').textContent = score;
  document.querySelector('.message').textContent = 'Start guessing...';
  value = Math.trunc(Math.random() * 20 + 1);
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value ='';
  document.querySelector('body').style.backgroundColor ='#222';
  document.querySelector('.number').style.width = '15rem';
});
