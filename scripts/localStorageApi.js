const localStorageApi = () => {
  const number = Math.ceil(Math.random(10) * 100);
  //   console.log(number);
  // set local storage value
  //   const names = ["Akash", "kamal", "jamal"];
  localStorage.setItem("number", number);
  //   localStorage.setItem("Name", "Akash");
  //   localStorage.setItem("Names Array", names);
};
localStorageApi();

// we cannot store array and objects in the localstorage
// local storage only stores string and primitive value
// to do this we need convert the array or object to string first

const storeObjectToLS = () => {
  const mobile = { name: "iphone", price: 2000, color: "black", isNew: true };
  const mobileString = JSON.stringify(mobile);
  localStorage.setItem("Mobile", mobileString);
};

// same goes for array
const arrayToString = () => {
  const names = ["Nirjhor", "Akash"];
  const namesArrayString = JSON.stringify(names);
  localStorage.setItem("Names", namesArrayString);
};

// now get the value from local storage
const getValueFromLS = () => {
  // names Array part
  const namesArray = localStorage.getItem("Names");
  const namesArrayStringtoObject = JSON.parse(namesArray);

  // get mobile object part
  const product = localStorage.getItem("Mobile");
  //   console.log(product);
  const convertProduct = JSON.parse(product);

  // get the number
  const savedNumberLS = localStorage.getItem("number");

  console.log(
    ` First Name: ${namesArrayStringtoObject[0]} 
    \n Last name: ${namesArrayStringtoObject[1]} 
    \n Mobile Name : ${convertProduct.name} 
    \n Mobile price: ${convertProduct.price} 
    \n NewPhone ? : ${convertProduct.isNew === true ? "Yes" : "not at all"} 
    \n Number : ${savedNumberLS}`,
  );
};
