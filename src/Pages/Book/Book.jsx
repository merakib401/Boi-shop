import { Star } from "lucide-react";
import { Link } from "react-router";

export default function Book({ book }) {
  //   console.log(book);
  const { bookName, author, image, rating, category, tags , bookId } = book;

  return (
    <Link to={`bookDetail/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm p-4 border border-gray-200">
        <figure className="p-8 bg-gray-200 rounded-2xl">
          <img src={image} alt="Shoes" className="rounded-xl h-[166px]" />
        </figure>
        <div className="card-body ">
          <div className=" flex gap-10">
            {tags.map((tag) => (
              <button key={tag.index}>{tag}</button>
            ))}
          </div>
          <h2 className="card-title text-2xl">{bookName}</h2>
          <p className="font-semibold">By : {author}</p>
          <div className="border-t-1 border-dashed"></div>
          <div className="card-actions justify-between">
            {/* <button className=" btn-primary">Buy Now</button> */}
            <div>{category}</div>
            <div className="flex gap-2 items-center">
              Rating: {rating}
              <Star />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
