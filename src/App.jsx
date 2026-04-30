import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CryptoJS from "crypto-js";

function App() {
  const [count, setCount] = useState(0)

  const cifrar = (texto) => {
    var textoCifrado = CryptoJS.AES.encrypt(texto, '12345678').toString();
    return textoCifrado;
  }
  const descifrar = (texto) => {
    var bytes = CryptoJS.AES.decrypt(texto, '12345678');
    var textoDescifrado = bytes.toString(CryptoJS.enc.Utf8);
    return textoDescifrado; 
  }

  const [textoPlano, setTextoPlano] = useState('')
  const [textoCifrado, setTextoCifrado] = useState('')
  const [textoDescifrado, setTextoDescifrado] = useState('')

  const manejarCifrado = () => {
    if (textoPlano.trim() === '') {
      alert('Escribe')
      return
    }
    
    const cifrado = CryptoJS.AES.encrypt(textoPlano, '12345678').toString()
    setTextoCifrado(cifrado)
    setTextoDescifrado('')
  }

  const manejarDescifrado = () => {
    if (textoCifrado.trim() === ''){
      alert('Escribe')
      return
    }

    const bytes = CryptoJS.AES.decrypt(textoCifrado, '12345678')
    const descifrado = bytes.toString(CryptoJS.enc.Utf8)
    setTextoDescifrado(descifrado)
  }
  return (
    <>
      <div className="App">
        <h1>Formulario de Cifrado y Descifrado</h1>

      <label>Introduce un texto plano:</label>
      <br />
      <input
        type="text"
        value={textoPlano}
        onChange={(e) => setTextoPlano(e.target.value)}
        placeholder="Escribe aquí tu texto"
      />
      <br /><br />

      <button onClick={manejarCifrado}>Cifrar texto</button>

      <p><strong>Texto cifrado:</strong> {textoCifrado}</p>

      <button onClick={manejarDescifrado}>Descifrar texto</button>

      <p><strong>Texto original:</strong> {textoDescifrado}</p>
      </div>
    </>
  )
}

export default App
