document.addEventListener('DOMContentLoaded', () => {
    // ================= MOBILE MENU TOGGLE =================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถือเมื่อคลิกเลือกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // ================= ACTIVE MENU ON SCROLL =================
    const sections = document.querySelectorAll('section[id], footer[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ================= SHOPPING CART FUNCTIONALITY =================
    let cart = [];
    const cartModal = document.getElementById('cart-modal');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const toastMsg = document.getElementById('toast-msg');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // เปิด-ปิด Modal ตะกร้าสินค้า
    openCartBtn.addEventListener('click', () => {
        cartModal.classList.add('open');
        renderCart();
    });

    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('open');
        }
    });

    // แสดง Toast แจ้งเตือน
    function showToast(text) {
        toastMsg.textContent = text;
        toastMsg.classList.add('show');
        setTimeout(() => {
            toastMsg.classList.remove('show');
        }, 2500);
    }

    // เพิ่มสินค้าลงตะกร้า
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseInt(button.getAttribute('data-price'), 10);

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ id, name, price, qty: 1 });
            }

            updateCartBadge();
            showToast(`เพิ่ม "${name}" ลงตะกร้าแล้ว`);
        });
    });

    // อัปเดตตัวเลขบนไอคอนตะกร้า
    function updateCartBadge() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountEl.textContent = totalQty;
    }

    // แสดงรายการสินค้าในตะกร้า
    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">ยังไม่มีสินค้าในตะกร้า</p>';
            cartTotalPriceEl.textContent = '0.- บาท';
            return;
        }

        let html = '';
        let totalPrice = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            totalPrice += itemTotal;

            html += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span>${item.price}.- x ${item.qty} = <strong>${itemTotal}.- บาท</strong></span>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;
        cartTotalPriceEl.textContent = `${totalPrice}.- บาท`;
    }

    // ฟังก์ชันเพิ่ม/ลดจำนวนสินค้า (ผูกกับ window เพื่อให้เรียกจาก onclick ได้)
    window.changeQty = function(index, delta) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        updateCartBadge();
        renderCart();
    };

    // ปุ่มยืนยันการสั่งซื้อ
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('กรุณาเลือกสินค้าลงตะกร้าก่อนสั่งซื้อ');
            return;
        }
        alert('ขอบคุณที่สั่งซื้อผลิตภัณฑ์ PURELLE CARE!\nระบบได้รับรายการสั่งซื้อของคุณเรียบร้อยแล้ว');
        cart = [];
        updateCartBadge();
        renderCart();
        cartModal.classList.remove('open');
    });
});