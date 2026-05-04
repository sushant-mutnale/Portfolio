import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Intern</h4>
                <h5>IdeaFloats Technologies</h5>
              </div>
              <h3>Jun – Oct 2025</h3>
            </div>
            <p>
              Built intelligent matching pipelines using FAISS + Redis, reducing
              search latency from 3.5 s to 1.2 s. Dockerized the backend on AWS
              serving 100+ users.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Head of Training & Placement</h4>
                <h5>SGMCOE, Shivaji University</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Led the Training and Placement Office for one year — coordinating
              drives, workshops, and industry partnerships for the department.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Computer Science</h4>
                <h5>SGMCOE, Shivaji University</h5>
              </div>
              <h3>2022 – 2026</h3>
            </div>
            <p>
              Pursuing B.Tech in Computer Science with a CGPA of 8.20. Two-time
              hackathon winner. 600+ LeetCode problems solved, 5-Star CodeChef,
              Expert on Codeforces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
