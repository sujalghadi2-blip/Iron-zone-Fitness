let shopNow=document.querySelectorAll(".shopNow")

shopNow.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        let product=btn.dataset.product
        window.location.href=`details.html?product=${product}`
    })
})