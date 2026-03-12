let products = JSON.parse(localStorage.getItem("products")) || [

{
id:1,
name:"Floral Lehenga",
price:5999,
category:"lehenga",
image:"https://images.unsplash.com/photo-1521335629791-ce4aec67dd53"
},

{
id:2,
name:"Silk Suit",
price:3499,
category:"suit",
image:"https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93"
},

{
id:3,
name:"Designer Blouse",
price:1499,
category:"blouse",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
}

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list){

let html="";

list.forEach(p=>{

html+=`

<div class="product">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addToCart(${p.id})">Add to Cart</button>

</div>

`;

});

document.getElementById("product-list").innerHTML=html;

}

displayProducts(products);


function addToCart(id){

let product=products.find(p=>p.id==id);

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

updateCart();

}

function updateCart(){

document.getElementById("cart-count").innerText=cart.length;

}

updateCart();


function searchProducts(){

let input=document.getElementById("search").value.toLowerCase();

let filtered=products.filter(p=>p.name.toLowerCase().includes(input));

displayProducts(filtered);

}

function filterProducts(category){

if(category=="all"){

displayProducts(products);

}else{

let filtered=products.filter(p=>p.category==category);

displayProducts(filtered);

}

}