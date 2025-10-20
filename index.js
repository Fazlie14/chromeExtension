
let myLeads = []

const inputEl = document.getElementById("input-El")
const saveBtn = document.getElementById("input-Btn")
const ulEl = document.getElementById("ul-El")
const buyEl = document.getElementById("buy-El")
const deleteBtn = document.getElementById("deleteBtn")

//localStorage.setItem("myName", "Fazlie Said")

const leadStorage = JSON.parse(localStorage.getItem("myLeads"))


if(leadStorage){
  myLeads = leadStorage
  renderLeads()
  
}

function renderLeads(){
  let listItems = ""

for(let i = 0; i < myLeads.length; i++){

  
  listItems += `
  <li>
    <a href='${myLeads[i]}' target='_blank'>
        ${myLeads[i]}
    </a>
  </li>`

  /*const li =  document.createElement("li")
  li.textContent = myLeads[i]
  ulEl.append(li)*/
}

ulEl.innerHTML = listItems


}


deleteBtn.addEventListener("dblclick", () =>{
    localStorage.clear()
    myLeads = []
    renderLeads()



})


saveBtn.addEventListener("click", function(){

  myLeads.push(inputEl.value);
    inputEl.value = ""

     localStorage.setItem("myLeads",JSON.stringify(myLeads))
    renderLeads()
 
 

  console.log(localStorage.getItem("myLeads"))
  



});







