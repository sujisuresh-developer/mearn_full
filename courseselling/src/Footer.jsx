import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'


function Footer() {
  return (
   <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5>About Us</h5>
            <p>
              We provide high-quality courses in AI, Cloud, and DevOps to help
              you build your career.
            </p>
          </Col>

          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="./Home.jsx" className="text-light text-decoration-none">Home</a></li>
              <li><a href="./Course.jsx" className="text-light text-decoration-none">Courses</a></li>
              <li><a href="./Contact.jsx" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          <Col md={4}>
            <h5>Contact</h5>
            <p>Email: info@example.com</p>
            <p>Phone: +91 98765 43210</p>
          </Col>
        </Row>

        <hr className="border-light" />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} My Academy. All Rights Reserved.
        </p>
      </Container>
    </footer>
  )
}

export default Footer