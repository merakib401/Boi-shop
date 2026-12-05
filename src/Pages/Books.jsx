import { Suspense } from "react";
import Book from "./Book/Book";

export default function Books({ books }) {
  // console.log(books);

  return (
    <div>
      <div className="text-2xl font-semibold text-center">Books</div>
      <Suspense fallback ={<span>Loading...</span>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <Book key={book.bookId} book={book}></Book>
            
          ))}
        </div>
      </Suspense>
    </div>
  );
}
