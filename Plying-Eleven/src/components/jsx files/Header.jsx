
import { BsCoin } from "react-icons/bs";
import '../css files/Header.css'

const Header = ({coins}) => {
    return (
        <div className="header-container">
            <div className="logo-container">
            <img src="https://i.ibb.co/pBzb5VjH/logo.png" alt="Website Logo"/>
            </div>

            <div className="header-feature-container">
                <a href="">Home</a>
                <a href="">Fixture</a>
                <a href="">Teams</a>
                <a href="">Schedules</a>

                <button className="coin-button">
                    <span> {coins}</span>
                    <span>Coins</span>
                    <BsCoin className="Coin-icon"/>
                </button>

            </div>
        </div>
    );
};

export default Header;