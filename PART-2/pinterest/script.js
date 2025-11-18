var arr = [
    { name: "Petals of roses", image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Animals of town", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "the crowd of city", image: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=3872&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "fruits of planet", image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?q=80&w=3764&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "orange peeled", image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=3337&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "web design", image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "apple juice", image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "sunflower", image: "https://images.unsplash.com/photo-1595842765492-5611127d5f9e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "plant", image: "https://images.unsplash.com/photo-1535745014368-a38751aeb5d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MTB8MTEzMjU3MjR8fGVufDB8fHx8fA%3D%3D" },
    { name: "fish", image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=1912&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "sunflower", image: "https://images.unsplash.com/photo-1613539266483-da37686a72f6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MXxZU1hvcGRDLVdzSXx8ZW58MHx8fHx8" },
    { name: "leaf", image: "https://images.unsplash.com/photo-1603984973710-e915353b35fa?q=80&w=1635&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "tree", image: "https://images.unsplash.com/photo-1600375672973-3fb1067ef8b2?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "water", image: "https://images.unsplash.com/photo-1623556052909-603411f87867?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "dog", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZG9nfGVufDB8fDB8fHww" },
    { name: "cats", image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2F0fGVufDB8fDB8fHww" },
    { name: "cats", image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhdHxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "lion", image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxpb258ZW58MHx8MHx8fDA%3D" },
    { name: "wolf", image: "https://plus.unsplash.com/premium_photo-1661899053699-f49eb65ca6a3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29sZnxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "bird", image: "https://plus.unsplash.com/premium_photo-1664299180176-197d578e38c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm94fGVufDB8fDB8fHww" },
    { name: "elephant", image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2lsZGxpZmV8ZW58MHx8MHx8fDA%3D" },
    { name: "turtle", image: "https://images.unsplash.com/photo-1496196614460-48988a57fccf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    { name: "elephant", image: "https://images.unsplash.com/photo-1603483080228-04f2313d9f10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    { nmae: "rose", image: "https://images.unsplash.com/photo-1547617774-2eb320ad93f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJvc2V8ZW58MHx8MHx8fDA%3D ", },
    { name: "see", image: "https://images.unsplash.com/photo-1599854320145-1c0b73e5bb35?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNlZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {name: "car", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {name: "car", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
    },
    { name: "turtle", image: "https://images.unsplash.com/photo-1496196614460-48988a57fccf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    { name: "turtle", image: "https://images.unsplash.com/photo-1496196614460-48988a57fccf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    { name: "elephant", image: "https://images.unsplash.com/photo-1603483080228-04f2313d9f10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    { nmae: "rose", image: "https://images.unsplash.com/photo-1547617774-2eb320ad93f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJvc2V8ZW58MHx8MHx8fDA%3D ", },
    { name: "see", image: "https://images.unsplash.com/photo-1599854320145-1c0b73e5bb35?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNlZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {name: "car", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {name: "car", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
    },
    { name: "turtle", image: "https://images.unsplash.com/photo-1496196614460-48988a57fccf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdpbGRsaWZlfGVufDB8fDB8fHww" },
    
]

function showTheCards() {
    var clutter = "";
    arr.forEach(function (obj) {
        clutter += `<div class="box">
        <img class="cursor-pointer" src="${obj.image}" alt="image">
        <div class="caption">Lorem ipsum </div>
    </div>`;
    })

    document.querySelector(".container")
        .innerHTML = clutter;
}

function handleSearchFunctionality() {
    var input = document.querySelector("#searchinput");

    input
        .addEventListener("focus", function () {
            document.querySelector(".overlay").style.display = "block";
        })

    input
        .addEventListener("blur", function () {
            document.querySelector(".overlay").style.display = "none";
        })

//Array.filter( ) 

input

.addEventListener("input",function(){
    // console.log(input.value );
    const filteredArray =arr.filter(obj => obj.name.toLowerCase().startsWith(input.value));
    var clutter ="";
    filteredArray.forEach(function(obj){
        clutter += `<div class="res flex px-8 py-3">
           <i class="ri-search-line font-semibold mr-5"></i>
             <h3 class="font-semibold">${obj.name}</h3>
        </div>`
    })


    document.querySelector(".searchinput").style.display ="block";
    document.querySelector(".searchinput").innerHTML= clutter;



})
        // input
        // .addEventListener("input", function () {
        //     const filteredArray = arr.filter(obj => obj.name.toLowerCase().startsWith(input.value));

        //     var clutter = "";
        //     filteredArray.forEach(function (obj) {
        //         clutter += `<div class="res flex px-8 py-3">
        //     <i class="ri-search-line font-semibold mr-5"></i>
        //     <h3 class="font-semibold">${obj.name}</h3>
        // </div>`
        //     })
        //     document.querySelector(".searchdata").style.display = "block";

        //     document.querySelector(".searchdata").innerHTML = clutter;
        // })
}

handleSearchFunctionality();
showTheCards();