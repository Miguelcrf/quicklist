const form = document.querySelector('form');
const itemAdd = document.getElementById('itemAdd');
const list = document.querySelector('.items-list');
const alertBox = document.querySelector('.alert');

itemAdd.addEventListener('input', () => {
    alertBox.style.display = 'none';
    console.log(itemAdd.value);
})

form.onsubmit = function(event){
    event.preventDefault();
    console.log(`item adicionado: ${itemAdd.value}`);
    if(itemAdd.value != ''){
    const newItem = document.createElement('li');
    newItem.classList.add('item');
    newItem.innerHTML = `<input type="checkbox"> <p class="title-added"> ${itemAdd.value} </p> <i class="fas fa-trash delete-icon"></i>`;
    list.appendChild(newItem);
    itemAdd.value = '';
    }
    else{
        alert('Por favor, insira um item na lista antes de adicionar.');
    }

}
list.addEventListener('click', function(event){
        if(event.target.classList.contains('delete-icon')){
            console.log("oi");
            const itemDeleted = event.target.closest('.item');
            itemDeleted.remove();
            alertBox.style.display = 'flex';
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 2000);
        }
        
    });

alertBox.addEventListener('click', function(event){
        if(event.target.classList.contains('close-alert')){
            alertBox.style.display = 'none';
        }
});

