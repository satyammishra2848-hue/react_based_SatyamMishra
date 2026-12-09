import React, { useEffect, useState } from 'react'

const PictureForm = ({ editPic, addPicture, updatePicture, closeForm }) => {

    // const [title,setTitle]=useState('')
    // const [url,setUrl]=useState('')
    const [formData, setFormData] = useState({
        title: editPic ? editPic.title : '',
        url: editPic ? editPic.url : ''
    })
    const [errors,setErrors]=useState({})

    function handleChange(e) {
        const { name, value } = e.target
        setFormData((data) => ({
            ...data,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        let title = formData.title.trim()
        let url= formData.url.trim()
        let err = {}  // {title:'',url:''}

        // validation check
        if (title == '') {
            err.title = 'title is required'
        }
        if (url == '') {
            err.url = 'url is required'
        } else if (!(url.startsWith('http://') || url.startsWith('https://')) || url.includes(' ') || !url.includes('.')) {
            err.url = 'please enter a valid image url'
        }

        setErrors(err)
        if (err.title || err.url) {
            return
        }

        if (editPic) {
            //edit
            updatePicture({ title, url })
        } else {
            addPicture({ title, url })
        }
    }

    return (
        <div style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: "15px",
            zIndex: 10
        }}>
            <form className='pic-form' onSubmit={handleSubmit}>
                <h2>{editPic ? 'Edit Picture' : 'Add Picture'}</h2>

                <label>Picture Title</label>
                <input
                    type="text"
                    name="title"
                    placeholder="enter picture title"
                    value={formData.title}
                    onChange={handleChange}
                />
                {errors.title && <p className='error-msg'>{errors.title}</p>}

                <label>Picture URL</label>
                <input
                    type="text"
                    name="url"
                    placeholder="enter image url"
                    value={formData.url}
                    onChange={handleChange}
                />
                {errors.url && <p className='error-msg'>{errors.url}</p>}

                <div className='form-btns'>
                    <button type='submit' className='add-btn'>{editPic ? 'Update' : 'Add'}</button>
                    <button type='button' className='cancel-btn' onClick={closeForm}>Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default PictureForm
