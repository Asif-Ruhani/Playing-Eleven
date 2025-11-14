import { useEffect, useState } from 'react';
import '../css files/Players.css'
import '../css files/Player.css'
import Player from './Player';
import SelectedPlayers from './SelectedPlayers';
import '../css files/SelectedPlayer.css'
import { ToastContainer, toast } from 'react-toastify';


const Players = ({ handleBuyPlayers, handleDeletedPlayers }) => {

    const [players, setPlayers] = useState([]);
    const [selectedPlayers, setSelectedPlayers] = useState([]);
    const [showSelected, setShowSelected] = useState(false);
    const [selectedPlayerId, setSelectedPlayerId] = useState([]);


    useEffect(() => {
        fetch('data.json')
            .then(res => res.json())
            .then(data => setPlayers(data));
    }, [])




    function handleChoosePlayers(player) {

        if (selectedPlayers.length >= 6) {
            toast.error('You cannot select more than 6 players');
            return;
        }

        else {
            // Check if player is already selected
            if (selectedPlayerId.includes(player.id)) {
                toast.error('Already Selected');
                return;
            }

            else {

                if (!handleBuyPlayers(player.price)) {
                    toast.error('Insufficient Balance')
                    return;
                }

                else {
                    // Add player if not already selected
                    const newSelectedPlayers = [...selectedPlayers, player];
                    setSelectedPlayers(newSelectedPlayers);

                    const newSelectedPlayerId = [...selectedPlayerId, player.id];
                    setSelectedPlayerId(newSelectedPlayerId);

                    toast.success(`${player.name} has been selected`);
                    // console.log('selected players are: ', newSelectedPlayerId);
                }
            }
        }
    }



    function handleRemovePlayers(player){
        const updateSelectedPlayer=selectedPlayers.filter(selectedPlayer => selectedPlayer.id !== player.id)

        if(handleDeletedPlayers(player.price)){
            toast.success('Payment Recovered')
            setSelectedPlayers(updateSelectedPlayer);
        }
        else{
            toast.error('Internal Issue')
        }

        
    }




    return (
        <div className='main-container'>
            <div className="div1">
                <div><h1>{`${showSelected ? 'Selected Players' : 'Available Players'}`}</h1></div>
                <div>

                    <button className={`${!showSelected ? 'change-available-button-background-color' : 'available-button'}`}
                        onClick={() => setShowSelected(false)}
                    >Available</button>

                    <button className={ `${showSelected ? 'change-selected-button-background-color' : 'selected-button'}`}
                        onClick={() => setShowSelected(true)}
                    >Selected ({selectedPlayers.length})</button>

                </div>
            </div>

            {
                !showSelected && (
                    <div className='Players-container'>
                        {
                            players.map(player => <Player
                                key={player.id}
                                player={player}
                                handleChoosePlayers={handleChoosePlayers}
                                handleRemovePlayers={handleRemovePlayers}
                            ></Player>)
                        }
                    </div>
                )
            }


            {
                showSelected && (
                    <div>
                        {
                            selectedPlayers.map(selectedPlayer => <SelectedPlayers
                                key={selectedPlayer.id}
                                selectedPlayer={selectedPlayer}
                                handleRemovePlayers={handleRemovePlayers}
                            ></SelectedPlayers>)
                        }
                    </div>
                )
            }

            <ToastContainer
                position='top-center'
                autoClose={3000}
            />


        </div>
    );
};

export default Players;