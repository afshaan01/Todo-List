const inputbox=document.getElementById("inputbox")
const addbtn=document.getElementById("addbtn")
const todolist=document.getElementById("todolist")

let editTodo = null;

const addtodo = ()=>{
   const inputtext = inputbox.value.trim();
   if (inputtext.length<=0){
    alert("you must write something");
    return false
   }

    if (addbtn.value === "Edit"){
        editTodo.target.previousElementSibling.innerHTML=inputtext;
          editLocalTodos(editTodo.oldValue); 
        // editLocalTodos(inputtext);
        addbtn.value = "Add";
        inputbox.value="";
    }

    else{

   // creating p and li tag
   const li = document.createElement("li");
   const p = document.createElement("p");
   p.innerHTML=inputtext
   li.appendChild(p);

   
   // creating edit btn

   const editbtn = document.createElement("button")
   editbtn.innerText="Edit";
   editbtn.classList.add("btn","editbtn");
   li.appendChild(editbtn);


    // creating delete btn
   const deletebtn= document.createElement("button");
   deletebtn.innerText="Remove";
   deletebtn.classList.add("btn","deletebtn");
   li.appendChild(deletebtn);



 // li bana diye lekin usko ul mein bhi to daalna padega na 
   todolist.appendChild(li);
   inputbox.value = "";

   saveLocalTodos(inputtext);
    }
}

const updatetodo = (e) =>{
    // console.log(e.target.innerHTML)
    if (e.target.innerHTML === "Remove"){
        // console.log(e.target.parentElement);
        todolist.removeChild(e.target.parentElement)
        deleteLocalTodos(e.taeget.parentElement);
    }

   

    if (e.target.innerHTML === "Edit"){
        inputbox.value = e.target.previousElementSibling.innerHTML;
        inputbox.focus();
        addbtn.value = "Edit";
        editTodo = e;
        editTodo.oldValue = e.target.previousElementSibling.innerHTML;
    }

}


const saveLocalTodos=(todo) =>{
    let todos;
    if (localStorage.getItem("todos") === null){
        todos=[];
    }
    else {
           todos=JSON.parse(localStorage.getItem("todos"));

    }
 
    todos.push(todo);
    localStorage.setItem("todos",JSON.stringify(todos));
    console.log(todos);

}

const getLocalTodos = ()=>{
    let todos;
    if (localStorage.getItem("todos") === null){
        todos = [];
    }
    else{
        todos=JSON.parse(localStorage.getItem("todos"));
        todos.forEach(todo =>{
             // creating p and li tag
   const li = document.createElement("li");
   const p = document.createElement("p");
   p.innerHTML=todo;
   li.appendChild(p);

   
   // creating edit btn

   const editbtn = document.createElement("button")
   editbtn.innerText="Edit";
   editbtn.classList.add("btn","editbtn");
   li.appendChild(editbtn);


    // creating delete btn
   const deletebtn= document.createElement("button");
   deletebtn.innerText="Remove";
   deletebtn.classList.add("btn","deletebtn");
   li.appendChild(deletebtn);



 // li bana diye lekin usko ul mein bhi to daalna padega na 
   todolist.appendChild(li);

        })
    }

}


const deleteLocalTodos = (todo) =>{
    let todos;
    if (localStorage.getItem("todos") === null){
        todos= [];
    }
    else{
        todos=JSON.parse(localStorage.getItem("todos"));
    }

    let todoText = todo.children[0].innerHTML;
    let todoIndex = todos.indexOf(todoText);
    todos.splice(todoIndex,1);
    localStorage.setItem("todos",JSON.stringify(todos));

    console.log(todoIndex)
    // console.log(todoText.children[0].innerHTML)

}

const editLocalTodos = (todo) =>{
    let todos = JSON.parse(localStorage.getItem("todos"));
    let todoIndex = todos.indexOf(todo);
    todos[todoIndex] = inputbox.value;
    localStorage.setItem("todos",JSON.stringify(todos));

}

document.addEventListener('DOMContentLoaded',getLocalTodos)

addbtn.addEventListener('click',addtodo);
todolist.addEventListener('click',updatetodo);