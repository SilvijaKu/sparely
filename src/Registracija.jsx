import { useState } from 'react'

function Registracija() {
  const [duomenys, setDuomenys] = useState({
    vardas: '',
    pavarde: '',
    el_pastas: '',
    telefonas: '',
    slaptazodis: ''
  })

  const [zinute, setZinute] = useState('')
  const [siunciama, setSiunciama] = useState(false)

  function keisti(e) {
    setDuomenys({
      ...duomenys,
      [e.target.name]: e.target.value
    })
  }

  async function registruotis(e) {
    e.preventDefault()
    setZinute('')
    setSiunciama(true)

    try {
      const atsakymas = await fetch('/api/registracija.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(duomenys)
      })

      const rezultatas = await atsakymas.json()

      if (atsakymas.ok) { 
        window.location.href = '/prisijungimas'
        return
      } else {
        setZinute(rezultatas.klaida)
      }

    } catch (klaida) {
      setZinute('Nepavyko prisijungti prie serverio')
      console.log(klaida)
    }

    setSiunciama(false)
  }

  return (
    <main className="container">
      <div className="register-box">

        <a href="/" className="logo">
          Spare<span>.ly</span>
        </a>

        <h2>Registruotis</h2>
        <p>Susikurkite savo Spare.ly paskyrą</p>

        <form onSubmit={registruotis}>
          <label>Vardas</label>
          <input name="vardas" required
            value={duomenys.vardas} onChange={keisti} />

          <label>Pavardė</label>
          <input name="pavarde" required
            value={duomenys.pavarde} onChange={keisti} />

          <label>El. paštas</label>
          <input type="email" name="el_pastas" required
            value={duomenys.el_pastas} onChange={keisti} />

          <label>Telefonas</label>
          <input name="telefonas"
            value={duomenys.telefonas} onChange={keisti} />

          <label>Slaptažodis</label>
          <input type="password" name="slaptazodis" 
          required value={duomenys.slaptazodis} onChange={keisti} />

          <button className="btn-orange" disabled={siunciama}>
            {siunciama ? 'Registruojama...' : 'Registruotis'}
          </button>
        </form>

        {zinute && <p>{zinute}</p>}
      </div>
    </main>
  )
}

export default Registracija
