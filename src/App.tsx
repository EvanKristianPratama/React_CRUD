import { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      price: 95000,
    },
    {
      id: 2,
      title: "Bumi Manusia",
      author: "Pramoedya Ananta Toer",
      price: 125000,
    },
    {
      id: 3,
      title: "Filosofi Teras",
      author: "Henry Manampiring",
      price: 110000,
    },
  ]);

  return (
    <div>
      <h1>Daftar Buku</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <h2>{book.title}</h2>
            <p>Penulis: {book.author}</p>
            <p>Harga: Rp {book.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
