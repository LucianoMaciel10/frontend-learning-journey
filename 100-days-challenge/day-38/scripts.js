
document.querySelector('.frame').addEventListener('click', function() {
    document.querySelector('.cosa-rara').classList.toggle('zoom');
    
    setTimeout(function (){
        document.querySelector('.cosa-rara-2').classList.toggle('zoom2');
    },200);
});