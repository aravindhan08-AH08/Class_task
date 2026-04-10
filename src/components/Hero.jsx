import hero from "../assets/learn.png";

function Hero() {
    return (
        <div className="hero">
            <img src={hero} alt="hero" />

            <div className="hero-content">
                <h1>Introduce your product</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur.</p>

                <h3>Sign up</h3>
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <button>Sign up</button>
            </div>
        </div>
    );
}

export default Hero;