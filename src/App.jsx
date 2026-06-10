import React from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Navbar,
  Row,
} from "react-bootstrap";

const App = () => {
  return (
    <>
      {/* navbar */}
      <Navbar className="bg-light justify-content-between p-3" sticky="top">
        <Form inline>
          <Navbar.Brand href="#home" className="font-size-24">
            React-Bootstrap
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav"></Navbar.Collapse>
        </Form>
        <Form inline>
          <Row>
            <Col xs="auto">
              <Form.Control
                type="text"
                placeholder="Search"
                className=" mr-sm-2"
              />
            </Col>
            <Col xs="auto">
              <Button type="submit">Submit</Button>
            </Col>
          </Row>
        </Form>
      </Navbar>
      {/* cards */}
      <div className="d-flex justify-content-around align-items-center flex-wrap my-4 container ">
        <Card style={{ width: "24rem" }}>
          <Card.Img
            variant="top"
            src="https://i.pinimg.com/1200x/00/4b/71/004b712e61716cb70bb7b88e8f818499.jpg"
          />
          <Card.Body className="d-flex flex-column">
            <Card.Title>wireless headphones</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Add to Cart</Button>
          </Card.Body>
        </Card>
        <Card style={{ width: "24rem" }}>
          <Card.Img
            variant="top"
            src="https://i.pinimg.com/736x/a3/04/e7/a304e729bdd7b1b1f7fc316c4aec3201.jpg"
          />
          <Card.Body className="d-flex flex-column">
            <Card.Title>smart watch</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Add to Cart</Button>
          </Card.Body>
        </Card>
        <Card style={{ width: "24rem" }}>
          <Card.Img
            variant="top"
            src="https://i.pinimg.com/736x/2a/e7/5f/2ae75fb91240bc9163e7e238d6be05fe.jpg"
          />
          <Card.Body className="d-flex flex-column h-100">
            <Card.Title>laptop</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Add to Cart</Button>
          </Card.Body>
        </Card>
      </div>
      {/* contact us */}
      <div>
        <h1 className=" text-center  mt-5">Contact Us</h1>
        <div className="container border border-3 p-5 my-5  rounded bg-light">
          <Form>
            <Row className="mb-3">
              <Form.Group as={Col} controlId="formGridEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>

              <Form.Group as={Col} controlId="formGridPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Password" />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="formGridAddress1">
              <Form.Label>Address</Form.Label>
              <Form.Control placeholder="1234 Main St" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGridAddress2">
              <Form.Label>Address 2</Form.Label>
              <Form.Control placeholder="Apartment, studio, or floor" />
            </Form.Group>

            <Row className="mb-3">
              <Form.Group as={Col} controlId="formGridCity">
                <Form.Label>City</Form.Label>
                <Form.Control />
              </Form.Group>

              <Form.Group as={Col} controlId="formGridState">
                <Form.Label>State</Form.Label>
                <Form.Select defaultValue="Choose...">
                  <option>Choose...</option>
                  <option>...</option>
                </Form.Select>
              </Form.Group>

              <Form.Group as={Col} controlId="formGridZip">
                <Form.Label>Zip</Form.Label>
                <Form.Control />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" id="formGridCheckbox">
              <Form.Check type="checkbox" label="Check me out" />
            </Form.Group>

            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </div>
      </div>
      <footer className="bg-light text-center text-lg-start">
        <div
          className="text-center p-3"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
        >
          © 2026 Copyright:
          <a className="text-dark" href="https://mdbootstrap.com/">
            {" "}
            shop.com
          </a>
        </div>
      </footer>
    </>
  );
};

export default App;
