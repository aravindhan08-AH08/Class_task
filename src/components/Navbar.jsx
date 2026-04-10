import logo from "../assets/logo2.png";
import insta from "../assets/insta.png";
import facebook from "../assets/facebook.png";

function Navbar() {
  return (
    <div className="navbar">

      <div className="navbar-logo">
        <img src={logo} alt="logo" width="32" height="32" style={{ filter: "invert(1)" }} />
        <h2>LOGO</h2>
      </div>

      <div className="navbar-social">
        <img src={insta} width="22" alt="instagram" />
        <img src={facebook} width="22" alt="facebook" />
      </div>

    </div>
  );
}

export default Navbar;