const button = document.getElementById('button');
const circle = document.getElementById('circle');
const circleBorder = document.getElementById('circleBorder');
const send = document.getElementById('send');
const mail = document.getElementById('mail');
const check = document.getElementById('check');

button.addEventListener('click', function() {
    if (button.textContent === 'RESET') {
        button.textContent = 'SEND MAIL';
        check.classList.remove('show-check');
    }
    circle.classList.toggle('desaparecer-circle');
    circleBorder.classList.toggle('desaparecer-border');
    send.classList.toggle('send-mail');
    mail.classList.toggle('change-mail-color');

    if (circle.classList.contains('desaparecer-circle')) {
        button.textContent = 'SENDING...';
        button.style.pointerEvents = 'none';

        setTimeout(() => {
            button.textContent = 'RESET';
            check.classList.add('show-check');
            button.style.pointerEvents = 'auto';
        }, 1400);
    }
});
