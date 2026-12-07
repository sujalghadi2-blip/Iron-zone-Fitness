let quantity=document.querySelector(".quantity")
quantity.addEventListener("input",()=>{
    let num=Number(quantity.value);
    if(num<0){
        alert("Invalid number! Quantity cannote be negative.")
        quantity.value="";
        
    }
})

let submit=document.querySelector("#joinForm")
submit.addEventListener("submit",(e)=>{
    e.preventDefault()
    alert("form is Submitted")
})

let params=new URLSearchParams(window.location.search);
let nam=params.get("name");
let pri=params.get("price");
document.querySelector("#productname").value=`Product : ${nam}` || "";
document.querySelector("#productprice").value=`Price : ₹${pri}` || "";
console.log(nam)
console.log(pri)



let productQuantity=document.querySelector(".quantity")
let Totalprice=document.querySelector("#totalprice")

function CalculatePrice(){
    let qty=Number(productQuantity.value)
    Totalprice.value=`Total Price :₹${pri*qty}`
    

}
productQuantity.addEventListener("input",CalculatePrice)
CalculatePrice()

//qr code


let payment=document.querySelector("#pay")
let container=document.querySelector("#img-container")

payment.addEventListener("change",()=>{
    let select=payment.value;
    container.innerHTML = ""

    if(select==="online" || select==="advance"){
        let img=document.createElement("img")
        img.src="Qrcode.jpg"
        img.classList.add("qr-img")
        img.onerror = () => {
    console.log("QR IMAGE NOT FOUND");
}

img.onload = () => {
    console.log("QR IMAGE LOADED");
}



        container.append(img)
    }
    else{
        container.innerHTML=""
    }
})
