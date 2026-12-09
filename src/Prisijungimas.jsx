
import { useState } from 'react'

function Prisijungimas() {
  const [elPastas, setElPastas] = useState('')
  const [slaptazodis, setSlaptazodis] = useState('')
  const [klaida, setKlaida] = useState('')

  async function prisijungti(e) {
    e.preventDefault()

    const atsakymas = await fetch('/api/prisijungimas.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        el_pastas: elPastas,
        slaptazodis
      })
    })

    const data = await atsakymas.json()

    if (atsakymas.ok) {
      window.location.href = '/'
    } else {
      setKlaida(data.klaida)
    }
  }

  return (
    <main className="container">
      <div className="register-box">
        <a href="/" className="logo">
          Spare<span>.ly</span>
        </a>

        <h2>Prisijungti</h2>

        <form onSubmit={prisijungti}>
          <label>El. paštas</label>
          <input
            type="email"
            required
            value={elPastas}
            onChange={e => setElPastas(e.target.value)}
          />

          <label>Slaptažodis</label>
          <input
            type="password"
            required
            value={slaptazodis}
            onChange={e => setSlaptazodis(e.target.value)}
          />

          <button className="btn-orange">
            Prisijungti
          </button>
        </form>

        {klaida && <p>{klaida}</p>}

        <p>
          Neturite paskyros?{' '}
          <a href="/registracija">Registruotis</a>
        </p>
      </div>
    </main>
  )
}

export default Prisijungimas
