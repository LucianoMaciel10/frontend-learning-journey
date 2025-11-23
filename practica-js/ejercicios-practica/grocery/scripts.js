const displayAlert = document.querySelector('.alert');
const form = document.querySelector('.grocery-form');
const grocery = document.getElementById('grocery');
const submitBtn = document.querySelector('.submit-btn');
const list = document.querySelector('.grocery-list');
const container = document.querySelector('.grocery-container');

let editElement;
let editFlag = false;
let editId = "";

function getLocalStorage() {
    return localStorage.getItem('list') 
            ? JSON.parse(localStorage.getItem('list'))
            : [];
};

function addToLocalStorage(id, value) {
    const grocery = {id, value};
    let items = getLocalStorage();
    items.push(grocery);
    localStorage.setItem('list', JSON.stringify(items));
};   

function removeToLocalStorage(id) {
    let items = getLocalStorage();
    items = items.filter(item => item.id !== id);
    localStorage.setItem('list', JSON.stringify(items));
};

function editLocalStorage(id, value) {
    let items = getLocalStorage();
    items = items.map(function(item) {
        if (item.id === id) {
            item.value = value;
        }
        return item;
    });
    localStorage.setItem('list', JSON.stringify(items));
};

function setBackToDefault() {
    grocery.value = "";
    editFlag = false;
    editId = "";
    submitBtn.textContent = 'submit';
};

function buildElement(value) {
    return `<p class="title">${value}</p>
  <div class="btn-container">
    <button class="edit-btn" title="Edit">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
        <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
        <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
      </svg>
    </button>
    <button class="delete-btn" title="Delete">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
      </svg>
    </button>
  </div>`;
};

function deleteItem(e) {
    const element = e.currentTarget.parentElement.parentElement;
    list.removeChild(element);
    const id = element.dataset.id;
    if(list.children.length === 0) {
        clearBtn.classList.remove('show-btn')
    };          
    displayAlert.innerHTML = '<p class="red-alert dissappear">item removed</p>'
    removeToLocalStorage(id);
    if (JSON.parse(localStorage.getItem('list')).length === 0) {
        localStorage.removeItem('list');
    };
    setBackToDefault();
};

function editItem(e) {
    const element = e.currentTarget.parentElement.parentElement;
    editElement = e.currentTarget.parentElement.previousElementSibling;
    grocery.value = editElement.textContent;
    submitBtn.textContent = 'edit';
    editId = element.dataset.id;
    editFlag = true;
}

const clearBtn = document.querySelector('.clear-btn');
clearBtn.addEventListener('click', function() {
    list.innerHTML = '';
    displayAlert.innerHTML = '<p class="red-alert dissappear">empty list</p>'
    clearBtn.classList.remove('show-btn');
    localStorage.removeItem('list');
    setBackToDefault();
});

submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (grocery.value && !editFlag) {
        const id = new Date().getTime().toString();
        createListItem(id, grocery.value);

        displayAlert.innerHTML = '<p class="green-alert dissappear">item added to the list</p>'
        addToLocalStorage(id, grocery.value);
        setBackToDefault();
    } else if (grocery.value && editFlag) {
        editElement.innerHTML = grocery.value;
        displayAlert.innerHTML = '<p class="green-alert dissappear">value changed</p>'
        editLocalStorage(editId, grocery.value);
        setBackToDefault();
    } else {
        displayAlert.innerHTML = '<p class="red-alert dissappear">please enter value</p>'
    }
});

window.addEventListener('DOMContentLoaded', function() {
    let items = getLocalStorage();
    if (items.length > 0) {
        items.forEach(item => {
            createListItem(item.id, item.value);
        });
    };
});

function createListItem (id, value) {
    clearBtn.classList.add('show-btn');
    const newElement = document.createElement('article');
    newElement.classList.add('grocery-item');
    const attr = document.createAttribute('data-id');
    attr.value = id;
    newElement.setAttributeNode(attr);
    newElement.innerHTML = buildElement(value);
    list.appendChild(newElement);
        
    const deleteBtn = newElement.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', deleteItem);

    const editBtn = newElement.querySelector('.edit-btn');
    editBtn.addEventListener('click', editItem);
};