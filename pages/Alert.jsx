
import React, {useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button} from "react-bootstrap"
import AlertTable from "../components/AlertTable";
import AlertModal from "../components/AlertModal"
import axios from "axios"


const Alert = () => {
    const [show, setShow] = useState(false)

    // 1. state for the users data
    const [ListOfAlert, setListOfAlert] = useState([])

    const handleClose = () => setShow(false)
    const handleShow = () => setShow(true)

    // 2. API Call to the back (GET) request
    useEffect(() => {
        axios.get("http://localhost:3005/api/alert").then((response) => {
            console.log(response)
            setListOfAlert(response.data)
        })
    }, [])
    return(
        <div className="mx-3 mb-4">
    <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Alert</Breadcrumb.Item>
    </Breadcrumb>
    <div className="mb-4">
        <h1>List Of Alert</h1>
    </div>
    <Row>
        <Col md={{ span: 4, offset: 8 }}>
            <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
                {" "}
                Add Alert{" "}
            </Button>
            </div>
        </Col>
    </Row>
        <AlertTable data={ListOfAlert}/>
        <AlertModal show={show} handleClose={handleClose}/>
    </div>
    )
}

export default Alert