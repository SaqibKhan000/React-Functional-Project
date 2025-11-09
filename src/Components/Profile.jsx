import { useState } from "react"
import EditForm from './EditForm';

const Profile = () => {

const [isEdit, setIsEdit] = useState(false);
const [data, setData] = useState({
    name: 'Saqib',
    email: 'saqib@gmail.com'
});


  function handleEditBtn(){
    setIsEdit(true);
  }

  return (
    <div className="bg-[#F6F7F8] w-full h-[80vh]">
      <div className="w-[450px] mx-auto flex items-center justify-center">
     
 
 {
  isEdit
  ?
  <EditForm setIsEdit={setIsEdit} data={data} setData={setData} />
  :
   <div className="mt-[70px] p-8 rounded bg-white shadow-lg w-full">
          <h1 className="text-3xl font-medium">User Profile</h1>
       <div className="mt-4">
         <p className="text-lg"><b>Name:</b> {data.name}</p>
        <p className="text-lg"><b>Email:</b> {data.email}</p>
       </div>
       <button className="mt-8 bg-black/80 text-white p-2 w-[130px] rounded cursor-pointer duration-500 hover:bg-black" onClick={handleEditBtn}>Edit Profile</button>
      </div>
 }


      </div>
    </div>
  )
}

export default Profile
