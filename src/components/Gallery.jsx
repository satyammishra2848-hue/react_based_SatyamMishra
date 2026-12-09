import React from 'react'
import { PictureCard } from './PictureCard';

const Gallery = ({ pictures, hanldeEdit, hanldeDelete }) => {
    // console.log(pictures)

    // empty gallery
    if (pictures?.length == 0) {
        return <p className='info-msg'>No pictures found, gallery is empty</p>
    }

    return (
        <div className="gallery">
            {
                pictures.map((pic) => (
                    <PictureCard
                        key={pic.id}
                        pic={pic}
                        hanldeEdit={hanldeEdit}
                        hanldeDelete={hanldeDelete}
                    />
                ))
            }
        </div>
    )
}

export default Gallery
