import React, { useState } from 'react'
export default function Order(){
  const [form,setForm]=useState({name:'', item:'', notes:''})
  function submit(e){
    e.preventDefault()
    alert('Rendelés leadva (demó). Később valós időben megy az adminra!')
    setForm({name:'',item:'',notes:''})
  }
  return (
    <div className='card'>
      <h2>Rendelés</h2>
      <form onSubmit={submit}>
        <label>Név
          <input className='input' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder='Add meg a neved' />
        </label>
        <br/><br/>
        <label>Étel / ital
          <input className='input' value={form.item} onChange={e=>setForm({...form,item:e.target.value})} placeholder='Pl.: Hamburger, Fagyi' />
        </label>
        <br/><br/>
        <label>Megjegyzés
          <input className='input' value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder='Szósz nélkül, extra sajt…' />
        </label>
        <br/><br/>
        <button className='btn' type='submit'>Rendelés leadása</button>
      </form>
    </div>
  )
}
