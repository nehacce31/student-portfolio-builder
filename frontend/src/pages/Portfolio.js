import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Portfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/profile/${username}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, [username]);

  if (!data) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          data.theme === "dark"
            ? "#1e1e2f"
            : "linear-gradient(to right, #FDF6EC, #E6D3F3)",
        padding: "40px",
        fontFamily: "Segoe UI",
      }}
    >
      <h1 style={{ textAlign: "center", color: "white" }}>
        {data.name}
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        {(data.projects || []).map((proj, index) => (
          <div
            key={index}
            style={{
              background: "#FFF8F0",
              borderRadius: "15px",
              padding: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            {proj.image && (
              <img
                src={`http://localhost:5000/uploads/${proj.image}`}
                alt="project"
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            )}

            {/* ✅ HTML RENDER */}
            <div
              style={{ margin: "15px 0", color: "#333" }}
              dangerouslySetInnerHTML={{
                __html: proj.title || "<p>No Description</p>",
              }}
            />

            <a href={proj.link} target="_blank" rel="noreferrer">
              <button style={btnStyle}>View Project</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

const btnStyle = {
  background: "#6A4C93",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Portfolio;