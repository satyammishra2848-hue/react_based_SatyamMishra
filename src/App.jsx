import React, { useEffect, useState } from 'react'
import Gallery from './components/Gallery';
import PictureForm from "./components/PictureForm"
import './style/gallery.css'

const App = () => {

  const [pictures, setPictures] = useState(JSON.parse(localStorage.getItem('gallery')) || [])
  const [loading, setLoading] = useState(localStorage.getItem('gallery') == null)
  const [showForm,setShowForm]=useState(false)
  const [editPic, setEditPic] = useState(null)
  const [sucessMsg, setSucessMsg] = useState('')



  async function getPictures() {
    try {
      // get api call
      let resp = await fetch('https://jsonplaceholder.typicode.com/photos')
      console.log(resp)
      let data = await resp.json()
      // console.log(data)
      let pics = data.slice(0, 12)
      setPictures(pics)
      localStorage.setItem('gallery', JSON.stringify(pics))
    } catch (error) {
      console.log(error)
    }
    setLoading(false)
  }

  useEffect(() => {
    // api call only if nothing in localstorage
    if (localStorage.getItem('gallery') == null) {
      getPictures()
    }
  }, [])

  function openAddForm() {
    setEditPic(null)
    setShowForm(true)
  }

  function  closeForm() {
    setShowForm(false)
    setEditPic(null)
  }



  function addPicture(data) {
    const newPic = {
      id: Date.now(),
      title: data.title,
      url: data.url,
      thumbnailUrl: data.url
    }
    // new picture on top
    const updatedList = [newPic, ...pictures]
    setPictures(updatedList)
    localStorage.setItem('gallery', JSON.stringify(updatedList))
    closeForm()
    setSucessMsg('Picture added successfully!')
    setTimeout(() => {
      setSucessMsg('')
    }, 3000)
  }

  function updatePicture(data) {
    const updatedList = pictures.map(p => p.id == editPic.id ? { ...p, title: data.title, url: data.url, thumbnailUrl: data.url } : p)
    setPictures(updatedList)
    localStorage.setItem('gallery', JSON.stringify(updatedList))
    closeForm()
    setSucessMsg('Picture updated successfully!')
    setTimeout(() => {
      setSucessMsg('')
    }, 3000)
  }

  function hanldeEdit(pic) {
    setEditPic(pic)
    setShowForm(true)
  }

  function hanldeDelete(id) {
    // ask before deleting
    if (!window.confirm('Are you sure you want to delete this picture?')) {
      return
    }
    console.log(id)
    const pics = pictures.filter(p => p.id != id)
    setPictures(pics)
    localStorage.setItem('gallery',JSON.stringify(pics))
    setSucessMsg("Picture deleted successfully!")
    setTimeout(()=>{
      setSucessMsg('')
    },3000)
  }


  
  // function hanldeDelete(id) {
  //   const pics = pictures.filter(p => p.id != id)
  //   setPictures(pics)
  // }

  return (
    <div className="container">
      <header className='top-bar'>
        <h1>Picture Gallery</h1>
        <button className='add-btn' onClick={openAddForm}>Add Picture</button>
      </header>

      {sucessMsg && <p className='success-msg'>{sucessMsg}</p>}

      {
        showForm && <PictureForm
          editPic={editPic}
          addPicture={addPicture}
          updatePicture={updatePicture}
          closeForm={closeForm}
        />
      }

      {
        loading ? <p className='info-msg'>Loading pictures...</p> : <Gallery
          pictures={pictures}
          hanldeEdit={hanldeEdit}
          hanldeDelete={hanldeDelete}
        />
      }
    </div>
  )
}

export default App
