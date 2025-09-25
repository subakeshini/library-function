// === Global Scope ===
var books = [];

// === Hoisting Example ===
listBooks(); // Hoisted function call

// Variable Hoisting
console.log("Hoisted var:", hoistedVar); // undefined
var hoistedVar = "Var hoisted";

try {
  console.log("Hoisted let:", hoistedLet); // ReferenceError
} catch (e) {
  console.log("Hoisted let error:", e.message);
}
let hoistedLet = "Let not hoisted";

try {
  console.log("Hoisted const:", hoistedConst); // ReferenceError
} catch (e) {
  console.log("Hoisted const error:", e.message);
}
const hoistedConst = "Const not hoisted";

// === Function to List Books (Function Declaration → Hoisted) ===
function listBooks() {
  const output = document.getElementById("output");
  output.innerHTML = "<h3>📚 All Books</h3>";

  if (books.length === 0) {
    output.innerHTML += "<p>No books available.</p>";
    return;
  }

  books.forEach(book => {
    output.innerHTML += `
      <div class="book">
        📖 <strong>${book.title}</strong> by ${book.author}<br>
        Status: ${book.isIssued ? "❌ Issued" : "✅ Available"}
      </div>
    `;
  });
}

// === Add Book (Default Parameters) ===
function addBook(title = "Untitled", author = "Unknown") {
  books.push({ title, author, isIssued: false }); // push()
  display(`✅ Book "${title}" added.`);
}

// === Issue Book ===
function issueBook(title = "") {
  const book = books.find(b => b.title.toLowerCase() === title.toLowerCase()); // find()

  if (!book) return display("❌ Book not found.");

  // Local variables
  let issuedTitle = book.title;
  let issuedTo = "Reader";

  // Block scope for availability check
  if (!book.isIssued) {
    const status = "Issuing...";
    book.isIssued = true;
    display(`📕 "${issuedTitle}" issued to ${issuedTo}.`);
  } else {
    display(`⚠️ "${issuedTitle}" is already issued.`);
  }
}

// === Return Book ===
function returnBook(title = "") {
  const book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

  if (!book) return display("❌ Book not found.");

  if (book.isIssued) {
    book.isIssued = false;
    display(`📗 "${book.title}" returned successfully.`);
  } else {
    display(`ℹ️ "${book.title}" was not issued.`);
  }
}

// === Search Book ===
function searchBook(title = "") {
  const found = books.includes(
    books.find(b => b.title.toLowerCase() === title.toLowerCase())
  ); // includes()

  display(found ? `🔍 "${title}" is in the library.` : `❌ "${title}" not found.`);
}

// === Remove Damaged Book ===
function removeBook(title = "") {
  const index = books.findIndex(b => b.title.toLowerCase() === title.toLowerCase());
  if (index !== -1) {
    const removed = books.splice(index, 1); // splice()
    display(`🗑️ Removed "${removed[0].title}" from library.`);
  } else {
    display("❌ Book not found.");
  }
}

// === Show Available Books (filter) ===
function showAvailableBooks() {
  const available = books.filter(b => !b.isIssued); // filter()
  const output = document.getElementById("output");
  output.innerHTML = "<h3>✅ Available Books</h3>";

  if (available.length === 0) {
    output.innerHTML += "<p>All books are issued.</p>";
    return;
  }

  available.forEach(book => {
    output.innerHTML += `
      <div class="book">
        ${book.title} by ${book.author}
      </div>
    `;
  });
}

// === Show Issued Summary (reduce + map) ===
function showIssuedSummary() {
  const issuedCount = books.reduce((count, book) => count + (book.isIssued ? 1 : 0), 0); // reduce()
  const titles = books.map(book => book.title); // map()
  display(`📊 Total Issued: ${issuedCount}<br>All Titles: ${titles.join(", ")}`);
}

// === Check if All Books Returned (every) ===
function checkAllReturned() {
  const allReturned = books.every(b => !b.isIssued); // every()
  display(allReturned ? "✅ All books are returned." : "❌ Some books are still issued.");
}

// === UI Handlers ===
function handleAddBook() {
  const title = document.getElementById("bookTitle").value.trim();
  const author = document.getElementById("bookAuthor").value.trim();
  addBook(title || undefined, author || undefined);
  clearInputs();
}

function handleIssueBook() {
  const title = document.getElementById("issueTitle").value.trim();
  issueBook(title || undefined);
  document.getElementById("issueTitle").value = "";
}

function handleReturnBook() {
  const title = document.getElementById("returnTitle").value.trim();
  returnBook(title || undefined);
  document.getElementById("returnTitle").value = "";
}

function handleSearchBook() {
  const title = document.getElementById("searchTitle").value.trim();
  searchBook(title || undefined);
  document.getElementById("searchTitle").value = "";
}

function handleRemoveBook() {
  const title = document.getElementById("removeTitle").value.trim();
  removeBook(title || undefined);
  document.getElementById("removeTitle").value = "";
}

function handleAvailableBooks() {
  showAvailableBooks();
}

function handleIssuedSummary() {
  showIssuedSummary();
}

function handleCheckAllReturned() {
  checkAllReturned();
}

// === Utility Functions ===
function display(message) {
  document.getElementById("output").innerHTML = `<p>${message}</p>`;
}

function clearInputs() {
  document.getElementById("bookTitle").value = "";
  document.getElementById("bookAuthor").value = "";
}
