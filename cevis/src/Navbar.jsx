import Dog from "./dog.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
            <img src={Dog} alt="Cleaning service" />
            <h1>Cevis Cleaning</h1>
        </div>

      <div>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
