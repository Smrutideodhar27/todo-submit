const cl=console.log;

const formtodocontrol= document.getElementById('formTodo');
const todoItemscontrol= document.getElementById('todoItems');
const submitbtn= document.getElementById('submitbtn');
const updatebtn= document.getElementById('updatebtn');
const todoList=document.getElementById('todoList');

let todosArr =[
      {
        id : 11,
        todoItem: "Angular",
    },
    {
        id : 12,
        todoItem: "JavaScript"
    },
    {
        id : 13,
        todoItem: "TypeScript"
    },
    {
        id : 14,
        todoItem: "HTML"
    },
    {
        id : 15,
        todoItem: "CSS"
    },
    {
        id : 16,
        todoItem: "Bootstrap"
    },
    {
        id : 17,
        todoItem: "React"
    },
    {
        id : 18,
        todoItem: "Node.js"
    },
    {
        id : 19,
        todoItem: "MongoDB"
    },
    {
        id : 20,
        todoItem: "Express.js"
    }
];

function createli(arr){
    let result="";
    arr.forEach((tod) =>{
        result +=`<li class="list-group-item d-flex justify-content-between">
        <strong>${tod.todoItem}</strong>
        <div>
              <button class="btn btn-primary btn-sm" data-id="${tod.id}" onclick="onEdit(this)">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm" data-id="${tod.id}" onclick="onRemove(this)">
                        Remove
                    </button>
        </div>
        </li>`
    })
    todoList.innerHTML=result;
}
createli(todosArr);

function onhandler(eve){
    eve.preventDefault()
    let todoObj={
        id : Date.now(),
        todoItem : todoItemscontrol.value,
    }

todosArr.unshift(todoObj);

let li = document.createElement('li');

li.className = "list-group-item d-flex justify-content-between";

li.innerHTML = `
    <strong>${todoObj.todoItem}</strong>

    <div>
        <button class="btn btn-primary btn-sm"
            data-id="${todoObj.id}" onclick="onEdit(this)">
            Edit
        </button>

        <button class="btn btn-danger btn-sm"
            data-id="${todoObj.id}" onclick="onRemove(this)">
            Remove
        </button>
    </div>
`;

todoList.prepend(li);

    formtodocontrol.reset();
}

function onEdit(t){
    let edit_Id = t.getAttribute('data-id')
    let edit_obj = todosArr.find(t => t.id ==edit_Id);
    if(! edit_obj) return
    todoItemscontrol.value = edit_obj.todoItem;

    formtodocontrol.setAttribute('edit_Id',edit_Id)
    submitbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
}

function onupdatehandler() {
    let update_Id = formtodocontrol.getAttribute('edit_Id');

    let update_Obj = {
        id: update_Id,
        todoItem: todoItemscontrol.value,
    };

    let getindex = todosArr.findIndex(t => t.id == update_Id);

    if (getindex === -1) return;

    todosArr.splice(getindex, 1);
    todosArr.unshift(update_Obj);

    createli(todosArr);

    formtodocontrol.reset();

    formtodocontrol.removeAttribute('edit_Id');

    submitbtn.classList.remove('d-none');
    updatebtn.classList.add('d-none');
}
function onRemove(event){
    let  getconfirm = confirm('Are you sure ?')
    if(getconfirm){
        let remove_Id = event.getAttribute('data-id');
        let removeindex = todosArr.findIndex(v => v.id == remove_Id);
        todosArr.splice(removeindex, 1);
        createli(todosArr);
    }
}

formtodocontrol.addEventListener('submit', onhandler)
updatebtn.addEventListener('click', onupdatehandler)
