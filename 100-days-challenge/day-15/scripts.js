let fileImg = document.getElementById('fileImg');

let inputFileState = false;

let buttonComplete = false;

document.getElementById('file').addEventListener('change', function() {
    fileImg.textContent = '';
    let fileName = this.files[0].name;
    document.getElementById('fileName').textContent = fileName;
    inputFileState = true;
});

document.getElementById('button').addEventListener('click', function() {
    if (inputFileState && buttonComplete == false) {
        buttonComplete = true;
        document.getElementById('bordeContainerImg').style.borderColor = 'transparent';
        document.getElementById('file').type = 'text';
        document.getElementById('fileName').style.opacity = 0;
        document.getElementById('greenLine').classList.add('load-bar');
        fileImg.textContent = 'autorenew';
        fileImg.classList.add('load');
        this.textContent = 'Uploading...';

        setTimeout(function() {
            fileImg.textContent = 'check';
            fileImg.classList.add('show');
            fileImg.classList.remove('load');
            document.getElementById('button').textContent = 'Done';
        }, 4000);
    }
});