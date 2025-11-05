import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CategoryTable from "../components/CategoryTable";
import CategoryModal from "../components/UserModal";
import axios from "axios";

const Category = () => {
  const [show, setShow] = useState(false);

  // 1. state for the users data
  const [listOfCategory, setListOfCategory] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // 2. API Call to the back (GET) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/user").then((response) => {
      console.log(response);
      setListOfCategory(response.data);
    });
  }, []);
  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Category</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>Category</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              {" "}
              Add Category{" "}
            </Button>
          </div>
        </Col>
      </Row>
      <CategoryTable data={listOfCategory} />
      <CategoryModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Category;
