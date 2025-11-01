import React,{useEffect, useState} from 'react'
import { getPosts } from '../axiosInstance/api'
import { deletePost } from '../axiosInstance/api'
import "../App.css"
import Form from './Form'
import { Toaster } from 'react-hot-toast'

const Posts = () => {
  const [data, setData] = useState([])
  const [updateData, setUpdateData] = useState({})

  const getPostData =async ()=>{
    try {
      const res = await getPosts()
      setData(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id)=>{
    try {
      const res  = await deletePost(id)
      if(res.status== 200){
        //console.log(res.data.id)
        const updatedPosts = data.filter((p)=>{
          return p.id!==id
        })
        setData(updatedPosts)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleUpdatePost =(ele)=> setUpdateData(ele)
  
  useEffect(()=>{
    getPostData()
  },[])
  
    return (
    <>
    <section className='section-form'>
      <Toaster />
      <Form data={data} setData={setData} updateData= {updateData} setUpdateData= {setUpdateData}/>
    </section>
    <section className='section-post'>
      <ol>
        {
          data.map((p)=>{
            const {id,title,body} = p
            return <li key={id}>
             <p>{title}</p>
             <p>{body}</p>
             <button onClick={()=>handleUpdatePost(p)}>Edit</button>
             <button className='btn-delete'onClick= {()=>handleDelete(id)}>Delete</button>
             </li>
          })
        }
      </ol>


    </section>
    </>
  )
}

export default Posts