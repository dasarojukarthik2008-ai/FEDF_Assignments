import "./App.css";
function App() {
  const books = [
    {
      title: "HTML and CSS",
      author: "John",
      isbn: "9876389927486",
      publisher: "Tim",
      edition: "4th",
      price: "330$"
    },

    {
      title: "Digital Systems and Designs",
      author: "David Harris",
      isbn: "79264989863903",
      publisher: "Pearson",
      edition: "8th",
      price: "550$"
    },

    {
      title: "Java",
      author: "James",
      isbn: "92387894929047",
      publisher: "Wiley",
      edition: "6th",
      price: "400$"
    },

    {
      title: "Programming in C",
      author: "Dennis",
      isbn: "68903920480235",
      publisher: "McGraw Hill",
      edition: "5th",
      price: "450$"
    },

    {
      title: "Signals and Communication Systems",
      author: "A.Anand Kumar",
      isbn: "93690721830184",
      publisher: "Elsevier",
      edition: "7th",
      price: "550$"
    }
  ];

  return (
    <div className="book">
      <h1>Online Book Store</h1>
      <table>
        <thead>
          <tr>
            <th>Title of the Book</th>
            <th>Author Name</th>
            <th>ISBN Number</th>
            <th>Publisher</th>
            <th>Edition</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
              <tr key={index}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.publisher}</td>
                <td>{book.edition}</td>
                <td>{book.price}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;