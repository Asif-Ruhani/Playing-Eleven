
import '../css files/Footer.css'
const Footer = () => {
    return (
        <div>
            <div className="Subscribe-container">
                <h1>Subscribe to our Newsletter</h1>
                <p>get the latest updates and news right in you inbox!</p>
                <div>
                    <input type="text" placeholder='Enter your email' />
                    <button>Subscribe</button>
                </div>
            </div>

            <div className='footer-feature-container'>
                <img src="https://i.ibb.co/M5CpjPBY/logo-footer.png" alt="Footer Logo" />
                <div className='about-services-subscibe-container'>
                    <div>
                        <h2>About Us</h2>
                        <p className='footer-text-color'>
                            We are passionate team <br />
                            Dedicated to providing the best <br />
                            services to our customers
                        </p>

                    </div>
                    <div>
                        <h2>Quick Links</h2>
                        <ul className='footer-text-color'> 
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <h1>Subscribe </h1>
                        <p className='footer-text-color'>get the latest updates and news right in you inbox!</p>
                        <div>
                            <input className='input-field' type="text" placeholder='Enter your email' />
                            <button className='Subscribe-button'>Subscribe</button>
                        </div>
                    </div>
                </div>
                <hr className='footer-horizontal-line' />
                <p className='footer-text-color'>2025 Our company all rights reserved</p>
            </div>

        </div>
    );
};

export default Footer;