import React from "react";
import { Container, Row, Col, Card, CardBody, ListGroup, ListGroupItem, Table, Button } from "reactstrap";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";
import 'bootstrap/dist/css/bootstrap.min.css';



ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const DashboardPage = () => {
  // Chart Data
  const lineChartData = {
    labels: ["April", "May", "June", "July", "August"],
    datasets: [
      {
        label: "Students",
        data: [20, 40, 60, 100, 120],
        borderColor: "#007bff",
        backgroundColor: "rgba(0, 123, 255, 0.2)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Teachers",
        data: [15, 30, 45, 80, 100],
        borderColor: "#28a745",
        backgroundColor: "rgba(40, 167, 69, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div className="dashboard-layout" style={{ display: "flex", fontFamily: "Arial, sans-serif" }}>
      {/* Sidebar / Navigation Bar */}
      <div style={{ width: "20%", background: "#343a40", color: "#fff", minHeight: "100vh", padding: "1rem" }}>
        <h4 style={{ color: "#fff", marginBottom: "2rem" }}>Xtreme</h4>
       {/* Sidebar / Navigation Bar */}
        <Button
          color="danger"
          className="mt-4"
          style={{
            display: "block",
            width: "100%",
            fontSize: "16px",
            fontWeight: "bold",
            textAlign: "center",
            cursor: "pointer",
          }}
        >
          Upgrade To Pro
        </Button>
      </div>

      {/* Main Content */}
      <div style={{ width: "80%", padding: "2rem", background: "#f8f9fa" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h2>Dashboard</h2>
          <div
            style={{
              width: "40px",
              height: "40px",
              background: "#007bff",
              borderRadius: "50%",
              color: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            U
          </div>
        </div>

        {/* Stats Section */}
        <Row>
          <Col sm="3">
            <Card className="shadow-sm">
              <CardBody>
                <h5>Rs. 21k</h5>
                <p>Yearly Earning</p>
              </CardBody>
            </Card>
          </Col>
          <Col sm="3">
            <Card className="shadow-sm">
              <CardBody>
                <h5>Rs. 10k</h5>
                <p>Refund Given</p>
              </CardBody>
            </Card>
          </Col>
          <Col sm="3">
            <Card className="shadow-sm">
              <CardBody>
                <h5>1624</h5>
                <p>Registered Students</p>
              </CardBody>
            </Card>
          </Col>
          <Col sm="3">
            <Card className="shadow-sm">
              <CardBody>
                <h5>25</h5>
                <p>Registered Teachers</p>
              </CardBody>
            </Card>
          </Col>
        </Row>

        {/* Sales Summary */}
        <Card className="mt-4 shadow-sm">
          <CardBody>
            <h5>Sales Summary</h5>
            <p>Yearly Sales Report</p>
            <Line data={lineChartData} options={lineChartOptions} />
          </CardBody>
        </Card>

        {/* Feeds and Project Listing */}
        <Row className="mt-4">
          <Col sm="6">
            <Card className="shadow-sm">
              <CardBody>
                <h5>Feeds</h5>
                <ListGroup flush>
                  <ListGroupItem>Cras justo odio</ListGroupItem>
                  <ListGroupItem>New user registered</ListGroupItem>
                  <ListGroupItem>Server #1 overloaded</ListGroupItem>
                  <ListGroupItem>New order received</ListGroupItem>
                </ListGroup>
              </CardBody>
            </Card>
          </Col>

          <Col sm="6">
            <Card className="shadow-sm">
              <CardBody>
                <h5>Project Listing</h5>
                <Table>
                  <thead>
                    <tr>
                      <th>Team Lead</th>
                      <th>Project</th>
                      <th>Status</th>
                      <th>Weeks</th>
                      <th>Budget</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Hanna Gover</td>
                      <td>Flexy React</td>
                      <td>Active</td>
                      <td>35</td>
                      <td>95K</td>
                    </tr>
                    <tr>
                      <td>Hanna Gover</td>
                      <td>Lading pro React</td>
                      <td>Active</td>
                      <td>35</td>
                      <td>95K</td>
                    </tr>
                    <tr>
                      <td>Hanna Gover</td>
                      <td>Elite React</td>
                      <td>Active</td>
                      <td>35</td>
                      <td>95K</td>
                    </tr>
                  </tbody>
                </Table>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default DashboardPage;
