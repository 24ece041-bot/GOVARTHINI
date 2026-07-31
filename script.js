// Mobile Menu

function toggleMenu(){

    document
    .getElementById("menu")
    .classList.toggle("active");

}



// Typing Effect

const text = [
    "Frontend Developer",
    "UI Designer",
    "JavaScript Developer"
];


let index = 0;
let char = 0;

const typing = document.getElementById("typing");


function type(){

    if(char < text[index].length){

        typing.innerHTML += text[index].charAt(char);
        char++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }

}



function erase(){

    if(char > 0){

        typing.innerHTML =
        text[index].substring(0,char-1);

        char--;

        setTimeout(erase,50);

    }

    else{

        index++;

        if(index >= text.length)
        index=0;

        setTimeout(type,500);

    }

}


type();



// Scroll Animation

window.addEventListener("scroll",()=>{

const cards=document.querySelectorAll(".card,.project-card");


cards.forEach(card=>{

let position=card.getBoundingClientRect().top;


if(position < window.innerHeight-100){

card.style.opacity=1;
card.style.transform="translateY(0)";

}

});

});