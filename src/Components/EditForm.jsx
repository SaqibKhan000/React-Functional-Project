import React, { useState } from 'react'

const EditForm = ({ setIsEdit, setData, data }) => {

   

  function handleCancelBtn(){
    setIsEdit(false);
    setData({name: "Saqib", email: "saqib@gmail.com"});
     }
   
  function handleData(e){
    const { name, value } = e.target;
    setData({...data, [name]: value});
    console.log(data.name, data.email);
    setIsEdit(false);
  }

  


   

  return (
    <div>
     <div className='w-full bg-[#F6F7F8] h-[80vh]'>
    <div className="mt-[70px] p-8 rounded bg-white shadow-lg w-full">
          <h1 className="text-3xl font-medium">User Profile</h1>
        <form action="" className='w-full'>
          <input type="text" value={data.name} onChange={(e) => setData({...data, name: e.target.value})} name='name' required className='border-black/50 p-1 rounded border w-full my-5' />
          <br />
          <input type="email" value={data.email} onChange={(e) => setData({...data, email: e.target.value})} name='email' required  className='border-black/50 p-1 rounded border w-full' />
        </form>
       <button className="mt-8 bg-black/80 text-white p-2 w-[130px] rounded cursor-pointer duration-500 hover:bg-black" onClick={handleData}>Save</button>
       <button className="mt-8 mx-10 bg-black/80 text-white p-2 w-[130px] rounded cursor-pointer duration-500 hover:bg-black" onClick={handleCancelBtn}>Cancel</button>
      </div>
     </div>
    </div>
  )
}

export default EditForm
