const getStoreBook = () =>{
    const storeBook = localStorage.getItem("readList")

    if(storeBook){
        const storeBookData = JSON.parse(storeBook)
        return storeBookData
    }
    else{
        return []
    }
}

const addStoreDB = id =>{
    const storeBookData = getStoreBook()
    
    if(storeBookData.includes(id)){
        alert("already added")
    }
    else{
        storeBookData.push (id)
        const data = JSON.stringify(storeBookData)
        localStorage.setItem("readList" , data)
        console.log(storeBookData);
        
    }
}
export {addStoreDB}