
const cardsPrice = document.querySelectorAll('.card-price');
const bars = document.querySelectorAll('.bar');

cardsPrice.forEach((cardPrice, index) => {
    cardPrice.addEventListener('mouseenter', function() {
        switch(index) {
            case 0:
                bars.forEach(bar => {
                    bar.classList.add('basic-price');
                }); 
                break;
            case 1:
                bars[0].classList.add('pro-price-bar-1');
                bars[1].classList.add('pro-price-bar-2');
                bars[2].classList.add('pro-price-bar-3');
                break;
            case 2:
                bars.forEach(bar => {
                    bar.classList.add('premium-price');
                }); 
                break;
        }
    });
    cardPrice.addEventListener('mouseleave', function() {
        switch(index) {
            case 0:
                bars.forEach(bar => {
                    bar.classList.remove('basic-price');
                }); 
                break;
            case 1:
                bars[0].classList.remove('pro-price-bar-1');
                bars[1].classList.remove('pro-price-bar-2');
                bars[2].classList.remove('pro-price-bar-3');
                break;
            case 2:
                bars.forEach(bar => {
                    bar.classList.remove('premium-price');
                }); 
                break;
        }
    });
});