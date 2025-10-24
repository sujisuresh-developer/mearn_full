import React from 'react'

function Contact() {
  return (
  <>
   
    <div className="container m-5">
        <div className="row">
            <div className="col-6">
                <img src="https://img.freepik.com/free-photo/hot-line-contact-us-call-center-search-interface_53876-124009.jpg" alt="" style={{width:"100%"}} />
            </div>

            <div className="col-6">
                <form action="" className='shadow p-5 '>
                   <div className='mb-3'>
                        <label htmlFor="">Name</label>
                        <input type="text" className='form-control' placeholder='Enter your Name' />
                   </div>

                    <div className='mb-3'>
                        <label htmlFor="">Contact</label>
                        <input type="text" className='form-control' placeholder='Enter your Name' />
                   </div>
                    <div className='mb-3'>
                        <label htmlFor="">Message</label>
                        <input type="text" className='form-control' placeholder='Enter your Name' />
                   </div>

                   <div>
                    <button className='btn btn-primary'>Submit</button>
                   </div>

                </form>


            </div>
        </div>
    </div>
      

    </>
  )
}

export default Contact