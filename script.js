
// JOIN NOW BUTTON

let joinBtn = document.querySelector(".joinBtn");

if (joinBtn) {
    joinBtn.addEventListener("click", () => {
        window.location.href = "join.html";
    });
}


// ENROLL NOW BUTTONS

let enroll = document.querySelectorAll(".formbtn");

enroll.forEach((btn) => {
    btn.addEventListener("click", () => {
        window.location.href = "enroll_form.html";

    });
});

// about


let about=document.querySelector(".about")
if(about){
        about.addEventListener("click",()=>{
        window.location.href="about.html"
    })
}

let product=document.querySelector(".products")
if(product){
        product.addEventListener("click",()=>{
        window.location.href="product.html"
    })
}


//Conntact btn

let contact=document.querySelector(".contact")
contact.addEventListener("click",(e)=>{
    e.preventDefault()
    window.location.href="contact.html"
})