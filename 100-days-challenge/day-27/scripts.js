const searchData = document.getElementById('searchData');

const input = document.getElementById('input');

const listItems = document.querySelectorAll('.list-item');

input.addEventListener('input', function() {
    let text = this.value;
    
    if (input.value == '') {
        searchData.style.visibility = "hidden";
    } else {
        listItems[0].innerHTML = "<strong>" + text + "</strong>";
        listItems[1].innerHTML = "Veritatis et <strong>" + text + "</strong>";
        listItems[2].innerHTML = "ut aliquid ex <strong>" + text + "</strong> ex vero eos";
        if (!/\S/.test(input.value)) {
            listItems[0].style.display = "none";
        } else {
            listItems[0].style.display = "block";
        }
        searchData.style.visibility = "visible";
    }
});