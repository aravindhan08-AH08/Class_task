import logo from "../assets/logo2.png";
import insta from "../assets/insta.png";
import facebook from "../assets/facebook.png";

function Footer() {
    return (
        <>
            <div className='footer'>
                <div>
                    <h1>Get access</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur,</p>
                </div>

                <div>
                    <h3>Sign up</h3>
                    <input type="text" placeholder='Name' />
                    <input type="email" placeholder='Email' />
                    <button>Sign Up</button>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="navbar-logo">
                    <img src={logo} alt="logo" width="32" height="32" style={{ filter: "invert(1)" }} />
                    <h2>LOGO</h2>
                </div>

                <div className="navbar-social">
                    <img src={insta} width="22" alt="instagram" />
                    <img src={facebook} width="22" alt="facebook" />
                </div>
            </div>
        </>
    );
}

export default Footer;