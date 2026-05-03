import { faMessage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { Link } from "react-router-dom";
import Syria_symbol from '../ff/ar_Syria_symbol.png';
import linkedin from '../ff/linkedin.png';
import './navbar.css';

const Navbars = () => {
  return (
    <Navbar bg="light" expand="lg">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">DOKTOR SYSTEM</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/E2_Tickets">2. Page</Nav.Link>

            <NavDropdown title="News" id="navbarScrollingDropdown">
              <Nav.Link as={Link} to="/economic">Economic</Nav.Link>
              <Nav.Link as={Link} to="/Policy">Policy</Nav.Link>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">Something else here</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link disabled>3. Page</Nav.Link>

            <NavDropdown title="Role premissions" id="navbarScrollingDropdown2">
               <Nav.Link as={Link} to="/login">Login(Customer)</Nav.Link>
              <Nav.Link as={Link} to="#Register(Customer)">Register(Customer)</Nav.Link>
              <NavDropdown.Divider />
              <Nav.Link as={Link} to="#Admin">Admin</Nav.Link>
              <Nav.Link as={Link} to="#worker">worker</Nav.Link>
            </NavDropdown>
          </Nav>

          <div className="ben">
            <Nav.Link><FontAwesomeIcon icon={faMessage} className="iii" /> hajjarmohammad8@gmail.com</Nav.Link>
            <Nav.Link><img src={linkedin} className="linfn" alt="LinkedIn" /> Mohammad HAJJAR</Nav.Link>
          </div>

          <Form className="d-flex" id="form">
            <img src={Syria_symbol} title="Syria_symbol" className="LOGO" alt="Syria logo" />
            <Form.Control type="search" placeholder="Search" className="me-2" aria-label="Search" />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbars;
