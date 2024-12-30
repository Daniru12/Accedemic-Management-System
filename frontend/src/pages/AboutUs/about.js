import React from "react";


const AboutUs = () => {
  return (
    <div>
      
      

      {/* About Us Section */}
      <section style={{ padding: "40px", textAlign: "center" }}>
        <h1>About Us</h1>
        <p>
          HubSpot's company and culture are like our product: crafted, not
          cobbled, for a delightful experience.
        </p>
        <img
          src="/images/about-us.jpg" // Add the image path
          alt="About Us"
          style={{ width: "80%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      {/* Mission Section */}
      <section style={{ padding: "40px", backgroundColor: "#f9f9f9" }}>
        <h2>Our Mission: Helping Millions of Organizations Grow Better</h2>
        <p>
          We believe that just growing bigger isn’t growing better. And growing
          better means aligning the success of your business with the success
          of your customers.
        </p>
        <img
          src="/images/mission.jpg" // Add the image path
          alt="Mission"
          style={{ width: "80%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      {/* Our Story Section */}
      <section style={{ padding: "40px" }}>
        <h2>Our Story</h2>
        <p>
          In 2006, MIT graduates Brian Halligan and Dharmesh Shah created
          HubSpot to help businesses grow better by replacing old marketing
          strategies with inbound marketing.
        </p>
        <img
          src="/images/story.jpg" // Add the image path
          alt="Our Story"
          style={{ width: "80%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      {/* HubSpot by the Numbers Section */}
      <section style={{ padding: "40px", backgroundColor: "#f9f9f9" }}>
        <h2>HubSpot By the Numbers</h2>
        <ul style={{ listStyle: "none", textAlign: "left", margin: "20px auto", maxWidth: "600px" }}>
          <li>🔵 12 Global Offices</li>
          <li>🔵 7,600+ Employees</li>
          <li>🔵 205,000+ Customers</li>
        </ul>
        <img
          src="/images/stats.jpg" // Add the image path
          alt="Statistics"
          style={{ width: "80%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

     
      
    </div>
  );
};

export default AboutUs;
