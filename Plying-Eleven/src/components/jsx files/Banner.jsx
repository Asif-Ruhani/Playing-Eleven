import '../css files/Banner.css'
const Banner = ({handleCoins}) => {
    return (
        <div className='banner-container'>
            <img className="banner-icon-image" src="https://i.ibb.co/Hpf0Q68W/banner-main.png" alt="Banner Image"/>
            <h1>Assemble Your Ultimate Dream11 Cricket Team</h1>
            <p>Beyound Boundaries, Beyound Limits</p>
            <button className="banner-button" onClick={handleCoins}>Claim Free Credit</button>
        </div>
    );
};

export default Banner;