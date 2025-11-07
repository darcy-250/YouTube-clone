import React,{useState} from 'react'
import './Home.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import Feed from '../../Components/Feed/Feed'

const Home = ({sidebar}) => {

   const [category,setCategory] = useState(0) //state for category

  return (
    <>
      <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
      <div className={`container ${sidebar?"":'large-container'}`}> {/*uses dynamic classes*/}
        <Feed category={category}/>
      </div>
    </>
  )
}

export default Home
