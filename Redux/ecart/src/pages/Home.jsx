import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
    <Header/> 
    <div className='pt-36 mx-5'>
        <div className='grid grid-cols-4 gap-4'>
            <div className='rounded p-2 shadow'>
                {/* image */}
                <img className='' src="https://www.narscosmetics.com/on/demandware.static/-/Sites-itemmaster_NARS/default/dw8eccf68e/2023/January/Makeup/SoftMattePowder/0194251136080_SoftmattePowder_Creek_1.jpg" alt=""/>
                <div className='text-center'>
                {/* title */}
                <h3 className='text-center'>Title</h3>
                {/* link */}
                <Link to={"/:id/view"} className='bg-violet-700 p-1 rounded text-white mt-3 inline-block'>View more...</Link>

            </div>
        </div>
    </div>
    </div>
   
    </>
  )
}

export default Home