let books = [{title: "Book1", author: "Author1"}];

function displayBooks() {
    const booksDiv = document.getElementById("books");
    if (books.length === 0) {
        booksDiv.innerHTML = "<p>No books in catalog.</p>";
        return;
    }
    let table = `<table>
        <thead>
            <tr>
                <th>Title</th>
                <th>Author</th>
            </tr>
        </thead>
        <tbody>
            ${books.map(b => `<tr><td>${b.title}</td><td>${b.author}</td></tr>`).join("")}
        </tbody>
    </table>`;
    booksDiv.innerHTML = table;
}
displayBooks();

function addBook() {
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    if (!title || !author) return;
    books.push({title, author});
    displayBooks();
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
}