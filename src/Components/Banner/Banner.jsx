import bookImg from "../../assets/books.jpg"
export default function Banner() {
  return (
    <div  className="flex items-center text-center gap-5 my-4 justify-center bg-gray-100 rounded-2xl" >
        <div>
            <h2 className=" text-4xl font-bold mb-3">Books to freshen up <br/> your bookshelf</h2>
            <button className="btn btn-primary">View The List</button>
        </div>
        <div>
            <img className="w-90 p-2 rounded-xl" src={bookImg} alt="" />
        </div>
    </div>
  )
}
