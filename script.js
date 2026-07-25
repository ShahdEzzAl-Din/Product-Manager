let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productQuantity = document.getElementById("productQuantity");
let saveBtn = document.getElementById("saveBtn");
let message = document.getElementById("message");
let productList = document.getElementById("productList");

let products = [];
let editIndex = null;
let savedProducts = localStorage.getItem("store");

if(savedProducts !== null) {
    products = JSON.parse(savedProducts);
}

function saveToLocalStorage(){
    localStorage.setItem("store", JSON.stringify(products));
}

function displayProducts() {
    productList.innerHTML="";
    
    products.forEach(function(item, index){
         productList.innerHTML += `
         <div class="product-card">
           <h3>Name: ${item.name}</h3>
           <p>Price: ${item.price}</p>
           <p>Quantity: ${item.quantity}</p>
           <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
           <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
         </div>
     `;
  });
}

saveBtn.addEventListener("click", function() {
    let newProduct = {
        name: productName.value,
        price: productPrice.value,
        quantity: productQuantity.value
    };

    if(editIndex === null) {
       products.push(newProduct);
       message.textContent = "Product Add Successfully";
    } else {
        products[editIndex] = newProduct;
        editIndex = null;
        saveBtn.textContent = "save Product";
        message.textContent = "product Updated Successfully";
    }

    saveToLocalStorage()
    displayProducts() 

    productName.value = "";
    productPrice.value = "";
    productQuantity.value = "";
});
function editProduct(index) {
    productName.value = products[index].name;
    productPrice.value = products[index].price;
    productQuantity.value = products[index].quantity;

    editIndex = index;
    saveBtn.textContent = "Update Product";
}

function deleteProduct(index) {
   products.splice(index,1);

    saveToLocalStorage()
    displayProducts() 

    message.textContent = "Product Deleted Successfully";
}
displayProducts();
