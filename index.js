let myLeads = [];

const inputEl = document.getElementById("input-El");
const saveBtn = document.getElementById("input-Btn");
const ulEl = document.getElementById("ul-El");
const buyEl = document.getElementById("buy-El");
const deleteBtn = document.getElementById("deleteBtn");
const saveTabEl = document.getElementById("saveTab-El");

//localStorage.setItem("myName", "Fazlie Said")

const leadStorage = JSON.parse(localStorage.getItem("myLeads"));

if (leadStorage) {
  myLeads = leadStorage;
  render(myLeads);
}

saveTabEl.addEventListener("click", () => {
  browser.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    console.log(myLeads);
    render(myLeads);
  });
});

function render(leads) {
  let listItems = "";

  for (let i = 0; i < leads.length; i++) {
    listItems += `
  <li>
    <a href='${leads[i]}' target='_blank'>
        ${leads[i]}
    </a>
  </li>`;

    /*const li =  document.createElement("li")
  li.textContent = myLeads[i]
  ulEl.append(li)*/
  }

  ulEl.innerHTML = listItems;
}

deleteBtn.addEventListener("dblclick", () => {
  localStorage.clear();
  myLeads = [];
  render(myLeads);
});

saveBtn.addEventListener("click", function () {
  myLeads.push(inputEl.value);
  inputEl.value = "";

  localStorage.setItem("myLeads", JSON.stringify(myLeads));
  render(myLeads);
});
