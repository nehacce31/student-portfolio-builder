import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState(null);
  const [theme, setTheme] = useState("light");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("title", title);
      formData.append("link", link);
      formData.append("image", image);
      formData.append("theme", theme);

      await axios.post("http://localhost:5000/api/profile", formData);

      alert("Saved successfully!");
      navigate(`/${name.toLowerCase()}`);
    } catch (err) {
      console.log(err);
      alert("Error saving data");
    }
  };

  const fetchGithub = async () => {
    try {
      const res = await axios.get(
        "https://api.github.com/users/nehacce31/repos"
      );

      if (res.data.length > 0) {
        setTitle(`<h3>${res.data[0].name}</h3>`);
        setLink(res.data[0].html_url);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #FDF6EC, #E6D3F3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI",
      }}
    >
      <div
        style={{
          background: "#FFF8F0",
          padding: "40px",
          borderRadius: "20px",
          width: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#6A4C93" }}>Student Portfolio</h1>

        {/* NAME */}
        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        {/* WYSIWYG TEXTAREA */}
        <textarea
          placeholder="Write project description using HTML (e.g. <b>, <ul>)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={textareaStyle}
        />

        {/* HELP TEXT */}
        <p style={{ fontSize: "12px", color: "gray" }}>
          Example: &lt;b&gt;bold&lt;/b&gt;, &lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;
        </p>

        {/* LINK */}
        <input
          placeholder="Project Link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          style={inputStyle}
        />

        {/* IMAGE */}
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          style={{ margin: "10px 0" }}
        />

        {/* THEME */}
        <select
          onChange={(e) => setTheme(e.target.value)}
          style={inputStyle}
        >
          <option value="light">Light Theme</option>
          <option value="dark">Dark Theme</option>
        </select>

        {/* BUTTONS */}
        <div style={{ marginTop: "15px" }}>
          <button style={btnStyle} onClick={handleSubmit}>
            Save
          </button>

          <button style={githubBtn} onClick={fetchGithub}>
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const textareaStyle = {
  width: "100%",
  height: "120px",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const btnStyle = {
  background: "#6A4C93",
  color: "white",
  border: "none",
  padding: "10px",
  marginRight: "10px",
  borderRadius: "8px",
  cursor: "pointer",
};

const githubBtn = {
  background: "#B497D6",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Home;