import React from 'react'
const items = [
  {name:'Hamburger', price:1500, emoji:'🍔'},
  {name:'Hot-dog', price:1200, emoji:'🌭'},
  {name:'Sültkrumpli', price:800, emoji:'🍟'},
  {name:'Fagylalt', price:500, emoji:'🍦'}
]
export default function Menu(){
  return (
    <div>
      <h2>Étlap</h2>
      <div className='grid'>
        {items.map((it)=> (
          <div className='card' key={it.name}>
            <div style={{fontSize:32}}>{it.emoji}</div>
            <div style={{fontWeight:600}}>{it.name}</div>
            <div>{it.price.toLocaleString('hu-HU')} Ft</div>
          </div>
        ))}
      </div>
    </div>
  )
}
