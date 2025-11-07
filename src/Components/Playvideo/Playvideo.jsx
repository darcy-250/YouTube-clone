import React from 'react'
import './Playvideo.css'
import video1 from '../../assets/video.mp4'
import dislike from '../../assets/dislike.png'
import like from '../../assets/like.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
const Playvideo = () => {
  return (
    <div className='play-video'>
        <video src={video1} controls autoPlay muted></video>
        <h3>woman dancing on beach</h3>
        <div className="playvideo-info">
            <p>1525 views &bulls; 2 days ago</p>
            <div>
                <span><img src={like} alt="" />125</span>
                <span><img src={dislike} alt="" />1</span>
                <span><img src={share} alt="" />125</span>
                <span><img src={save} alt="" />125</span>
            </div>
        </div>
        <hr />
      <div className="publisher">
        <img src={jack} alt="" />
        <div>
            <p>Be ball</p>
            <span>1m subs</span>
        </div>
        <button>subinga</button>
      </div>
      <div className="vid-description">
        <p>channel for balling</p>
        <p>sub to make life easy</p>
        <hr />
        <h4>140 comments</h4>
        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Be ball Rwanda <span>1 day ago</span></h3>
                <p>nice video</p>
                <div className='comment-action'>
                    <img src={like} alt="" />
                    <span>244</span>
                    <img src={dislike}alt="" />
                </div>
            </div>
        </div>
        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Be ball Rwanda <span>1 day ago</span></h3>
                <p>nice video</p>
                <div className='comment-action'>
                    <img src={like} alt="" />
                    <span>244</span>
                    <img src={dislike}alt="" />
                </div>
            </div>
        </div>
        <div className="comment">
            <img src={user_profile} alt="" />
            <div>
                <h3>Be ball Rwanda <span>1 day ago</span></h3>
                <p>nice video</p>
                <div className='comment-action'>
                    <img src={like} alt="" />
                    <span>244</span>
                    <img src={dislike}alt="" />
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Playvideo
