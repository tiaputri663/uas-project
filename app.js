const products = [
{id:1,name:"Singlet Bayi",category:"Pakaian",price:65000,image:"assets/cangcut.jpg",description:"Bahan lembut dan nyaman."},
{id:2,name:"Kaos Kaki Bayi",category:"Pakaian",price:28000,image:"assets/kaoskaki.jpg",description:"Kaos kaki lembut untuk si kecil."},
{id:3,name:"Setelan Bayi",category:"Pakaian",price:89000,image:"assets/setelan-bayi.jpg",description:"Setelan harian untuk si kecil."},
{id:4,name:"Botol Susu",category:"Perlengkapan",price:42000,image:"assets/botol-susu.jpg",description:"Botol praktis untuk kebutuhan bayi."},
{id:5,name:"Teddy Bear Mini",category:"Perlengkapan",price:78000,image:"assets/teddy-bear.jpg",description:"Boneka beruang yang lembut."},
{id:6,name:"Set Peralatan Makan",category:"Perlengkapan",price:109000,image:"assets/makan.jpg",description:"Perlengkapan makan bayi satu set."},
{id:7,name:"Popok Bayi",category:"Perlengkapan",price:80000,image:"assets/popok-bayi.jpg",description:"Popok bayi yang nyaman."},
{id:8,name:"Stroller",category:"Perlengkapan",price:500000,image:"assets/stroller.jpg",description:"Stroller praktis untuk bepergian."},
{id:9,name:"Body Lotion",category:"Perawatan",price:195000,image:"assets/bodylotion.jpg",description:"Lotion untuk perawatan kulit bayi."},
{id:10,name:"Sabun Bayi",category:"Perawatan",price:34000,image:"assets/sabun.jpg",description:"Sabun lembut untuk si kecil."},
{id:11,name:"Minyak Bayi",category:"Perawatan",price:44000,image:"assets/minyak.jpg",description:"Minyak telon untuk bayi."},
{id:12,name:"Susu Bayi",category:"Makanan",price:160000,image:"assets/nutrilon.jpg",description:"Susu bayi sesuai keterangan kemasan."},
{id:13,name:"Bubur Bayi",category:"Makanan",price:50000,image:"assets/bubur.jpg",description:"Pilihan makanan pendamping bayi."},
{id:14,name:"Biskuit Bayi",category:"Makanan",price:55000,image:"assets/biskuit.jpg",description:"Biskuit bayi sesuai tahap usia."}
];
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const readStore = key => { try{return JSON.parse(localStorage.getItem(key)||"[]")}catch(e){return[]} };
const getCart = () => readStore("littlenest-cart");
const getOrders = () => readStore("littlenest-orders");
const saveCart = cart => {localStorage.setItem("littlenest-cart",JSON.stringify(cart));updateCartCount()};
function updateCartCount(){const count=getCart().reduce((s,i)=>s+i.qty,0);document.querySelectorAll("#cart-count").forEach(el=>el.textContent=count)}
function productById(id){return products.find(p=>p.id===Number(id))}
function addToCart(id){const cart=getCart(),item=cart.find(i=>i.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);alert("Produk berhasil ditambahkan ke keranjang!")}
function renderProducts(list){
 const box=document.getElementById("product-list");if(!box)return;
 document.getElementById("result-info").textContent=`Menampilkan ${list.length} produk`;
 box.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-art"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='assets/hero-baby.jpg'"></div><span class="category">${p.category}</span><h3>${p.name}</h3><p class="muted small">${p.description}</p><p class="price">${rupiah(p.price)}</p><button class="button button-primary add-button" data-id="${p.id}">+ Tambah ke Keranjang</button></article>`).join(""):'<div class="empty">Produk tidak ditemukan. Coba kata kunci lain.</div>';
 box.querySelectorAll(".add-button").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.id))));
}
function setupCatalog(){
 if(!document.getElementById("product-list"))return;
 const filter=()=>{const q=document.getElementById("search-input").value.toLowerCase().trim(),c=document.getElementById("category-filter").value;renderProducts(products.filter(p=>(c==="Semua"||p.category===c)&&(p.name.toLowerCase().includes(q)||p.description.toLowerCase().includes(q))))};
 renderProducts(products);if(window.jQuery)$("#search-input").on("input",filter);else document.getElementById("search-input").addEventListener("input",filter);
 document.getElementById("category-filter").addEventListener("change",filter);
 document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{document.getElementById("category-filter").value=b.dataset.category;filter();document.getElementById("produk").scrollIntoView({behavior:"smooth"})}));
}
function cartTotal(cart){return cart.reduce((sum,i)=>sum+(productById(i.id)?.price||0)*i.qty,0)}
function renderCart(){
 const box=document.getElementById("cart-items");if(!box)return;const cart=getCart(),link=document.getElementById("checkout-link");
 if(!cart.length){box.innerHTML='<div class="empty">Keranjang masih kosong.<br><a class="text-link" href="index.html">Mulai belanja sekarang</a></div>';document.getElementById("cart-total").textContent=rupiah(0);link.classList.add("disabled");link.setAttribute("aria-disabled","true");link.href="#";return}
 link.classList.remove("disabled");link.removeAttribute("aria-disabled");link.href="checkout.html";
 box.innerHTML=cart.map(i=>{const p=productById(i.id);if(!p)return"";return `<article class="cart-row"><div class="cart-emoji"><img src="${p.image}" alt="${p.name}" onerror="this.src='assets/hero-baby.jpg'"></div><div><h3>${p.name}</h3><p>${rupiah(p.price)} / produk</p></div><div class="qty-control"><button data-action="minus" data-id="${p.id}">−</button><strong>${i.qty}</strong><button data-action="plus" data-id="${p.id}">+</button></div><div><strong>${rupiah(p.price*i.qty)}</strong><br><button class="remove-btn" data-action="remove" data-id="${p.id}">Hapus</button></div></article>`}).join("");
 document.getElementById("cart-total").textContent=rupiah(cartTotal(cart));
 box.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.id),action=b.dataset.action,next=getCart(),item=next.find(i=>i.id===id);if(!item)return;if(action==="plus")item.qty++;if(action==="minus")item.qty--;const clean=action==="remove"||item.qty<=0?next.filter(i=>i.id!==id):next;saveCart(clean);renderCart()}));
}
function renderCheckout(){
 const box=document.getElementById("checkout-summary");if(!box)return;const cart=getCart();
 box.innerHTML=cart.length?cart.map(i=>{const p=productById(i.id);return p?`<div class="summary-line"><span>${p.name} × ${i.qty}</span><strong>${rupiah(p.price*i.qty)}</strong></div>`:""}).join(""):'<p class="muted">Keranjang masih kosong.</p>';
 document.getElementById("checkout-total").textContent=rupiah(cartTotal(cart));
}
function setupCheckout(){
 const form=document.getElementById("checkout-form");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("customer-name").value.trim(),phone=document.getElementById("customer-phone").value.trim(),address=document.getElementById("customer-address").value.trim(),payment=document.getElementById("payment-method").value,msg=document.getElementById("form-message"),cart=getCart();
 if(!cart.length){msg.textContent="Keranjang masih kosong. Tambahkan produk terlebih dahulu.";return}
 if(!name||!phone||!address||!payment){msg.textContent="Semua kolom wajib diisi.";return}
 if(!/^08[0-9]{8,11}$/.test(phone)){msg.textContent="Nomor telepon harus diawali 08 dan berisi 10–13 angka.";return}
 const order={orderId:"LN"+Date.now(),name,phone,address,payment,items:cart,total:cartTotal(cart),date:new Date().toLocaleString("id-ID"),status:"Pesanan dibuat"};
 const orders=getOrders();orders.unshift(order);localStorage.setItem("littlenest-orders",JSON.stringify(orders));localStorage.removeItem("littlenest-cart");
 alert("Pesanan berhasil dibuat! Kamu dapat melihatnya di menu Riwayat.");window.location.href="riwayat.html";
 });
}
function renderHistory(){
 const box=document.getElementById("history-list");if(!box)return;const orders=getOrders();
 document.getElementById("history-count").textContent=`${orders.length} pesanan`;
 box.innerHTML=orders.length?orders.map(o=>`<article class="history-card"><div class="history-head"><div><span class="eyebrow">ID PESANAN</span><h3>${o.orderId}</h3></div><span class="status">${o.status}</span></div><p class="muted small">${o.date}</p><div class="history-detail"><p><strong>Nama:</strong> ${escapeHTML(o.name)}</p><p><strong>Telepon:</strong> ${escapeHTML(o.phone)}</p><p><strong>Alamat:</strong> ${escapeHTML(o.address)}</p><p><strong>Pembayaran:</strong> ${escapeHTML(o.payment)}</p></div><div class="history-items">${o.items.map(i=>{const p=productById(i.id);return p?`<span>${p.name} × ${i.qty}</span>`:""}).join("")}</div><div class="history-total"><span>Total pesanan</span><strong>${rupiah(o.total)}</strong></div></article>`).join(""):'<div class="empty">Belum ada riwayat pesanan.<br><a class="text-link" href="index.html">Mulai belanja</a></div>';
 const clear=document.getElementById("clear-history");if(clear)clear.onclick=()=>{if(confirm("Hapus semua riwayat pesanan?")){localStorage.removeItem("littlenest-orders");renderHistory()}};
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();setupCatalog();renderCart();renderCheckout();setupCheckout();renderHistory()});
