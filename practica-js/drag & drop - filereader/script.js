const zona = document.querySelector('.zona');
const zonaCarga = document.querySelector('.zona-carga');
const resultado = document.querySelector('.resultado');
const text = document.querySelector('.text');

zona.addEventListener('dragover', function(e) {
    zona.classList.add('style-zona');
    e.preventDefault();
});

zona.addEventListener('dragleave', function(e) {
    zona.classList.remove('style-zona');
    e.preventDefault();
});

zona.addEventListener('drop', function(e) {
    e.preventDefault();
    zona.classList.remove('style-zona');
    cargarArchivo(e.dataTransfer.files[0]);
});

const cargarArchivo = ar => {
    const reader = new FileReader();
    const extension = ar.name.split('.')[ar.name.split('.').length -1];
    if (extension === 'png') {
        reader.readAsDataURL(ar);
        reader.addEventListener('load', function(e) {
            let url = URL.createObjectURL(ar);
            let img = document.createElement('img');
            img.setAttribute('src',url);
            resultado.appendChild(img);
        });
        resultado.textContent = '';
    } else if (extension === 'txt') {
        reader.readAsText(ar);
        reader.addEventListener('load', function(e) {
            resultado.textContent = e.currentTarget.result;
        });
        resultado.textContent = '';
    } else if (extension === 'mp4') {
        reader.readAsArrayBuffer(ar);
        reader.addEventListener('progress', e => {
            let carga = Math.round(e.loaded / ar.size * 100);
            zonaCarga.style.width = `${carga}%`;
        });
        reader.addEventListener('load', function(e) {
            let video = new Blob([new Uint8Array(e.currentTarget.result)], {type: 'video/mp4'});
            let url = URL.createObjectURL(video);
            let img = document.createElement('video');
            img.setAttribute('src', url);
            resultado.appendChild(img);
            img.play();
        });
        resultado.textContent = '';
    } else {
        resultado.textContent = 'Intenta con otro tipo de archivo como PNG, TXT o MP4'
    }
    text.textContent = ar.name;
};