import React from 'react'


import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Course() {
  return (
    <>
  <h1 className='text-center text-success'>
    Course
  </h1>
    <Container>
       <Row xs={2} md={4} lg={8}>
        <Col  className='mt-5'>

         <Card style={{ width: '100%' }}>
          <Card.Img variant="top" src="https://k21academy.com/wp-content/uploads/2025/02/AI-Engineering.png" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        </Col>

         <Col  className='mt-5'>

         <Card style={{ width: '100%' }}>
          <Card.Img variant="top" src="https://k21academy.com/wp-content/uploads/2025/02/AI-Engineering.png" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        </Col>


         <Col  className='mt-5'>

         <Card style={{ width: '100%' }}>
          <Card.Img variant="top" src="https://k21academy.com/wp-content/uploads/2025/02/AI-Engineering.png" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        </Col>

         <Col  className='mt-5'>

         <Card style={{ width: '100%' }}>
          <Card.Img variant="top" src="https://k21academy.com/wp-content/uploads/2025/02/AI-Engineering.png" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        </Col>

        
        </Row>
    </Container>
       
    
   
    </>
  )
}

export default Course