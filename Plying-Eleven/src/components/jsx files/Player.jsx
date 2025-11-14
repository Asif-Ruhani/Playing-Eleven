
import { IoPersonSharp } from "react-icons/io5";
import { FaFlag } from "react-icons/fa";
import '../css files/Player.css'
const Player = ({ player, handleChoosePlayers }) => {

    const { name, image, country, category, rating, style, price } = player;
    return (
        
            <div className="player-container">
                <div className="player-image-container"><img className="player-image" src={image} alt="Player image" /></div>

                <div className="player-name">
                    <IoPersonSharp className="player-icon"/>
                    <h1>{name}</h1>
                </div>

                <div className="flag-category-container">
                    <div className="flag-country-container">
                    <FaFlag />
                    <p>{country}</p>
                </div>
                <div className="category-container">{category}</div>
                </div>

                <hr className="horizontal-line" />

                <div className="rating-container">
                    <h2>Rating</h2>
                    <h2>{rating}</h2>
                </div>

                <div>
                    <p className="style-container">{style}</p>
                </div>

                <div className="price-and-choose-button-container">
                    <div className="Price-container">
                        <h3>Price: </h3>
                        <p>${price}</p>
                    </div>
                    <button className="choose-button" onClick={()=> handleChoosePlayers(player)}>Choose Player</button>
                </div>

                

            </div>
        
    );
};

export default Player;