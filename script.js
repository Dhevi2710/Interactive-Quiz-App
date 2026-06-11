const quiz = [
{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Markup Language",
"Home Text Markup Language"
],
answer:0
},
{
question:"Which language is used for styling web pages?",
options:["Python","CSS","Java","C++"],
answer:1
},
{
question:"Which language is used for web interactivity?",
options:["HTML","CSS","JavaScript","SQL"],
answer:2
}
];

let currentQuestion = 0;
let score = localStorage.getItem("score") || 0;

document.getElementById("score").innerText =
"Score: " + score;

loadQuestion();

function loadQuestion(){
    const q = quiz[currentQuestion];

    document.getElementById("question").innerText =
    q.question;

    const buttons =
    document.querySelectorAll(".btn");

    buttons.forEach((btn,index)=>{
        btn.innerText = q.options[index];
    });
}

function checkAnswer(index){
    if(index === quiz[currentQuestion].answer){
        score++;
        localStorage.setItem("score",score);
    }

    document.getElementById("score").innerText =
    "Score: " + score;

    currentQuestion++;

    if(currentQuestion < quiz.length){
        loadQuestion();
    }
    else{
        document.getElementById("question").innerText =
        "Quiz Completed!";
        document.getElementById("answers").innerHTML = "";
    }
          }
