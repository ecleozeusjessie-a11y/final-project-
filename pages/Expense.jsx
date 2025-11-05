import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import ExpenseTable from "../components/ExpenseTable";
import ExpenseModal from "../components/ExpenseModal";
import axios from "axios";

const Expense = () => {
  const [show, setShow] = useState(false);

  // 1. state for the users data
  const [listOfExpense, setListOfExpense] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // 2. API Call to the back (GET) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/expense").then((response) => {
      console.log(response);
      setListOfExpense(response.data);
    });
  }, []);
  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Expense</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List Of Expense</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              {" "}
              Add Expense{" "}
            </Button>
          </div>
        </Col>
      </Row>
      <ExpenseTable data={listOfExpense} />
      <ExpenseModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Expense;
