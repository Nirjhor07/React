// add product when btn clicked
const addProduct = () => {
  //   console.log("product added");

  // get the prodct name
  const productName = document.getElementById("product").value;
  const productQuantity = document.getElementById("Quantity");
  const Quantity = parseInt(productQuantity.value);
  //   console.log(productName, productQuantity);
  displayProducts(productName, Quantity);
  setTheCart(productName, Quantity);
};

const getCart = () => {
  let card = {};
  //   console.log(card);

  //get the item from local storage
  const item = localStorage.getItem("cart");

  if (item) {
    const objectItem = JSON.parse(item);
    card = objectItem;
  }
  return card;
};
// set the object to the local storage
const setTheCart = (product, Quantity) => {
  const card = getCart();
  if (card[product]) {
    card[product] = card[product] + Quantity;
  } else {
    card[product] = Quantity;
  }

  //   console.log("cart", card);
  // set the value to local storage
  const cardJson = JSON.stringify(card);
  localStorage.setItem("cart", cardJson);
};

// display product to ui
const displayProducts = (product, Quantity) => {
  //display function validate

  // get the parent class
  const ul = document.getElementById("products-container");
  // create a new product li
  const li = document.createElement("li");
  li.innerHTML = `
  ${product}: ${Quantity}
  `;
  // append
  ul.appendChild(li);
};

// displayProducts();

// displayProductsFromLs

const displayProductsFromLs = () => {
  const card = getCart();
  for (product in card) {
    const Quantity = card[product];
    console.log(product, Quantity);
    displayProducts(product, Quantity);
  }
};
displayProductsFromLs();
