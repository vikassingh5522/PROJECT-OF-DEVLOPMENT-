//show real products
// show real popular product
// on click of product add button and it to cart 

var products =[
    {
    name:"Nike shoe ",
    color : "RED",
    headline : "sneaker running shoe",
    price : "15,500",
    Image : "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9vdHMlMjBzaG9lc3xlbnwwfHwwfHx8MA%3D%3D",
},
{
    name:"Footwear shoe",
    color : "yellow",
    headline : "sneaker running shoe",
    price : "1,800",
    Image : "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ym9vdHMlMjBzaG9lc3xlbnwwfHwwfHx8MA%3D%3D",
},

{
    name:"Fashion shoe ",
    color : "white",
    headline : "sneaker shoe",
    price : "2,500",
    Image : "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2hvZXN8ZW58MHx8MHx8fDA%3D",
},

{
    name:"Nick shoe ",
    color : "green",
    headline : "sneaker running shoe",
    price : "20,500",
    Image : "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2hvZXN8ZW58MHx8MHx8fDA%3D",
},

{
    name:"Nick shoe ",
    color : "white",
    headline : "sneaker running shoe",
    price : "13,500",
    Image : "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNob2VzfGVufDB8fDB8fHww",
},

{
    name:"Greece shoe ",
    color : "RED",
    headline : "sneaker running shoe",
    price : "20,400",
    Image : "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fHNob2VzfGVufDB8fDB8fHww",
},


];

var popular =[
    {
        name:"Greece shoe ",
        color : "blue",
        headline : " running shoe",
        price : "20,400",
        Image : "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hvZXN8ZW58MHx8MHx8fDA%3D",
    },
    {
        name:"Basketball shoes ",
        color : "white",
        headline : " running shoe",
        price : "20,400",
        Image : "https://plus.unsplash.com/premium_photo-1682125177822-63c27a3830ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2hvZXN8ZW58MHx8MHx8fDA%3D",
    },
    {
        name:"Greece shoe ",
        color : "white",
        headline : " running shoe",
        price : "20,600",
        Image : "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNob2VzfGVufDB8fDB8fHww",
    },
    {
        name:"Nike shoe ",
        color : "blue",
        headline : " running shoe",
        price : "25,400",
        Image : "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNob2VzfGVufDB8fDB8fHww",
    },
    

];

var cart = [];


function addproducts(){
    var clutter ="";
    products.forEach(function(products,index){
        clutter += `<div class="product w-fit rounded-xl p-2 bg-white">
        <div class="image w-[15rem] h-[0rem] bg-zinc-200 rounded-xl"></div>
      <img class="w-full h-full object-cover"src="${ products.Image}"/>

        <div class="data w-full px-2 py-5">
            <h1 class="font-semibold text-xl leading-none tracking-tight">${products.name}</h1>
            <div class="flex justify-between w-full items-center mt-2">
                <div class="w-1/2">
                    <h3 class="font-semibold opacity-20">${products.headline}</h3>
                    <h4 class="font-semibold mt-2">&#8377;${products.price}</h4>
                </div>
                <button class=" add-value="${index}" w-10 h-10 rounded-full shader text-yellow-400">
                <i data-value="${index}" class=" add ri-add-line"></i></button>
            </div>
        </div>
    </div>`;

    })
    document.querySelector(".products").innerHTML = clutter;
}

// function addpopularproducts(){

//     var clutter = "";
//     popular.forEach(function(product){
//        clutter +=`<div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
//        <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
//            <img class="w-full h-full object-cover"
//                src="${product.Image}"
//                alt="">
//        </div>
//        <div class="data py-2 w-full">
//            <h1 class="leading-none font-semibold">${product.name}</h1>
//            <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${product.headline}</h4>
//            <h4 class="mt-3 font-semibold text-zinc-500">&#8377;${products.price}</h4>
//        </div>
//    </div>`;
//     });
//     document.getElementById("populars").innerHTML =clutter;
// }

function addTocart(){
    document.querySelector(".products")
    .addEventListener("click", function(details){
        if(details.target.classlist.contains('add')){
         cart.push(products[details.target.dataset.index])
         console.log(cart);
            


         
        }
    });

}

function showcart(){
    document.querySelector(".carticon").addEventListener("click", function(){
          document.querySelector(".cartexpnd").style.display ="block";
    });
}










showcart();
addTocart();
// addpopularproducts();
addproducts();




