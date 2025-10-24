import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';


function Header() {
  return (
    <>
     <Navbar expand="lg" className="bg-danger">
      <Container>
        <Navbar.Brand href="#home">Your Course</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
             
          </Nav>
          <Button variant="secondary" className='ms-2'>Login</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header