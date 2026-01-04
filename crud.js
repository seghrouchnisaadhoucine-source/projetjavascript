// CRUD complet pour les livres dans localStorage

// Récupérer tous les livres
function getBooks() {
  return JSON.parse(localStorage.getItem('books') || '[]');
}

// Ajouter un livre
function addBook(book) {
  const books = getBooks();
  book.id = Date.now();
  books.push(book);
  localStorage.setItem('books', JSON.stringify(books));
}

// Modifier un livre
function updateBook(updatedBook) {
  const books = getBooks();
  const idx = books.findIndex(b => b.id === updatedBook.id);
  if (idx !== -1) {
    books[idx] = updatedBook;
    localStorage.setItem('books', JSON.stringify(books));
    return true;
  }
  return false;
}

// Supprimer un livre
function deleteBook(id) {
  let books = getBooks();
  books = books.filter(b => b.id !== id);
  localStorage.setItem('books', JSON.stringify(books));
}

// Consulter un livre par id
function getBookById(id) {
  const books = getBooks();
  return books.find(b => b.id === id);
}

// Exemples d'utilisation :
// addBook({title: 'Nouveau livre', author: 'Auteur', publisher: 'Editeur', pages: 123, isBorrowed: false});
// const all = getBooks();
// const one = getBookById(123);
// updateBook({id: 123, title: 'Modifié', ...});
// deleteBook(123);
