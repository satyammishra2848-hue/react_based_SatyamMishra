import React from 'react'

export const PictureCard = ({pic,hanldeEdit,hanldeDelete}) => {

  return (
    <div className='card'>
      <img src={pic?.url} alt={pic?.title} />
      <h4>{pic?.title}</h4>
      <div className='card-btns'>
        <button className='edit-btn' onClick={() => hanldeEdit(pic)}>Edit</button>
        <button className="delete-btn" onClick={()=>hanldeDelete(pic.id)}>Delete</button>
      </div>
    </div>
  )
}
