import './Menubar.css';

const Menubar = () => {
  return (
    <nav className="menubar">
      <h2>Course Management</h2>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  );
};

export default Menubar;
