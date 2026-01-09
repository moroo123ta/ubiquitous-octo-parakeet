// ======= بيانات المنتجات =======
const products = [
    { id: 1, name: "هاتف ذكي", price: 1200, img: "https://via.placeholder.com/200", desc: "هاتف حديث بمواصفات ممتازة" },
    { id: 2, name: "حاسوب محمول", price: 3000, img: "https://via.placeholder.com/200", desc: "حاسوب قوي للعمل والدراسة" },
    { id: 3, name: "سماعات", price: 200, img: "https://via.placeholder.com/200", desc: "سماعات صوتية بجودة عالية" },
    { id: 4, name: "كاميرا", price: 1500, img: "https://via.placeholder.com/200", desc: "كاميرا لتصوير الصور والفيديو" },
    { id: 5, name: "ساعة ذكية", price: 500, img: "https://via.placeholder.com/200", desc: "ساعة ذكية لمتابعة صحتك" },
];

// ======= Local Storage للـ Cart =======
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ======= Helper Functions =======

// تحديث عداد العربة
function updateCartCount() {
    const cartCountEl = document.querySelector("#cart-count");
    if(cartCountEl) cartCountEl.textContent = cart.length;
    localStorage.setItem("cart", JSON.stringify(cart));
}

// إضافة منتج للعربة
function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    cart.push(product);
    updateCartCount();
    alert(`${product.name} تمت إضافته إلى العربة!`);
}

// إزالة منتج من العربة
function removeFromCart(index) {
    cart.splice(index,1);
    updateCartCount();
    displayCheckout();
}

// ======= الصفحة الرئيسية =======
const productsContainer = document.getElementById("products");
if(productsContainer){
    const searchInput = document.getElementById('search');
    function displayProducts(items){
        productsContainer.innerHTML = '';
        items.forEach(product => {
            const div = document.createElement('div');
            div.className = "product";
            div.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} د.م</p>
                <button onclick="addToCart(${product.id})">أضف إلى العربة</button>
                <a href="product.html?id=${product.id}">عرض التفاصيل</a>
            `;
            productsContainer.appendChild(div);
        });
    }
    displayProducts(products);

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        displayProducts(filtered);
    });
}

// ======= صفحة تفاصيل المنتج =======
const productDetail = document.getElementById("product-detail");
if(productDetail){
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = products.find(p => p.id == id);
    if(product){
        productDetail.innerHTML = `
            <div class="product-detail">
                <img src="${product.img}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p>${product.desc}</p>
                <p>السعر: ${product.price} د.م</p>
                <button onclick="addToCart(${product.id})">أضف إلى العربة</button>
            </div>
        `;
    } else {
        productDetail.innerHTML = "<p>المنتج غير موجود.</p>";
    }
}

// ======= صفحة Checkout =======
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const completeOrderBtn = document.getElementById("complete-order");

function displayCheckout(){
    if(!checkoutItems) return;
    checkoutItems.innerHTML = '';
    let total = 0;
    cart.forEach((item,index)=>{
        total += item.price;
        const div = document.createElement('div');
        div.innerHTML = `
            ${item.name} - ${item.price} د.م 
            <button onclick="removeFromCart(${index})">حذف</button>
        `;
        checkoutItems.appendChild(div);
    });
    checkoutTotal.textContent = total;
}
displayCheckout();

if(completeOrderBtn){
    completeOrderBtn.addEventListener('click',()=>{
        if(cart.length === 0){
            alert("العربة فارغة!");
            return;
        }
        alert("شكراً لك! تم إتمام طلبك بنجاح.");
        cart = [];
        updateCartCount();
        displayCheckout();
    });
}

// تحديث عداد العربة عند تحميل الصفحة
updateCartCount();
<div class="stars">⭐⭐⭐⭐☆</div>
document.addEventListener("click", e => {
    if(e.target.classList.contains("wishlist")){
        e.target.style.color = "red";
    }
});
document.getElementById("darkMode").onclick = () => {
    document.body.classList.toggle("dark");
};
