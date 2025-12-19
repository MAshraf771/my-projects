document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.querySelector(".name-input");
  const PriceInput = document.querySelector(".price-input");
  const addBtn = document.querySelector(".add-Task-btn");
  const container = document.querySelector(".product-sec");
  const productContainer = document.querySelector(".product-list");
  const cartTotal = document.querySelector(".cart-total");
  const emptyMess = document.querySelector(".empty-p");
  const totalPri = document.querySelector(".total-price");
  const cartEmp = document.querySelector(".my-cart");
  const checkOutBtn = document.querySelector(".checkbtn");

  let task = JSON.parse(localStorage.getItem("productItem")) || [];
  let myProduct = JSON.parse(localStorage.getItem("product")) || [];
  myProduct.forEach((item) => renderCart(item));
  task.forEach((item) => randerData(item));

  addBtn.addEventListener("click", () => {
    inputData();
  });

  function inputData() {
    let nameValue = nameInput.value.trim();
    let priceValue = PriceInput.value;
    if (nameValue === "") return;
    const newTask = {
      id: new Date(),
      name: nameValue,
      price: priceValue,
    };
    task.push(newTask);
    randerData(newTask);
    saveToLocalStorage();

    nameInput.value = "";
    PriceInput.value = 0;
  }
  function randerData(data) {
    checkOut(task, cartEmp);

    let div = document.createElement("div");
    div.classList.add("item");
    div.innerHTML = `<span>${data.name} - $${data.price}</span>
                                <div>
                                <button class="deleteBtn">delete</button>

            <button class="addCartBtn">by product</button>
            </div> `;

    div.addEventListener("click", (e) => {
      if (e.target.className === "addCartBtn") {
        let newData = {
          id: new Date(),
          name: data.name,
          price: data.price,
          isCompleted: false,
        };
        myProduct.push(newData);
        renderCart(newData);
        checkOut(myProduct, emptyMess);

        saveMyProduct();
        saveToLocalStorage();
      } else if (e.target.className === "deleteBtn") {
        task = task.filter((i) => i.id !== data.id);

        div.remove();
        checkOut(task, cartEmp);

        saveToLocalStorage();
      } else {
        console.log("hi");
      }
    });
    container.append(div);
  }
  function saveToLocalStorage() {
    localStorage.setItem("productItem", JSON.stringify(task));
  }
  function saveMyProduct() {
    localStorage.setItem("product", JSON.stringify(myProduct));
  }

  function renderCart(product) {
    let div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `<span>${product.name} - $${product.price}</span>
                            <button class="deleteBtn">delete</button>
     `;

    div.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;

      saveMyProduct();
    });
    div.querySelector("button").addEventListener("click", (e) => {
      myProduct = myProduct.filter((i) => i.id !== product.id);

      div.remove();
      saveMyProduct();
      checkOut(myProduct, emptyMess);
    });
    productContainer.append(div);
    saveToLocalStorage();
  }

  function checkOut(product, mess) {
    let totalPrice = 0;

    if (product.length > 0) {
      mess.classList.add("hidden");
      mess.classList.add("hidden");
      product.forEach((e) => {
        if (e.hasOwnProperty("isCompleted")) {
          cartTotal.classList.remove("hidden");
        }
      });

      product.forEach((item, idex) => {
        item.price = Number(item.price);
        if (item.hasOwnProperty("isCompleted")) {
          totalPrice += item.price;
          totalPri.textContent = `$${totalPrice.toFixed(2)}`;
        }
      });
    } else {
      mess.classList.remove("hidden");
      cartTotal.classList.add("hidden");

      mess.classList.remove("hidden");
    }
  }
  checkOut(myProduct, emptyMess);
  checkOut(task, cartEmp);

  checkOutBtn.addEventListener("click", () => {
    let conform = confirm("product well be deleted");
    if (conform === true) {
      localStorage.removeItem("product");
      window.location.reload();
    }
  });
});
