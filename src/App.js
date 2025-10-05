import logo from './logo.svg';
import './App.css';
import React from "react";
import { Card,Button,Container } from "react-bootstrap";
import ProductName from './ProductName'
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";


function App() {
  const firstName = "";
  return (
    <>
     
    <Container className="my-5 d-flex flex-column align-items-center">
     <Card style={{ width: "22rem", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <Image/>
      <Card.Body>
        <Card.Title><ProductName/></Card.Title>
        <Card.Text>
         <Description/>
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </Container>
   <div className="mt-4 text-center">
        <h3>Hello, {firstName ? firstName : "there!"}</h3>

        {firstName && (
          <img
            src="https://img.freepik.com/free-vector/cute-girl-with-peace-sign-cartoon-vector-icon-illustration-people-fashion-icon-concept-isolated-premium-vector-flat-cartoon-style_138676-3977.jpg"
            alt="hello"
            style={{ width: "80px", marginTop: "10px" }}
          />
        )}
      </div>
    </>
  );
}

export default App;
