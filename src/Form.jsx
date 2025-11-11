import React, { useState } from 'react'

const Form = () => {
  const [biglist, setbiglist] = useState([])
  // const [newlist, setnewlist] = useState("")
  const [editIndex,seteditIndex]=useState(null)
  const[isEditing,setisEditing]=useState(false)
  const [formdata, setformdata] = useState({
    name: "",
    phone: "",
    image: "",
    email: "",
    biography: ""
  })

  const handlechange = (e) => {
    const { name, value } = e.target
    setformdata({ ...formdata, [name]: value })
  }

  const handlesubmit = (e) => {
    e.preventDefault()
    if (isEditing) {
      const updatetask=[...biglist] //biglist is all things added while form data is what what we currenlty typed inb
      updatetask[editIndex]=formdata //Replaces the item at position editIndex with the new formdata.
setbiglist(updatetask)
setisEditing(false)
// seteditIndex(null)
    }
    else{
 e.preventDefault()
  setbiglist([...biglist, formdata])
    setformdata({ name: "", phone: "", image: "", email: "", biography: "" })

    }
  
  }

  const handledelete=(deletedIndex)=>{
const todelete=biglist.filter((_,index)=>index!==deletedIndex)
setbiglist(todelete)
  }

  const handleEdit=(index)=>{
setformdata(biglist[index]) //put data inside input
seteditIndex(index) //know index
setisEditing(true) //we are editing
  }
  return (
    <div className='flex flex-row first:mx-10 items-center'>
      <form className='flex flex-col justify-start w-full' onSubmit={handlesubmit}>
        <div className='  flex justify-center flex-col items-center w-full max-w-md rounded-md mt-20 bg-slate-700 p-3 gap-4'>
          <div className='w-full'>
            <p className='text-white font-bold'>Name</p>
            <input type="text" className='px-5 outline-none rounded-md py-2 w-full'
              name='name' value={formdata.name} onChange={handlechange} />
          </div>

          <div className='w-full'>
            <p className='text-white font-bold'>Phone</p>
            <input type="text" className='px-5 outline-none rounded-md py-2 w-full'
              name='phone' value={formdata.phone} onChange={handlechange} />
          </div>

          <div className='w-full'>
            <p className='text-white font-bold' >Image</p>
            <input type="text" className='px-5 outline-none rounded-md py-2 w-full'
              name='image' value={formdata.image} onChange={handlechange} />
          </div>

          <div className='w-full'>
            <p className='text-white font-bold'>Email</p>
            <input type="Email" className='px-5 outline-none rounded-md py-2 w-full'
              name='email' value={formdata.email} onChange={handlechange} />
          </div>

          <div className='w-full'>
            <p className='text-white font-bold'>Bio</p>
            <textarea className='px-5 outline-none rounded-md py-2 w-full'
              name='biography' value={formdata.biography} onChange={handlechange}></textarea>
          </div>

          <div className='w-full'>
            <button className='bg-yellow-400 w-full py-2 rounded-md font-bold' type='submit'
            >{isEditing?"Save":"Submit"}</button>
          </div>
        </div>
      </form>
      <div>
        {biglist.map((item, index) => {
          return (
            <div key={index} className=''>
              <div className='bg-slate-700 mt-10 text-white rounded-md p-4 '>
              <div className='flex flex-col gap-3 mb-5 '>
              <p>{item.name}</p>
              <p>{item.phone}</p>
              <img src={item.image} alt="" />
              <p>{item.email}</p>
              <p>{item.biography}</p>
            </div>
            <div className='flex flex-row  items-center justify-center gap-10 '>
              <button className='bg-blue-600 px-8 py-2 rounded-md' onClick={()=>handleEdit(index)}>Edit</button>
              <button className='bg-red-600 px-8 py-2 rounded-md' onClick={()=>handledelete(index)}>Delete</button>
            </div>
            </div>
</div>
          )
        })}
      </div>
    </div>
  )
}

export default Form