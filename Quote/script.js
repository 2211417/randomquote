let quote = document.querySelector('p');
let btn = document.querySelector('button');
let quotations =[ 'practice make a man prefect',
'ard work beats talent when talent doesn’t work hard.',
'uccess is the sum of small efforts, repeated day in and day out.',
'o pain, no gain.',
'Winners born they are made.',
 'Dream big work hard, stay humble',
'he expert in anything was once a beginner.',
 'great things never come from comfort zones',
  'Consistency is the key to mastery',
'Fall seven times and stand up eight.']
const generatequote = ()=>{
    let generate = Math.floor(Math.random() * quotations.length);
    quote.innerHTML = quotations[generate];
}
 
btn.addEventListener('click', generatequote);