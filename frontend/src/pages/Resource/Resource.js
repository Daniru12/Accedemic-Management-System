import React from "react";
import "./Resource.css";

function Resource() {
  return (
    <div className="backone">
      <div className="container">
        <div className="header">
          <p  style={{ fontSize: "55px", fontWeight: "bold" }}>RESOURCE<br/> FLOW</p>
          <p>
            Resource sharing in a Student Management System enables efficient access to educational materials, schedules,
            assignments, and collaboration tools, promoting seamless communication between students and educators.
            It improves resource utilization, streamlines workflows, and enhances overall academic productivity.
          </p>
        </div>
      
        <div className="main-content">
          <div className="card-grid">
            <div className="card">
              <img
                src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
                alt="Tutes Icon"
              />
              <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>Tutes & Papers</h3>
            </div>
            <div className="card">
              <img
                src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
                alt="Examination Icon"
              />
              <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>Assignments</h3>
            </div>
            <div className="card main-card">
              <img
                src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
                alt="Course Fees Icon"
              />
              <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>Examination & Results</h3>
            </div>
            <div className="card">
              <img
                src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
                alt="Attendance & Timetable Icon"
              />
              <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>Attendance & Timetable</h3>
            </div>
            <div className="card">
              <img
                src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
                alt="Library Management Icon"
              />
              <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>Library Management System</h3>
            </div>
          </div>
          <div className="image-section">
            <img
              src="https://fastly.picsum.photos/id/180/2400/1600.jpg?hmac=Ig-CXcpNdmh51k3kXpNqNqcDYTwXCIaonYiBOnLXBb8"
              alt="Main Section"
              className="main-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resource;
