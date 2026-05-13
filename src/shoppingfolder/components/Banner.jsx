import React from 'react'
import './Banner.css'
import ShapeGrid from '../components/Banner_back'

export const Banner = () => {
    return (
        <ShapeGrid
            className='bannerbox'
            shape='circle'
            borderColor='rgba(28, 60, 160, 0.48)'
            hoverFillColor='rgba(76, 123, 255, 0.24)'
            speed={1.0}
            squareSize={120}
            direction='right'
        >
            <img className="banner-image" src="/assests/shopping_app_banner.jpg" alt="Banner not found" />
        </ShapeGrid>
    )
}
