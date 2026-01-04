// Étape 1 : Connexion simple avec stockage session dans localStorage
const app = document.getElementById('app');
function renderLogin() {
  app.innerHTML = `
    <div class="container d-flex justify-content-center align-items-center" style="min-height:100vh;">
      <div class="card p-4 shadow" style="min-width:300px;">
        <h2 class="mb-3 text-center">Connexion</h2>
        <form id="loginForm">
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email" required>
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Mot de passe</label>
            <input type="password" class="form-control" id="password" required>
          </div>
          <button type="submit" class="btn btn-primary w-100">Connexion</button>
        </form>
        <div class="text-center mt-3">
          <a href="register.html">Pas de compte ? Inscrivez-vous</a>
        </div>
      </div>
    </div>
  `;
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  // Récupère les utilisateurs depuis le localStorage ou initialise avec admin/user
  function getUsers() {
    const users = JSON.parse(localStorage.getItem('users'));
    if (Array.isArray(users)) return users;
    // Si pas d'utilisateurs, initialise avec admin et user
    const defaultUsers = [
      { email: 'admin@app.com', password: 'admin123', role: 'admin' },
      { email: 'user@app.com', password: 'user123', role: 'user' }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    // Stocker la session dans localStorage
    localStorage.setItem('session', JSON.stringify(user));
    if (user.role === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'user.html';
    }
  } else {
    alert('Identifiants invalides');
  }
}


// --- Initialisation de la base de livres (à exécuter une seule fois) ---
function initBooksDB() {
  // Ne crée la base de livres que si elle n'existe pas déjà
  if (!localStorage.getItem('books')) {
    const books = [];
    for (let i = 1; i <= 50; i++) {
      books.push({
        id: i,
        title: `Livre Exemple ${i}`,
        author: `Auteur ${((i-1)%10)+1}`,
        publisher: `Éditeur ${((i-1)%5)+1}`,
        pages: 100 + (i % 200),
        isBorrowed: false,
        borrowedBy: ''
      });
    }
    localStorage.setItem('books', JSON.stringify(books));
  }
}

initBooksDB();
renderLogin();