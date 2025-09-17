import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { LC, NC, SC, UC } from './data/PassChar'

function App() {

  let [uppercase , setuppercase] = useState(false)
  let [lowcase , setlowcase] = useState(false)
  let [number , setnumber] = useState(false)
  let [symbols , setsymbols] = useState(false)
  let [ passwordlen , setpasswaodlenth] = useState(10)
  let [fpass,setpass] = useState('')

let createpassward = () => {
      let finalpass = ''
      let charset = ''
      if(uppercase || lowcase || number || symbols ){
         if(uppercase) charset += UC
         if(lowcase) charset += LC
         if(number) charset += NC
         if(symbols) charset +=  SC

         for(let i = 0 ; i < passwordlen; i++){
             finalpass += charset.charAt(Math.floor(Math.random()*charset.length))
         }

         setpass(finalpass)
      }
      else{
        alert("Please one CheckBox are use ")
      }
}

let copypass = () => {
  navigator.clipboard.writeText(fpass)
}

  return (
    <>
      <div className='passwordbox'>
        <h2>Password Generator</h2>
        <div className='passwordin'>
          <input type="text" readOnly value={fpass}/>
          <button onClick={copypass}>Copy</button>
        </div>

        <div className="passlenth">
          <label htmlFor="">PassWord length</label>
          <input type="number" id='numberp' value={passwordlen} max={20}  min={10} onChange={(event) => setpasswaodlenth(event.target.value)}/>
        </div>

        <div className="passlenth">
          <label htmlFor="">Include uppercase letters</label>
          <input type="checkbox" checked={uppercase} onChange={() => setuppercase(!uppercase)} />
        </div>

        <div className="passlenth">
          <label htmlFor="">Include lowercase letters</label>
          <input type="checkbox" checked={lowcase} onChange={() => setlowcase(!lowcase)} />
        </div>

        <div className="passlenth">
          <label htmlFor="">Include number</label>
          <input type="checkbox" checked={number} onChange={() => setnumber(!number)} />
        </div>

        <div className="passlenth">
          <label htmlFor="">Include symbole</label>
          <input type="checkbox" checked={symbols} onChange={() => setsymbols(!symbols)} />
        </div>

        <button className='btn' onClick={createpassward}>
             Generate passwaord 
        </button>

      </div>
    </>
  )
}

export default App
