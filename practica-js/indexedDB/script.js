"use strict";

const addButton = document.querySelector('.add-button');
const delButton = document.querySelector('.del-button');
const editButton = document.querySelector('.edit-button');
const showButton = document.querySelector('.show-button');
const editInput = document.getElementById('edit');
const addInput = document.getElementById('add');
const delInput = document.getElementById('delete');
const editNumber = document.getElementById('number-edit');
const alertDiv = document.querySelector('.alert');

function createObj(parts) {
    let obj = {};
    parts.forEach(function(pair) {
        let [key, value] = pair.split(':'); 
        obj[key] = value.replace(/'/g, ''); 
    });
    return obj;
};

function alertWarning() {
    let icon = '<span class="material-icons icon-del">priority_high</span>';
    alertDiv.classList.add('warning');
    alertDiv.classList.add('show-alert');
    alertDiv.innerHTML = 'Falta el caracter ":" para crear un objeto' + icon;
    setTimeout(function() {
        alertDiv.classList.remove('show-alert');
    },3000);
}

addButton.addEventListener('click', function() { 
    if (addInput.value.includes(':')) {
        let parts = addInput.value.split(','); 
        let obj = createObj(parts);
        agregarObjeto(obj);
    } else {
        alertWarning();
    };
});

editButton.addEventListener('click', function() { 
    if (editInput.value.includes(':') && editNumber.value) {
        let parts = editInput.value.split(','); 
        let keyObj = parseInt(editNumber.value);
        let obj = createObj(parts);
        modificarObjeto(keyObj, obj);
    } else if (editNumber.value) {
        alertWarning();
    };
});

delButton.addEventListener('click', function() { 
    if (delInput.value) {
        let keyObj = parseInt(delInput.value);
        eliminarObjeto(keyObj);
    }
});

showButton.addEventListener('click', function() { 
    leerObjetos();
});

const IDBRequest = indexedDB.open('kuro',1);

IDBRequest.addEventListener('upgradeneeded', function() {
    const db = IDBRequest.result;
    db.createObjectStore('nombres', {
        autoIncrement: true
    });
});

IDBRequest.addEventListener('success', function() {
    console.log('Se comunico con la base de datos correctamente');
});

IDBRequest.addEventListener('error', function() {
    console.log('No se pudo comunicar con la base de datos');
});

const agregarObjeto = objeto => {
    const IDBData = getIDBData('readwrite','Objeto agregado correctamente');
    IDBData.add(objeto);
};

const leerObjetos = () => {
    const IDBData = getIDBData('readonly','Todos los datos fueron leidos');
    const cursor = IDBData.openCursor();
    cursor.addEventListener('success', function() {
        if (cursor.result) {
            console.log(cursor.result.value);
            cursor.result.continue();
        };
    });
};

const modificarObjeto = (key, objeto) => {
    const IDBData = getIDBData('readwrite', 'Objeto modificado correctamente');
    IDBData.put(objeto, key);
};

const eliminarObjeto = key => {
    const db = IDBRequest.result;
    const IDBtransaction = db.transaction('nombres', 'readwrite');
    const objectStore = IDBtransaction.objectStore('nombres');
    let stateKeyDelete = objectStore.get(key);
    stateKeyDelete.onsuccess = function(event) {
        let icon;
        let valor = event.target.result;
        if (valor !== undefined) {
            IDBtransaction.addEventListener('complete', function() {
                icon = '<span class="material-icons icon-del">delete</span>';
                alertDiv.classList.remove('warning');
                alertDiv.classList.add('show-alert');
                alertDiv.innerHTML = 'Objeto eliminado correctamente' + icon;
            });
            objectStore.delete(key);
        } else {
            icon = '<span class="material-icons icon-del">warning</span>';
            alertDiv.classList.add('show-alert');
            alertDiv.classList.add('warning');
            alertDiv.innerHTML = 'La clave no existe en el objectStore' + icon;
        }
        setTimeout(function() {
            alertDiv.classList.remove('show-alert');
        },3000);
    };
};

const getIDBData = (mode, msg) => {
    const db = IDBRequest.result;
    const IDBtransaction = db.transaction('nombres', mode);
    const objectStore = IDBtransaction.objectStore('nombres');
    alertDiv.classList.remove('warning');
    IDBtransaction.addEventListener('complete', function() {
        let icon;
        if (msg.includes('modificado')) {
            icon = '<span class="material-icons icon-edit">check_circle</span>';
        } else if (msg.includes('agregado')) {
            icon = '<span class="material-icons icon-add">add_task</span>';
        } else if (msg.includes('eliminado')) {
            icon = '<span class="material-icons icon-del">delete</span>';
        } else {
            icon = '<span class="material-icons icon-show">list_alt</span>';
        }
        alertDiv.classList.add('show-alert');
        alertDiv.innerHTML = msg + icon;
    });
    setTimeout(function() {
        document.querySelector('.show-alert').classList.remove('show-alert');
    },3000);
    return objectStore;
};

document.querySelectorAll('.control-container').forEach(function(container) {
    container.addEventListener('submit', function(event) {
        event.preventDefault(); 
    });
});