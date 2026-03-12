function addProduct(){

let products = JSON.parse(localStorage.getItem("products")) || [];

let newProduct={

id:Date.now(),

name:document.getElementById("name").value,

price:document.getElementById("price").value,

image:document.getElementById("image").value,

category:document.getElementById("category").value

};

products.push(newProduct);

localStorage.setItem("products",JSON.stringify(products));

alert("Product added");

}