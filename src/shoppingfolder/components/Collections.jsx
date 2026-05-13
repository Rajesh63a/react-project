import React from 'react'
import './Collections.css'

export const Collections = (props) => {

    const { title, image1, image2, image3, image4 } = props.Gents
    return (
        <div className='collectionsection'>
            <h2>{title}</h2>
            <div className="menimages">
                <img src={image1} alt={title} />
                <img src={image2} alt={title} />
                <img src={image3} alt={title} />
                <img src={image4} alt={title} />
            </div>
        </div>
    )
}
