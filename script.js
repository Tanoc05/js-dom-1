

const img = document.querySelector(".img-lamp");
const button = document.querySelector(".bottone");

button.addEventListener("click",
    function(){
        if(button.innerHTML == "accendi"){
            img.src = "img/yellow_lamp.png";
            button.innerHTML = "spegni";
        }else{
            img.src = "img/white_lamp.png";
            button.innerHTML = "accendi";
        }
    }
)
