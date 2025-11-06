import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {useNavigate} from 'react-router'
const Menu = () => {
    let navigate = useNavigate();
    return (

<Navbar collapseOnSelect expand="lg" className="bg-body-tertiary" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand onClick ={() => navigate('/')}>Health Monitoring System</Navbar.Brand>
         <Nav.Link onClick ={() => navigate('/')}>Home</Nav.Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
             <Nav.Link onClick ={() => navigate('/')}>Home</Nav.Link>
            <Nav.Link onClick ={() => navigate('/patient')}>Patient</Nav.Link>
            <Nav.Link onClick ={() => navigate('/healthrecord')}>Health Record</Nav.Link>
            <Nav.Link onClick ={() => navigate('/vitalscategory')}>VitalsCategory</Nav.Link>
            <Nav.Link onClick ={() => navigate('/alert')}>Alert</Nav.Link>
             
              
          </Nav>
          <Nav>
            <Nav.Link href="#deets">Settings</Nav.Link>
            <Nav.Link eventKey={2} href="#memes">
              Log out
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    )
}
export default Menu