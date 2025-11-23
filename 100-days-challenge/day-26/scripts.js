const buttons = document.querySelectorAll('[id^="button"]');
const modals = document.querySelectorAll('[id^="modal"]');

function handleButtonClick(currentIndex, nextIndex) {
    buttons[currentIndex].style.pointerEvents = 'none';
    buttons[nextIndex].style.pointerEvents = 'auto';
    modals[currentIndex].classList.remove('modal-hidden', 'modal-show');
    modals[currentIndex].classList.add('modal-hidden-out');

    setTimeout(() => {
        modals[currentIndex].classList.add('modal-hidden');
        modals[currentIndex].classList.remove('modal-hidden-out');
        modals[nextIndex].classList.add('modal-show');
    }, 600);
}

buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const nextIndex = (index + 1) % buttons.length;
        handleButtonClick(index, nextIndex);
    });
});
