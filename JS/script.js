let list = JSON.parse(localStorage.getItem("list")) || [];
let ul_list = document.querySelector(".ul");
let currentname;

function showlist(e, i) {
  let li = document.createElement("li");
  let delbtn = document.createElement("button");
  delbtn.className = "delbtn";
  let edit = document.createElement("button");
  edit.className = "edit";
  edit.style.height = "35px";
  edit.style.width = "35px";
  let btnContainer = document.createElement("div");
  btnContainer.className = "btncontainer";
  edit.className = "fa-regular fa-pen-to-square";
  delbtn.innerHTML = "X";
  li.innerHTML = e.tasks + " (Due :" + e.deadline + ")";

  if (list[i].complete == true) {
    li.classList.add("completed");
  }

  btnContainer.appendChild(edit);
  btnContainer.appendChild(delbtn);

  li.appendChild(btnContainer);

  edit.addEventListener("click", (e) => {
    e.stopPropagation();
    let t = prompt("Enter task", e.tasks);
    if (t === null || t.trim() === "") {
      return;
    }
    e.tasks = t;
    updatestorage();
    list_name(currentname);
  });
  delbtn.addEventListener("click", (e) => {
    e.stopPropagation();
    list.splice(i, 1);
    updatestorage();
    list_name(currentname);
  });

  li.onclick = () => {
    list[i].complete = !list[i].complete;
    updatestorage();
    list_name(currentname);
  };
  ul_list.appendChild(li);
}

let count_taskleft

function list_name(listname) {
  count_taskleft=0
  currentname = listname;
  showcolor(listname)
  ul_list.innerHTML = "";
  list.forEach((e, i) => {
    if (listname == "Today") {
      if(e.complete==false){
        count_taskleft++
      }
      showlist(e, i);
    } else if (listname == "Completed") {
      if(e.complete==false){
          count_taskleft++
        }
      if (e.complete == true) {
        showlist(e, i);
      }
    } else if (listname == "Pending") {
      if (e.complete == false) {
        count_taskleft++
        showlist(e, i);
      }
    }
  });
  document.querySelector(".pending").innerHTML="Task Pending : "+count_taskleft;
}

function showcolor(listname){
  let btn=document.querySelectorAll(".btn")
  btn.forEach(btn=>{
    btn.classList.remove("active")
  })

  if(listname==="Today"){
    document.querySelector(".today-btn").classList.add("active")
  }
  else if(listname==="Completed"){
    document.querySelector(".completed-btn").classList.add("active")
  }
  else if(listname==="Pending"){
    document.querySelector(".pending-btn").classList.add("active")
  }
}

document.querySelector(".add-btn").addEventListener("click", () => {
  let value = document.querySelector(".input").value;
  let date = document.querySelector(".date").value;
  if (value.trim() == "") {
    alert("Please enter a task");
    return;
  }
  if (date.trim() == "") {
    alert("Please choose due date");
    return;
  }
  list.push({ tasks: value, deadline: date, complete: false });
  document.querySelector(".input").value = "";
  document.querySelector(".date").value = "";
  updatestorage();
  list_name(currentname);
});

function updatestorage() {
  localStorage.setItem("list", JSON.stringify(list));
}

window.onload = () => list_name("Today");
