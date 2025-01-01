import React from "react";

const AboutUs = () => {
  const imageStyle = {
    width: "40%",
    borderRadius: "10px",
    transition: "transform 0.3s ease-in-out",
  };

  const imageHoverStyle = {
    transform: "scale(1.1)", // Enlarge image
  };

  const sectionStyle = {
    padding: "40px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  };

  const containerStyle = {
    backgroundColor: "#e6f7ff", // Light blue background color
    padding: "20px",
  };

  return (
    <div style={containerStyle}>
      {/* About Us Section */}
      <section style={sectionStyle}>
        <img
          src="https://fastly.picsum.photos/id/4/5000/3333.jpg?hmac=ghf06FdmgiD0-G4c9DdNM8RnBIN7BO0-ZGEw47khHP4"
          alt="About Us"
          style={imageStyle}
          onMouseEnter={(e) => (e.target.style.transform = imageHoverStyle.transform)}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
        <div>
          <h1>About Us</h1>
          <p>
            Our academy is more than just a place of learning. It's a vibrant community of students, educators, and
            innovators driven by a shared mission to inspire curiosity, foster creativity, and ignite a lifelong love
            for learning. Whether you're preparing for academic success, advancing your professional skills, or
            exploring new hobbies, our academy offers a diverse range of programs designed to meet the needs of learners
            at every stage of life. At [Academy Name], we don’t just teach. We empower. Together, let’s build a brighter
            future.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section
        style={{
          ...sectionStyle,
          flexDirection: "row-reverse",
          backgroundColor: "#cceeff", // Slightly different blue for contrast
        }}
      >
        <img
          src="https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I"
          alt="Mission"
          style={{ ...imageStyle, width: "30%" }}
          onMouseEnter={(e) => (e.target.style.transform = imageHoverStyle.transform)}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
        <div>
          <h2>Our Mission: Helping Millions of Organizations Grow Better</h2>
          <p>
            We believe that just growing bigger isn't growing better. And growing better means aligning the success of
            your business with the success of your customers.
            <b>
              "Empowering learners through innovative education, fostering a culture of excellence, creativity, and
              ethical responsibility to prepare future leaders and changemakers in a dynamic global society."
            </b>
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section style={sectionStyle}>
        <img
          src="https://fastly.picsum.photos/id/192/2352/2352.jpg?hmac=jN5UExysObV7_BrOYLdxoDKzm_c_lRM6QkaInKT_1Go"
          alt="Our Story"
          style={{ ...imageStyle, width: "30%" }}
          onMouseEnter={(e) => (e.target.style.transform = imageHoverStyle.transform)}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
        <div>
          <h2>Our Story</h2>
          <p>
            Founded in 2020, Lumina Academy was born out of a bold vision to redefine education in the modern era. It
            was established by Dr. Clara Evers, a passionate educator and innovator, who believed that education should
            adapt to the challenges of a rapidly changing world while remaining accessible to all.
          </p>
        </div>
      </section>

      {/* HubSpot by the Numbers Section */}
      <section style={{ padding: "40px", backgroundColor: "#cceeff" }}>
        <h2>HubSpot By the Numbers</h2>
        <ul
          style={{
            listStyle: "none",
            textAlign: "left",
            margin: "20px auto",
            maxWidth: "600px",
          }}
        >
          <li>🔵 12 Global Offices</li>
          <li>🔵 7,600+ Employees</li>
          <li>🔵 205,000+ Undergraduates</li>
        </ul>
        
      </section>
    </div>
  );
};

export default AboutUs;


