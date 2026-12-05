import { useLoaderData, useParams } from "react-router";
import { addStoreDB } from "../../utility/storeDB";

export default function BookDetail() {
  const { id } = useParams();
  const bookId = parseInt(id);
  const bookData = useLoaderData();
  const singleBook = bookData.find((book) => book.bookId === bookId);
  const {
    bookName,
    author,
    image,
    rating,
    category,
    tags,
    review,
    totalPages,
    publisher,
    yearOfPublishing,
  } = singleBook;
  // console.log(id, singleBook);

  const handleReadList = id =>{
addStoreDB (id)
  }


  return (
    <div className="">
      <div className="flex bg-gray-100 shadow-sm m-4 ">
        <figure>
          <img className="  w-400 rounded-2xl p-10" src={image} alt="Movie" />
        </figure>
        <div className="card-body flex justify-between">
          <h2 className="card-title font-bold text-xl">{bookName}</h2>

          <h4 className="font-semibold text-xm">By : {author}</h4>
          <div className="border-t-1 "></div>
          <div className="text-xl">{category}</div>
          <div className="border-t-1 "></div>
          <p><span className="font-semibold"> Review :</span> {review}</p>
          <div className="flex gap-10">
            {" "}
            Tag
            <div className=" flex gap-10">
              {tags.map((tag) => (
                <button key={tag.index}>{tag}</button>
              ))}
            </div>
          </div>
          <div className="border-t-1"></div>
          <div className="gap-20">
            <p>Number of Pages: {totalPages}</p>
            <p>Publisher: {publisher}</p>
            <p>Year of Publishing: {yearOfPublishing}</p>
            <p>Rating: {rating}</p>
          </div>
          <div className="card-actions ">
            <button onClick={() => handleReadList(id)} className="btn btn-primary">Read</button>
            <button className="btn btn-primary">Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
