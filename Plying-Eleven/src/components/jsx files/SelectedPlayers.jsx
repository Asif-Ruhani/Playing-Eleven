import { RiDeleteBinLine } from "react-icons/ri";
import '../css files/SelectedPlayer.css'
const SelectedPlayers = ({selectedPlayer, handleRemovePlayers}) => {

    const {image,name,style}=selectedPlayer;
    return (
        <div>
            <div className="selected-player-container">
            <div className="player-info-container">
                <div><img className="selected-player-image" src={image} alt="player image" /></div>
                <div className="name-category-container">
                    <h2>{name}</h2>
                    <p>{style}</p>
                </div>
            </div>
            <RiDeleteBinLine className="delete-button" onClick={()=> handleRemovePlayers(selectedPlayer)}/>
        </div>
        </div>
    );
};

export default SelectedPlayers;