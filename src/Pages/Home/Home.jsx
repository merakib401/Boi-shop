import { useLoaderData } from "react-router";
import Banner from "../../Components/Banner/Banner";
// import Book from "../Book/Book";
import Books from "../Books";


export default function Home() {
  const books = useLoaderData();
  // console.log(books);

  return (
    <div>
      <Banner></Banner>
     
        <Books books={books}></Books>
     
    </div>
  );
}
