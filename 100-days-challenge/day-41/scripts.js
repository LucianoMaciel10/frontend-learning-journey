const imgs = document.querySelectorAll('.img');

let i = 0;

imgs.forEach((img, index) => {
    img.addEventListener('click', function() {
        img.classList.toggle('img-select');
        img.style.zIndex = i+1;
        i++;
        imgs.forEach((img2, index2) => {
            if(index !== index2) {
                img2.classList.toggle('black');
            }
        });
    });
});