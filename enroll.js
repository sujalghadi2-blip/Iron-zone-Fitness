



let submit=document.querySelector("form")
if(submit){

    submit.addEventListener("submit",(e)=>{
        e.preventDefault()
        alert("form is submitted successfully")
    })
}
let membership=document.querySelector(".membership")
let container=document.querySelector(".container")
let planprice=document.querySelector(".plan-price")

let prices = {
    "Core Access": 1200,
    "Standard": 6000,
    "Elite Performance": 10000
}


membership.addEventListener("change",()=>{
    let select=membership.value;
    container.innerHTML = ""

    if(prices[select]){
        planprice.value=`price :₹${prices[select]}`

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
