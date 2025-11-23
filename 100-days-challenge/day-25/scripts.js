const locationSimbol = document.getElementById('locationSimbol');

const locationCard = document.getElementById('locationCard');

locationSimbol.addEventListener('click', function() {
    this.classList.toggle('flip-location-simbol');
    locationCard.classList.toggle('flip-location');
});

locationCard.addEventListener('click', function() {
    locationSimbol.classList.toggle('flip-location-simbol');
    this.classList.toggle('flip-location');
});
