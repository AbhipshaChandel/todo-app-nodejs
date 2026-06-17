let list = JSON.parse(localStorage.getItem("list")) || [];
let ul_list = document.querySelector(".ul");

function showlist() {
  ul_list.innerHTML = "";
  list.forEach((e, i) => {
    let li = document.createElement("li");
    let delbtn = document.createElement("button");
    delbtn.innerHTML = "X";
    li.innerHTML = e.tasks + " (Due :" + e.deadline + ")";
    li.appendChild(delbtn);

    delbtn.addEventListener("click", () => {
      list.splice(i, 1);
      updatestorage();
      showlist();
    });
    ul_list.appendChild(li);
  });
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
  list.push({ tasks: value, deadline: date });
  document.querySelector(".input").value = "";
  document.querySelector(".date").value = "";
  updatestorage();
  showlist();
});

function updatestorage() {
  localStorage.setItem("list", JSON.stringify(list));
}

showlist();
