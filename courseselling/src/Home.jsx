import React from 'react'
import Carousel from 'react-bootstrap/Carousel';


function Home() {
  return (
    <>
     <Carousel>
      <Carousel.Item>
        <img src='https://www.hostinger.com/ph/tutorials/wp-content/uploads/sites/2/2023/05/Thinktific-an-online-course-creation-site-for-turning-your-expertise-into-a-profitable-online-business.png' style={{width:"100%", height:"600px"}} text="First slide" />
        {/* <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption> */}
      </Carousel.Item>
      <Carousel.Item>
        <img src='https://solvid.co.uk/wp-content/uploads/2020/07/Thinkific.png' style={{width:"100%", height:"600px"}} text="Second slide" />
        {/* <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption> */}
      </Carousel.Item>
      <Carousel.Item>
        <img src='https://getwpfunnels.com/wp-content/uploads/2022/08/Create-and-Sell-Online-Courses-in-WordPress.png' style={{width:"100%", height:"600px"}} text="Third slide" />
        {/* <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption> */}
      </Carousel.Item>
    </Carousel>
    </>
  )
}

export default Home