import React from 'react'
import './Video.css'
import Playvideo from '../../Components/Playvideo/playvideo'
import Reco from '../../Components/Recommended/Reco'

const Video = () => {
  return (
    <div className='play-container'>
      <Playvideo/>
      <Reco/>
    </div>
  )
}

export default Video
