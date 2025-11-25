import React from "react";
import {Container, CardGroup, Row, Card, Col, Button} from 'react-bootstrap'; 

const CardCoin = ({img, name, price})=>{
    return(
      
        <>
     <Container className='p-4'>  
        <Row>
    <Col md="4" style={{width:"20%"}} >  
        <Card className="m-2"  >  
            <Card.Img variant="top" src={img} />  
            <Card.Body>  
                <Card.Title>{name}</Card.Title>  
                <Card.Text>{price}</Card.Text>
            </Card.Body>  
        </Card>  
    </Col>  
    </Row> 
    </Container>
        </>
    
  
    )
}
export default CardCoin;