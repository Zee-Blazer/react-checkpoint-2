import React from 'react';
import './App.css';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import ProductImage from './components/Image';

// Provide your first name here (leave empty to show fallback)
const firstName = 'Alex';

function App() {
  return (
    <div className="App-bg">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="product-card p-3 shadow-sm">
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={5} className="text-center">
                    <ProductImage />
                  </Col>
                  <Col md={7}>
                    <Name />
                    <Price />
                    <Description />
                    <div className="d-flex gap-2 mt-3">
                      <Button variant="primary">Buy now</Button>
                      <Button variant="outline-secondary">Add to wishlist</Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            <div className="text-center greeting mt-4">
              {firstName ? (
                <>
                  <p className="mb-2 hello-text">Hello, {firstName}!</p>
                  <img
                    src={`https://i.pravatar.cc/100?u=${firstName}`}
                    alt={firstName}
                    className="profile-img mt-2"
                  />
                </>
              ) : (
                <p className="mb-0 hello-text">Hello, there!</p>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
