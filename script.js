const books = [
    {
        id:1,
        title:"The Alchemist",
        price:299,
        category:"fiction",
        image:"https://covers.openlibrary.org/b/id/10523338-M.jpg"
    },
    {
        id:2,
        title:"Atomic Habits",
        price:499,
        category:"self",
        image:"https://covers.openlibrary.org/b/id/11153217-M.jpg"
    },
    {
        id:3,
        title:"JavaScript Basics",
        price:399,
        category:"coding",
        image:"https://covers.openlibrary.org/b/id/8091016-M.jpg"
    },
    {
        id:4,
        title:"Rich Dad Poor Dad",
        price:350,
        category:"self",
        image:"https://covers.openlibrary.org/b/id/10292538-M.jpg"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart(){
    document.getElementById("cart-count").innerText = cart.length;
    localStorage.setItem("cart", JSON.stringify(cart));
}

function displayBooks(filtered){
    const container = document.getElementById("book-container");
    container.innerHTML = "";

    filtered.forEach(book=>{
        container.innerHTML += `
        <div class="book">
            <img src="${book.image}">
            <h3>${book.title}</h3>
            <p>₹${book.price}</p>
            <button class="add" onclick="addToCart(${book.id})">
                Add to Cart
            </button>
        </div>`;
    });
}

function filterBooks(category){
    if(category==="all"){
        displayBooks(books);
    }else{
        const filtered = books.filter(b=>b.category===category);
        displayBooks(filtered);
    }
}

function addToCart(id){
    const item = books.find(b=>b.id===id);
    cart.push(item);
    updateCart();
}

updateCart();
displayBooks(books);
