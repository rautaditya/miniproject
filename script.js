let questions=[

    {
        question:"what is full form of html",
        options:["Hypertext  Markupp Language","Hyyypertext Markup Language","Hypertexttt Markup Language","Hypertext Markup Language"],
        answer:"Hypertext Markup Language"
    },
    {
        question:"which keyword is used to declare a variable in javascript",
        options:["var","table","body","varlet"],
        answer:"var"
    },
    {
        question:"which company created javascript",
        options:["apple","google","microsoft","netscape"],
        answer:"netscape"
    },

];

let currentQuestion=0;
let score=0;
displayQuestions();

function displayQuestions(){

    let q=questions[currentQuestion];

    document.getElementById("question").innerText=

    "Q"+(currentQuestion+1)+ "."+"    "+q.question;
    let output="";

    q.options.forEach(function(option){
        output+=`
        <label class="block border rounded p-4 cursor-pointer " >
        <input type="radio" name="option" value="${option}">         
          ${option}

        </label>
        
        
        `;
        document.getElementById("options").innerHTML=output;


    })


}

function nextQuestion(){
    let selected=document.querySelector("input[name='option']:checked");
    if(selected==null)
    {
        alert("Please select an option");
        return;
    }
    if(selected.value==questions[currentQuestion].answer){
        score++;

    }
    currentQuestion++;
    if(currentQuestion<questions.length)
    {
        displayQuestions();
    }
    else
    {
        document.getElementById("question").innerHTML="quiz has completed";
        document.getElementById("options").innerHTML="";
        document.getElementById("score").innerHTML="your score is "+score+" out of "+questions.length;
    }
}