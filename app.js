const btn = document.getElementById("btn");
let items = JSON.parse(localStorage.getItem("list")) || [];

function renderList () {
  const list = document.getElementById("list");
  list.innerHTML = "";

  items.forEach((items, index) => {
    const p = document.createElement("p");
    const div = document.createElement("div");
    div.classList.add("content");
    p.textContent = items.text;
    div.appendChild(p);
    div.innerHTML += `
        <div class="icon">
          <i data-id="${index}" class='bx bx-trash trash'></i>
          <input type="checkbox" class="check" data-id="${index}" ${items.checked ? "checked" : ""}>
        </div>
      `;
    list.appendChild(div);
  });

  const trash = document.querySelectorAll(".trash");
  trash.forEach(btn => {
    btn.addEventListener("click", (e)=> {
      const id = e.target.getAttribute("data-id");
      items.splice(id, 1);
      localStorage.setItem("list", JSON.stringify(items));
      renderList();
    })
  })
const checks = document.querySelectorAll(".check");
checks.forEach(box => {
  box.addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-id");
    items[id].checked = e.target.checked;
    localStorage.setItem("list", JSON.stringify(items));
    renderList();
  })
})

}

renderList();

btn.addEventListener("click", () => {
  const input = document.getElementById("input").value.trim();

  if (input === "") {
    alert("Please enter a task");
  }

  items.push({
    text: input,
    checked: false
  });
  localStorage.setItem("list", JSON.stringify(items));
  renderList();

  document.getElementById("input").value = "";
});
