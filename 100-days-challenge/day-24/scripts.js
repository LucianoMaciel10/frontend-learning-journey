const button = document.getElementById('button');

const whiteCircle = document.getElementById('white-circle');

button.addEventListener('click', function() {
    this.style.width = '55px';
    this.style.pointerEvents = 'none';
    this.textContent = '';
    this.style.border = '2px solid #00000048';
    setTimeout(function() {
        document.getElementById('progress-bar').classList.add('animation-progress-bar');
        button.style.visibility = 'hidden';
        document.getElementById('circle').classList.add('show');
    },800);
    setTimeout(function() {
        document.getElementById('white-circle').classList.add('change-bg-color');
        document.getElementById('progress-bar').style.stroke = '#0000';
        document.getElementById('white-circle').style.visibility = 'visible';
        button.style.pointerEvents = 'auto';
    },1800);
});

whiteCircle.addEventListener('click', function() {
    button.style.pointerEvents = 'auto';
    button.width = '260px';
    button.textContent = 'FINISH';
    button.border = "2px solid #fff";
    button.style.visibility = 'visible';
    document.getElementById('progress-bar').style.stroke = '#00000039;';
    document.getElementById('progress-bar').classList.remove('animation-progress-bar');
    document.getElementById('circle').classList.remove('show');
    whiteCircle.classList.remove('change-bg-color');
    whiteCircle.style.visibility = 'hidden';
});
