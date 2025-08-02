

async function getdata() {
    let response = await fetch("https://dummyjson.com/products?limit=32");
    let data = await response.json();
    let { products } = data;
    let card_box = document.getElementById("cards");
    products.map((element) => {
        let { title, description, images, price } = element;
        card_box.innerHTML += `
      <div class="product-card">
        <img src="${images[0]}" class="product-image">
        <div class="card-body">
          <h3 class="product-title">${title}</h3>
          <p class="product-description">${description}</p>
          <p class="product-price">$${price}</p>
        </div>
      </div>
    `;
    });
}

getdata();




let users = JSON.parse(localStorage.getItem('users')) || [];
let passwords = JSON.parse(localStorage.getItem('passwords')) || {};
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function updateUserInfo() {
    const usernameSpan = document.getElementById('username');
    const useremailSpan = document.getElementById('useremail');
    if (currentUser) {
        usernameSpan.textContent = currentUser.fullName;
        useremailSpan.textContent = currentUser.email;
    } else {
        usernameSpan.textContent = 'Guest';
        useremailSpan.textContent = '';
    }
}

function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.email === email);
    if (user && passwords[email] === password) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Login successful!');
        updateUserInfo();
        bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
    } else {
        alert('Invalid email or password.');
    }
}

function registerUser(event) {
    event.preventDefault();
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (users.find(u => u.email === email)) {
        alert('Email already registered.');
        return;
    }

    const newUser = { fullName, email };
    users.push(newUser);
    passwords[email] = password;

    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('passwords', JSON.stringify(passwords));

    alert('Registration successful! Please login.');
    document.getElementById('login-tab').click();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInfo();
    alert('Logged out successfully.');
}

document.addEventListener('DOMContentLoaded', () => {
    updateUserInfo();
});

