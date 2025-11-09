import { useEffect, useState } from "react";

const Products = () => {
  
    
  const [data, setData] = useState({
    name: '',
    price: ''
  });
  
  const [collection, setCollection] = useState([]);
  
  function handleInput(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }


  function handleAdd(e) {
    e.preventDefault();
    setCollection([...collection, { nameInput: data.name, priceInput: data.price }]);
    setData({name: '', price: ''});
  }
  
  return (
    <div className='bg-[#F6F7F8] w-full h-[80vh]'>
      <div className='w-[500px] mx-auto pt-[60px]'>
        <h1 className='text-3xl text-black/80 font-bold'>Products</h1>

        <div>
          {collection.length === 0 
          ?
          (<p className="text-center mt-10 text-2xl text-black/40 font-medium shadow py-3 bg-white/60">Products list is empty</p>)
          :
          
          <ul>
          {   
          collection.map((dataItem, index) => {
            
            return dataItem.nameInput && dataItem.priceInput
            &&
            (<li key={index} className='flex border border-black/40 items-center justify-between p-3 text-lg mt-5 shadow-lg bg-white'>
                  <p className="font-medium text-lg">{dataItem.nameInput}</p>
                  <p className="font-bold text-2xl">${dataItem.priceInput}</p>
                </li>)
            })
          }
           </ul>
}
         
        </div>

        <div>
          <h1 className='text-3xl font-medium mb-3 mt-10'>Add new product</h1>
          <form className='flex items-center justify-center gap-5'>
            <input
              type="text"
              value={data.name}
              placeholder='Name'
              onChange={handleInput}
              required
              name="name"
              className='bg-white shadow-md text-lg border border-black/40 rounded py-1 px-2'
              />
            <input
              type="number"
              value={data.price}
              placeholder='Price'
              onChange={handleInput}
              required
              name="price"
              min="0"
              className='bg-white shadow-md text-lg border border-black/40 rounded py-1 px-2'
            />
            <button
              className='text-lg font-medium bg-black/80 py-1 px-3 text-white cursor-pointer hover:bg-black/60 transition duration-500 rounded'
              onClick={handleAdd}
            >
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Products;
