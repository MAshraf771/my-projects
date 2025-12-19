document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector("input");
  const addBtn = document.querySelector(".add-Task-btn");
  const container = document.querySelector(".item");
  let task = JSON.parse(localStorage.getItem("data")) || [];
  task.forEach((item) => randerData(item));

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      inputData();
    }
  }) ||
    addBtn.addEventListener("click", () => {
      inputData();
    });

  function inputData() {
    let inputData = input.value.trim();
    if (inputData === "") return;
    const newTask = {
      id: new Date(),
      text: inputData,
      isCompleted: false,
    };
    task.push(newTask);
    randerData(newTask);
    saveToLocalStorage();

    input.value = "";
  }
  function randerData(data) {
    let li = document.createElement("li");

    if (data.isCompleted) li.classList.add("completed");
    li.innerHTML = `<span>${data.text}</span>  <button class="removeBtn">delete</button> `;
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      data.isCompleted = !data.isCompleted;
      li.classList.toggle("completed");
      saveToLocalStorage();
    });
    li.querySelector("button").addEventListener("click", (e) => {
      task = task.filter((i) => i.id !== data.id);
      li.remove();
      saveToLocalStorage();
    });
    container.append(li);
  }
  function saveToLocalStorage() {
    localStorage.setItem("data", JSON.stringify(task));
  }
});
