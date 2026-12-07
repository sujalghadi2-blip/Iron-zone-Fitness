let products={
    whey:{
        name:"whey Protein",
        img:"product1.jpg",
        description:"A whey protein product with a convenient powder format. Check the pack label for ingredients and product information.",
        pack:"1 kg",
        price:2699
    },
    plant:{
        name:"plant Protein",
       img:"product2.jpg",
       description:"Plant-based protein powder product",
       pack:"1 kg",
       price:2499
    },
    oats:{
        name:"Oats",
       img:"product3.jpg",
       description:"Rolled oats made from whole oat grains.",
       pack:"1 kg",
       price:250
    },
    peanut:{
        name:"Peanut Butter",
       img:"product4.jpg",
       description:"Peanut-based spread in a sealed jar.",
       pack:"1 kg",
       price:450
    },

    //nutritions
    bars:{
        name:"Protein Bars",
       img:"nutrition1.jpg",
       description:"Individually packed snack bars.",
       pack:"6 Bars",
       price:399
    },
    electrolyte:{
        name:"Electrolyte Mix",
       img:"nutrition2.jpg",
       description:"Powdered electrolyte drink mix.",
       pack:"250 G",
       price:399
    },
    seeds:{
        name:"Seeds",
       img:"nutrition3.jpg",
       description:"Packaged mix of edible seeds",
       pack:"500 G",
       price:349
    },
    dryfruits:{
        name:"Dry Fruits",
       img:"nutrition4.jpg",
       description:"Assorted packaged dry fruits",
       pack:"500 G",
       price:499
    },

    //supplement
    creatine:{
        name:"Creatine",
       img:"suppliment1.jpg",
       description:"Creatine monohydrate powder product.",
       pack:"250 G",
       price:999
    },
    bcaa:{
        name:"BCAA",
       img:"suppliment2.jpg",
       description:"Branched-chain amino acid product.",
       pack:"250 G",
       price:899
    },
    preworkout:{
        name:"Pre-Workout",
       img:"suppliment3.jpg",
       description:"Packaged pre-workout supplement product.",
       pack:"250 G",
       price:799
    },
    multivitamins:{
        name:"Multi-Vitamins",
       img:"suppliment4.jpg",
       description:"Packaged multivitamin tablet product.",
       pack:"60 Tablets",
       price:499
    },

}

let params=new URLSearchParams(window.location.search);
let id=params.get("product")
console.log(id)

let details = products[id];

console.log(details);

let name=document.querySelector("#name")
name.textContent=details.name

let img=document.querySelector("#img")
img.src=details.img

let description=document.querySelector("#description")
description.textContent=details.description

let pack=document.querySelector("#size")
pack.textContent=details.pack

let price=document.querySelector("#price")
price.textContent=details.price


let buyNow=document.querySelector(".buyNow")
buyNow.addEventListener("click",()=>{
    let productname=document.querySelector("#name").innerText;
        let productprice = document.querySelector("#price").innerText;


    window.location.href=`buy.html?name=${encodeURIComponent(productname)}&price=${encodeURIComponent(productprice)}`
})