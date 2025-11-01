import React, { useEffect, useState } from 'react'
import { addPost } from '../axiosInstance/api'
import toast from "react-hot-toast"
import { updateDataApi } from '../axiosInstance/api'

const Form = ({data, setData, updateData, setUpdateData}) => {
    const [addData, setAddData] = useState({
        title:"",
        body:""
    })

    const isEmpty = Object.keys(updateData).length == 0


    useEffect(()=>{
        updateData && setAddData({
            title: updateData.title || "",
            body: updateData.body || ""
        })
    },[updateData])
     
    const handleChange =(e)=>{
        const name = e.target.name
        const value = e.target.value

        setAddData((prev)=>{
            return{
                ...prev,
                [name]: value
            }
        })
        
    }
    const addPostData= async()=>{
        try {
            const res =await addPost(addData)
            console.log(res)
    
            if(res.status === 201){
                setData([...data, res.data])
                //console.log("res--", res)
                setAddData({title: "", body:""})
            }
        } catch (error) {
            console.log(error)
        }
    }

    const updatePostData=async ()=>{
            try {
                const res= await updateDataApi(updateData.id, addData)
                console.log(res)
                if(res.status==200){
                    setData((prev)=>{
                    return prev.map((p)=>{
                        return p.id== updateData.id ? res.data : p
                    })
                
                })
                setAddData({title: "", body:""})
                toast.success("Edit Successful")
                }
            } catch (error) {
                
            }
    }
    const handleFormSubmit =(e)=>{
        e.preventDefault()
        const action = e.nativeEvent.submitter.value
        if(action==="ADD"){
            addPostData();
            toast.success("Added")
        }
        if(action==="EDIT"){
            updatePostData()
        }

        
    }
  return (
    <>
    <form onSubmit={handleFormSubmit}>
    <div>
        <label htmlFor="title"></label>
        <input type="text" 
            autoComplete='off'
            placeholder='Add title' 
            id="title"
            name= "title"
            value={addData.title}
            onChange={handleChange}
            />
        <label htmlFor="body"></label>
        </div>
        <div>
        <input type="text" 
            autoComplete='off'
            placeholder='Add post' 
            id="body"
            name= "body"
            value={addData.body}
            onChange={handleChange}
            />
        </div>
        <button type='submit' value={isEmpty? "ADD" : "EDIT"}>
            {isEmpty? "ADD" : "EDIT"}
            </button>
        </form>
    </>
  )
}

export default Form