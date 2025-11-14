
import { useState } from 'react'
import './App.css'
import Banner from './components/jsx files/Banner'
import Header from './components/jsx files/Header'
import Players from './components/jsx files/Players'
import Footer from './components/jsx files/Footer'

// https://playing-eleven.surge.sh/

function App() {

  const [coins, setCoins] = useState(0);

  function handleCoins() {
    const totalCoins = coins + 1200000;
    setCoins(totalCoins);
    console.log(totalCoins)
  }


  function handleBuyPlayers(price) {
    if (coins >= price) {
      const remainingCoins = coins - price;
      setCoins(remainingCoins);
      return true;
    }

    else {
      return false;
    }
  }


  function handleDeletedPlayers(price){
    const updatedCoins= coins + price;
    setCoins(updatedCoins);
    return true;
  }


  return (
    <>

      <Header
        coins={coins}
      ></Header>

      <Banner
        handleCoins={handleCoins}
      ></Banner>


      <Players
        coins={coins}
        handleBuyPlayers={handleBuyPlayers}
        handleDeletedPlayers={handleDeletedPlayers}
      ></Players>

      <Footer></Footer>

    </>
  )
}

export default App
