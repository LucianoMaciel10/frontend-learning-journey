let gridContainer = document.getElementById("gridContainer");

let paisaje = document.getElementById("paisaje");

let redContainer = document.getElementById("redContainer");

let buttonClose = document.getElementById("buttonClose");

let contact = document.getElementById("contact");

let profileImg = document.getElementById("profileImg");

gridContainer.addEventListener('click', function(){
    redContainer.classList.toggle('desplazar-red-container');
    paisaje.classList.toggle('desplazar-paisaje');
    buttonClose.classList.toggle('desplazar-close-button');
    profileImg.classList.toggle('desplazar-profile-img');
    contact.style.visibility = 'visible';
});

let estadoButtonClose = buttonClose.addEventListener('click', function(){
    profileImg.classList.toggle('desplazar-profile-img');
    buttonClose.classList.toggle('desplazar-close-button');
    redContainer.classList.toggle('desplazar-red-container');
    paisaje.classList.toggle('desplazar-paisaje');
    setTimeout(function(){
        contact.style.visibility = 'hidden'
    }
    ,600);
});