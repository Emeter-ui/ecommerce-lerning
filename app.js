// let img_1 = document.getElementById("click-1")
// let img_2 = document.getElementById("click-2")
// let img_3 = document.getElementById("click-3")
// let img_4 = document.getElementById("click-4")

// let full_img_1 = document.getElementById("img_1")
// let full_img_2 = document.getElementById("img2")
// let full_img_3 = document.getElementById("img3")
// let full_img_4 = document.getElementById("img4")

let minus = document.getElementById("minus");
let plus = document.getElementById("plus");
let count = document.getElementById("count")

let number = 0;
minus.disabled = true

minus.addEventListener("click", () => {

    number--;
    count.textContent = number
    if (number === 0) {
        minus.style.opacity = "0.3";
        minus.disabled = true;
    }
})



plus.addEventListener("click", () => {

    number++;
    count.textContent = number

    minus.style.opacity = "1";
    minus.style.cursor = "pointer";
    minus.disabled = false;
})


// img_1.addEventListener("click" , ()=>{
//     full_img_2.style.display = "none";
//     full_img_3.style.display = "none";
//     full_img_4.style.display = "none";
//     full_img_1.style.display = "block";
// })

// img_2.addEventListener("click" , ()=>{
//     full_img_1.style.display = "none";
//     full_img_3.style.display = "none";
//     full_img_4.style.display = "none";
//     full_img_2.style.display = "block";
// })

// img_3.addEventListener("click" , ()=>{
//     full_img_2.style.display = "none";
//     full_img_1.style.display = "none";
//     full_img_4.style.display = "none";
//     full_img_3.style.display = "block"
// })

// img_4.addEventListener("click" , ()=>{
//     full_img_2.style.display = "none";
//     full_img_3.style.display = "none";
//     full_img_1.style.display = "none";
//     full_img_4.style.display = "block"
// })


let images = ['./images/image-product-1.jpg', './images/image-product-2.jpg', './images/image-product-3.jpg', './images/image-product-4.jpg']

let img_wrap = document.querySelector('.img-container')
let img_thumbnails_container = document.querySelector('.img-thumbnails')

function LoadMainImage(index = 3) {
    img_wrap.innerHTML = `<div class="img_1" id="img_1">
            <img src="${images[index]}" alt="" width="300px">
          </div>`
}

function LoadTumbMails() {
    images.forEach((i, index) => {
        img_thumbnails_container.innerHTML += `<button onclick="ClickTumbMail(${index});" id="click-${index}"><img src="${images[index]}" alt="" width="50px"></button>`
    })
}

function ClickTumbMail(index) {
    LoadMainImage(index)
}

LoadMainImage()
LoadTumbMails()

let add_cart = document.getElementById("add_cart");
let cart_num = document.querySelector(".cart-num");
let cart = document.querySelector(".cart");
let cart_dialog = document.querySelector(".cart-dialog");
let cart_item = document.querySelector(".cart-item");
// let close = document.getElementById("close-dialog")
let trash = document.getElementById("trash")

number = 0;
let isDisabled = false
add_cart.addEventListener("click" , ()=>{
    if (isDisabled) return;
    number++;
    cart_num.textContent = number;
    cart_item.style.display = "flex";

    
    if (number === 1) {
        isDisabled = true;
    }
})

cart.addEventListener("click" , ()=>{
    cart_dialog.style.display = "block";
})

document.addEventListener("click" , (e)=>{
    if (!cart_dialog.contains(e.target) && !cart.contains(e.target)) {
        cart_dialog.style.display = "none"} 
})

trash.addEventListener("click" , ()=>{
    cart_item.style.display = "none";
})
;

close = document.getElementById('close');

close.addEventListener("click", ()=>{
    lightbox.classList.remove('active');
})

function OpenLightbox(index) {
    const lightbox = document.getElementById('lightbox')
    const lbImg = document.getElementById('lb-img')

    lbImg.src = images[index]
    lightbox.classList.add('active')
}

function LoadMainImage(index = 3) {
    img_wrap.innerHTML = `<div class="img_1" id="img_1">
        <img src="${images[index]}" alt="" width="300px" 
             onclick="OpenLightbox(${index})" 
             style="cursor:pointer;">
    </div>`
}

// hamburger js

const hamburger = document.querySelector(".hamburger");
 let hamburger_links = document.querySelector("#links");

hamburger.addEventListener('click', ()=>{
    hamburger_links.style.display = "flex";

    // alert("working")
})

document.addEventListener("click" , (e)=>{
    if (!hamburger_links.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger_links.style.display = "none"
    }
})


