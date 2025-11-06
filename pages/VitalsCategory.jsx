
import React, {useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button} from "react-bootstrap"
import VitalsCategoryTable from "../components/VitalsCategoryTable";
import VitalsCategoryModal from "../components/VitalsCategoryModal"
import axios from "axios"


const VitalsCategory = () => {
    const [show, setShow] = useState(false)

    // 1. state for the users data
    const [ListOfVitalsCategory, setListOfVitalsCategory] = useState([])

    const handleClose = () => setShow(false)
    const handleShow = () => setShow(true)

    // 2. API Call to the back (GET) request
    useEffect(() => {
        axios.get("http://localhost:3005/api/vitalscategory").then((response) => {
            console.log(response)
            setListOfVitalsCategory(response.data)
        })
    }, [])
    return(
        <div className="mx-3 mb-4">
    <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Vitals Category</Breadcrumb.Item>
    </Breadcrumb>
    <div className="mb-4">
        <h1>List Of Vitals Category</h1>
    </div>
    <Row>
        <Col md={{ span: 4, offset: 8 }}>
            <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
                {" "}
                Add Vitals Category{" "}
            </Button>
            </div>
        </Col>
    </Row>
        <VitalsCategoryTable data={ListOfVitalsCategory}/>
        <VitalsCategoryModal show={show} handleClose={handleClose}/>
    </div>
    )
}

export default VitalsCategory