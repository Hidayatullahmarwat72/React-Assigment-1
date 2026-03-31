import './index.css';

function App() {
  return (
    <>
      <div className="profile-container">

        <h1 className="name">Hydiet Ullah</h1>

        <p className="bio">
          I am a passionate web development student learning HTML, CSS, JavaScript, and React.
          I love building modern and responsive websites.
        </p>

        <img
          className="react-intro/src/assets/IMG_7335 (2).JPG"
          src=""
          alt="Profile"
        />

        <h2>My Skills</h2>

        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>

        <footer className="footer">
          <p>© 2026 Malik Amir - All Rights Reserved</p>
        </footer>

      </div>
    </>
  );
}

export default App;