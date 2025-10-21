import React, { useEffect, useState } from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/pew.jpg'
import user_profile from '../../assets/user_profile.jpg'
import { API_KEY } from '../../data'
const PlayVideo = ({ videoId }) => {

    const [apiData, setApiData] = useState(null);
    const fetchVideoData = async () => {
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistic&id=${videoId}&key=${API_KEY}`
        await fetch(videoDetails_url).then(res => res.json()).then(data => setApiData(data.items[0]));
    }

    useEffect(() => {
        fetchVideoData();
    }, [videoId])

  return (
    <div className='play-video'>
          {/* <video src={video1} controls autoplay unmute></video> */}
          <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          <h3>Title for This</h3>
          <div className="play-video-info">
              <p>1.2 views &bull; 1 month ago</p>
              <div>
                  <span><img src={like} alt="" /> 12000</span>
                  <span><img src={dislike} alt="" /> 120</span>
                  <span><img src={share} alt="" /> Share</span>
                  <span><img src={save} alt="" /> Save</span>
              </div>
          </div>
          <hr />
          <div className="publisher">
              <img src={jack} alt="" />
              <div>
                  <p>Pewdiepie</p>
                  <span>100M Subscribers</span>
              </div>
              <button>Subscribe</button>
          </div>
          <div className="vid-description">
              <p>This Make you Fly in the air to Find Peace</p>
              <p>Subscribe to Pewdiepie for Gaming and PeaceFull content</p>
              <hr />
              <h4>100 Comments</h4>
              <div className="comment">
                  <img src={user_profile} alt="" />
                  <div>
                      <h3>John Doe <span>5 day ago</span></h3>
                      <p>This Make you Fly in the air to Find Peace</p>
                      <div className="comment-action">
                          <img src={like} alt="" /><span>155</span>
                          <img src={dislike} alt="" /><span>5</span>
                      </div>
                  </div>
              </div>

              <div className="comment">
                  <img src={user_profile} alt="" />
                  <div>
                      <h3>John Doe <span>5 day ago</span></h3>
                      <p>This Make you Fly in the air to Find Peace</p>
                      <div className="comment-action">
                          <img src={like} alt="" /><span>155</span>
                          <img src={dislike} alt="" /><span>5</span>
                      </div>
                  </div>
              </div>

              <div className="comment">
                  <img src={user_profile} alt="" />
                  <div>
                      <h3>John Doe <span>5 day ago</span></h3>
                      <p>This Make you Fly in the air to Find Peace</p>
                      <div className="comment-action">
                          <img src={like} alt="" /><span>155</span>
                          <img src={dislike} alt="" /><span>5</span>
                      </div>
                  </div>
              </div>

              <div className="comment">
                  <img src={user_profile} alt="" />
                  <div>
                      <h3>John Doe <span>5 day ago</span></h3>
                      <p>This Make you Fly in the air to Find Peace</p>
                      <div className="comment-action">
                          <img src={like} alt="" /><span>155</span>
                          <img src={dislike} alt="" /><span>5</span>
                      </div>
                  </div>
              </div>

              <div className="comment">
                  <img src={user_profile} alt="" />
                  <div>
                      <h3>John Doe <span>5 day ago</span></h3>
                      <p>This Make you Fly in the air to Find Peace</p>
                      <div className="comment-action">
                          <img src={like} alt="" /><span>155</span>
                          <img src={dislike} alt="" /><span>5</span>
                      </div>
                  </div>
              </div>
          </div>
    </div>
  )
}

export default PlayVideo
