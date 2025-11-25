import React from 'react'
import CardCoin from './CardCoin'

function ListCoins({coinsData}) {
  return (
    <div>
      {coinsData.map((coin,index)=>{
        return(
            <CardCoin 
            key={index} img={coin.image} 
            name={coin.name} price={coin.current_price} />
        );
      })}
    </div>
  )
}

export default ListCoins
