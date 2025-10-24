import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Wishlist() {
  return (
    <>
    <Header/> 
    <div className='pt-36 mx-5'>
        <h1 className='text-3xl text-center my-5 text-red-500'>My Wishlist</h1>
        <div className='grid grid-cols-4 gap-4'>
            <div className='rounded p-2 shadow'>
                {/* image */}
                <img height={'200px'} className='' src="https://www.narscosmetics.com/on/demandware.static/-/Sites-itemmaster_NARS/default/dw8eccf68e/2023/January/Makeup/SoftMattePowder/0194251136080_SoftmattePowder_Creek_1.jpg" alt=""/>
               
                {/* title */}
                <h3 className='text-center font-bold text-xl'>Title</h3>
                {/* action btns */}
                <div className='flex justify-evenly text-2xl my-2'>
                    <button className=''><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500' /></button>
                    <button className=''><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                </div>
                

            </div>
        </div>
    </div>

    
    </>
  )
}

export default Wishlist