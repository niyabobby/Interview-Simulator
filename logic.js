let selectedCategory = "HR";
let selectedDifficulty = "Easy";

let questions = {
HR:[
"Tell me about yourself.",
"What are your strengths?",
"What are your weaknesses?",
"Why should we hire you?",
"Describe a challenge you faced."
],

Technical:[
"What is HTML?",
"What is CSS?",
"What is JavaScript?",
"What is a variable?",
"What is a function?"
],

Aptitude:[
"What is 10 + 20?",
"What comes after 25?",
"What is 15 x 2?",
"What is half of 100?",
"What is 81 ÷ 9?"
],

Communication:[
"Introduce yourself confidently.",
"How do you handle teamwork?",
"How do you improve communication?",
"What makes a good listener?",
"How do you solve misunderstandings?"
]
};

let currentQuestion = 0;
let timer = 0;
let interval;
let totalTime = 0;
let score = 0;

function selectCategory(button,category){

selectedCategory = category;

let buttons = document.querySelectorAll(".cat-btn");

buttons.forEach(function(btn){
btn.classList.remove("active");
});

button.classList.add("active");
}

function selectDifficulty(button,difficulty){

selectedDifficulty = difficulty;

let buttons = document.querySelectorAll(".diff-btn");

buttons.forEach(function(btn){
btn.classList.remove("active");
});

button.classList.add("active");
}

function startInterview(){

document.getElementById("screen-welcome").classList.remove("active");

document.getElementById("screen-interview").classList.add("active");

showQuestion();
}

function showQuestion(){

let currentQuestions = questions[selectedCategory];

document.getElementById("question-text").innerText =
currentQuestions[currentQuestion];

document.getElementById("question-number").innerText =
currentQuestion + 1;

document.getElementById("answer-input").value = "";

document.getElementById("feedback").innerText = "";

document.getElementById("word-count").innerText = 0;

document.getElementById("submit-btn").style.display = "inline-block";

document.getElementById("next-btn").style.display = "none";

let progress =
((currentQuestion) / currentQuestions.length) * 100;

document.getElementById("progress-fill").style.width =
progress + "%";

timer = 0;

document.getElementById("timer").innerText =
"0 sec";

clearInterval(interval);

interval = setInterval(function(){

timer++;

document.getElementById("timer").innerText =
timer + " sec";

},1000);
}

function updateWordCount(){

let text =
document.getElementById("answer-input").value;

let words =
text.trim().split(/\s+/).filter(word => word.length > 0);

document.getElementById("word-count").innerText =
words.length;
}

function submitAnswer(){

let answer =
document.getElementById("answer-input").value;

if(answer.trim() == ""){
alert("Please type your answer.");
return;
}

clearInterval(interval);

totalTime += timer;

let feedback = "";

if(timer <= 15){
feedback = "Excellent quick response! 😊";
score += 20;
}
else if(timer <= 30){
feedback = "Nice answer speed! 👍";
score += 15;
}
else{
feedback = "Try answering a little faster next time.";
score += 10;
}

document.getElementById("feedback").innerText =
feedback;

document.getElementById("submit-btn").style.display =
"none";

document.getElementById("next-btn").style.display =
"inline-block";
}

function nextQuestion(){

currentQuestion++;

let currentQuestions = questions[selectedCategory];

if(currentQuestion >= currentQuestions.length){

finishInterview();
return;
}

showQuestion();
}

function finishInterview(){

document.getElementById("screen-interview").classList.remove("active");

document.getElementById("screen-results").classList.add("active");

let average =
Math.floor(totalTime / 5);

document.getElementById("score").innerText =
score + "%";

document.getElementById("average-time").innerText =
average + "s";

document.getElementById("answered").innerText =
5;

document.getElementById("breakdown").innerHTML =
"Great practice session! Keep improving your confidence and communication skills.";

localStorage.setItem("lastScore",score);
}

function restartInterview(){

currentQuestion = 0;
timer = 0;
totalTime = 0;
score = 0;

document.getElementById("screen-results").classList.remove("active");

document.getElementById("screen-interview").classList.add("active");

showQuestion();
}

function goHome(){

currentQuestion = 0;
timer = 0;
totalTime = 0;
score = 0;

document.getElementById("screen-results").classList.remove("active");

document.getElementById("screen-welcome").classList.add("active");
}

function showHistory(){

let lastScore =
localStorage.getItem("lastScore");

if(lastScore == null){
alert("No previous session found.");
}
else{
alert("Last Interview Score : " + lastScore + "%");
}
}