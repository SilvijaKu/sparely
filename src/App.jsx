
import { useState, useEffect } from 'react'
import './App.css'
import Registracija from './Registracija'
import Prisijungimas from './Prisijungimas'
import IkeltiSkelbima from './IkeltiSkelbima'
import Skelbimas from './Skelbimas'
import ManoSkelbimai from './ManoSkelbimai'
import RedaguotiSkelbima from './RedaguotiSkelbima'
import Admin from './Admin'

function App() {
  const [markes, setMarkes] = useState([])
  const [modeliai, setModeliai] = useState([])
  const [varikliai, setVarikliai] = useState([])
  const [kategorijos, setKategorijos] = useState([])
  const [skelbimai, setSkelbimai] = useState([])

  const [paieska, setPaieska] = useState('')
  const [marke, setMarke] = useState('')
  const [modelis, setModelis] = useState('')
  const [variklis, setVariklis] = useState('')
  const [metai, setMetai] = useState('')
  const [galia, setGalia] = useState('')
  const [kategorija, setKategorija] = useState('')
  const [bukle, setBukle] = useState('')
  const [kaina, setKaina] = useState('')

  const [vartotojas, setVartotojas] = useState(null)
  const [ieskota, setIeskota] = useState(false)
  const [kraunama, setKraunama] = useState(true)
  const [klaida, setKlaida] = useState('')

  useEffect(() => {
    fetch('/api/markes.php')
      .then(r => r.json())
      .then(data => setMarkes(data))

    fetch('/api/kategorijos.php')
      .then(r => r.json())
      .then(data => setKategorijos(data))

    fetch('/api/sesija.php')
      .then(r => r.json())
      .then(data => setVartotojas(data.vartotojas))

    gautiSkelbimus()
  }, [])

  async function gautiSkelbimus(filtrai = new URLSearchParams()) {
    setKraunama(true)
    setKlaida('')

    try {
      const atsakymas = await fetch('/api/skelbimai.php?' + filtrai)

      if (!atsakymas.ok) {
        throw new Error('Nepavyko gauti skelbimų')
      }

      const data = await atsakymas.json()
      setSkelbimai(data)
    } catch {
      setKlaida('Nepavyko įkelti skelbimų.')
    }

    setKraunama(false)
  }

  function pasirinktiMarke(e) {
    const id = e.target.value

    setMarke(id)
    setModelis('')
    setVariklis('')
    setGalia('')
    setModeliai([])
    setVarikliai([])

    if (id) {
      fetch('/api/modeliai.php?markes_id=' + id)
        .then(r => r.json())
        .then(data => setModeliai(data))
    }
  }

  function pasirinktiModeli(e) {
    const id = e.target.value

    setModelis(id)
    setVariklis('')
    setGalia('')
    setVarikliai([])

    if (id) {
      fetch('/api/varikliai.php?modelio_id=' + id)
        .then(r => r.json())
        .then(data => setVarikliai(data))
    }
  }

  function pasirinktiVarikli(e) {
    const id = e.target.value
    setVariklis(id)

    const v = varikliai.find(v => String(v.variklio_id) === id)
    setGalia(v ? String(v.galia_kw) : '')
  }

  function ieskoti(e) {
    e.preventDefault()

    const filtrai = new URLSearchParams()

    if (paieska.trim()) filtrai.set('q', paieska.trim())
    if (marke) filtrai.set('markes_id', marke)
    if (modelis) filtrai.set('modelio_id', modelis)
    if (variklis) filtrai.set('variklio_id', variklis)
    if (metai) filtrai.set('metai', metai)
    if (galia) filtrai.set('galia_kw', galia)
    if (kategorija) filtrai.set('kategorijos_id', kategorija)
    if (bukle) filtrai.set('bukle', bukle)
    if (kaina) filtrai.set('kaina', kaina)

    setIeskota(true)
    gautiSkelbimus(filtrai)
  }

  async function atsijungti() {
    const atsakymas = await fetch('/api/atsijungimas.php', {
      method: 'POST'
    })

    if (atsakymas.ok) {
      window.location.href = '/'
    }
  }

  // Puslapiai

  const path = window.location.pathname

  if (path === '/registracija') return <Registracija />
  if (path === '/prisijungimas') return <Prisijungimas />
  if (path === '/ikelti') return <IkeltiSkelbima />
  if (path === '/mano-skelbimai') return <ManoSkelbimai />
  if (path === '/admin') return <Admin />

  if (path.startsWith('/skelbimas/')) {
    return <Skelbimas id={path.split('/')[2]} />
  }

  if (path.startsWith('/redaguoti/')) {
    return <RedaguotiSkelbima id={path.split('/')[2]} />
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a href="/" className="logo">
            Spare<span>.ly</span>
          </a>

          <nav>
            <a href="/">Pagrindinis</a>

            {vartotojas ? (
              <>
                <a href="/mano-skelbimai">Mano skelbimai</a>

                {vartotojas.role === 'administratorius' && (
                  <a href="/admin">Administratorius</a>
                )}

                <button onClick={atsijungti}>Atsijungti</button>
              </>
            ) : (
              <>
                <a href="/prisijungimas">Prisijungti</a>
                <a href="/registracija">Registruotis</a>
              </>
            )}
          </nav>

          <a
            href={vartotojas ? '/ikelti' : '/prisijungimas'}
            className="btn-orange"
          >
            Įkelti skelbimą
          </a>
        </div>
      </header>

      <main className="container" id="pradzia">
        <section className="hero">
          <h1>Raskite tinkamą automobilio dalį</h1>
          <p>Naudotos automobilių dalys iš privačių pardavėjų</p>

          <form className="search-card" onSubmit={ieskoti}>
            <label>Paieška</label>
            <input
              type="text"
              placeholder="Ieškoti automobilio dalių..."
              value={paieska}
              onChange={e => setPaieska(e.target.value)}
            />

            <div className="filters">
              <div>
                <label>Markė</label>
                <select value={marke} onChange={pasirinktiMarke}>
                  <option value="">Visos markės</option>
                  {markes.map(m => (
                    <option key={m.markes_id} value={m.markes_id}>
                      {m.pavadinimas}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Modelis</label>
                <select
                  value={modelis}
                  onChange={pasirinktiModeli}
                  disabled={!marke}
                >
                  <option value="">Visi modeliai</option>
                  {modeliai.map(m => (
                    <option key={m.modelio_id} value={m.modelio_id}>
                      {m.pavadinimas}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Metai</label>
                <input
                  type="number"
                  placeholder="Visi metai"
                  min="1950"
                  max="2026"
                  value={metai}
                  onChange={e => setMetai(e.target.value)}
                />
              </div>

              <div>
                <label>Variklis</label>
                <select
                  value={variklis}
                  onChange={pasirinktiVarikli}
                  disabled={!modelis}
                >
                  <option value="">Visi varikliai</option>
                  {varikliai.map(v => (
                    <option key={v.variklio_id} value={v.variklio_id}>
                      {v.pavadinimas}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Galia (kW)</label>
                <input
                  type="number"
                  placeholder="Bet kokia galia"
                  min="0"
                  value={galia}
                  onChange={e => setGalia(e.target.value)}
                />
              </div>

              <div>
                <label>Kategorija</label>
                <select
                  value={kategorija}
                  onChange={e => setKategorija(e.target.value)}
                >
                  <option value="">Visos kategorijos</option>
                  {kategorijos.map(k => (
                    <option key={k.kategorijos_id} value={k.kategorijos_id}>
                      {k.pavadinimas}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Detalės būklė</label>
                <select value={bukle} onChange={e => setBukle(e.target.value)}>
                  <option value="">Bet kokia būklė</option>
                  <option value="Nauja">Nauja</option>
                  <option value="Naudota">Naudota</option>
                </select>
              </div>

              <div>
                <label>Kaina iki (€)</label>
                <input
                  type="number"
                  placeholder="Bet kokia kaina"
                  min="0"
                  value={kaina}
                  onChange={e => setKaina(e.target.value)}
                />
              </div>
            </div>

            <div className="search-bottom">
              <button type="submit" className="btn-orange">
                Ieškoti
              </button>
            </div>
          </form>
        </section>

        <section className="listings" id="skelbimai">
          <div className="section-title">
            <h2>{ieskota ? 'Paieškos rezultatai' : 'Naujausi skelbimai'}</h2>
            <p>Raskite reikiamą automobilio dalį</p>
          </div>

          {kraunama && <p>Kraunami skelbimai...</p>}
          {klaida && <p>{klaida}</p>}

          {!kraunama && !klaida && skelbimai.length === 0 && (
            <div className="empty">
              <h3>Skelbimų nerasta</h3>
              <p>Kol kas nėra skelbimų pagal pasirinktus kriterijus.</p>
            </div>
          )}

          {!kraunama && !klaida && (
            <div className="cards">
              {skelbimai.map(s => (
                <a
                  key={s.skelbimo_id}
                  href={'/skelbimas/' + s.skelbimo_id}
                  className="ad-card"
                >
                  <div className="ad-photo">
                    {s.nuotrauka ? (
                      <img
                        src={'/api/' + s.nuotrauka}
                        alt={s.pavadinimas}
                      />
                    ) : (
                      <span>Nuotraukos nėra</span>
                    )}
                  </div>

                  <div className="ad-info">
                    <h3>{s.pavadinimas}</h3>
                    <strong>{Number(s.kaina)} €</strong>
                    <p>{s.miestas}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  )
}

export default App
