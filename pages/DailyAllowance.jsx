import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import DailyAllowanceTable from "../components/DailyAllowanceTable";
import DailyAllowanceModal from "../components/DailyAllowanceModal";
import axios from "axios";

const DailyAllowance = () => {
  const [show, setShow] = useState(false);

  // 1. state for the users data
  const [listOfDailyAllowance, setListOfDailyAllowance] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // 2. API Call to the back (GET) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/dailyallowance").then((response) => {
      console.log(response);
      setListOfDailyAllowance(response.data);
    });
  }, []);
  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>User</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List Of Daily Allowance</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              {" "}
              Add Allowance{" "}
            </Button>
          </div>
        </Col>
      </Row>
      <DailyAllowanceTable data={listOfDailyAllowance} />
      <DailyAllowanceModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default DailyAllowance;
