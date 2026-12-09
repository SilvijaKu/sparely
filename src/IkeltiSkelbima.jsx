
import { useState, useEffect } from 'react'

function IkeltiSkelbima() {
  const [markes, setMarkes] = useState([])
  const [modeliai, setModeliai] = useState([])
  const [varikliai, setVarikliai] = useState([])
  const [kategorijos, setKategorijos] = useState([])

  const [marke, setMarke] = useState('')
  const [modelis, setModelis] = useState('')
  const [variklis, setVariklis] = useState('')
  const [zinute, setZinute] = useState('')
  const [siunciama, setSiunciama] = useState(false)

  useEffect(() => {
    fetch('/api/markes.php')
      .then(r => r.json())
      .then(data => setMarkes(data))

    fetch('/api/kategorijos.php')
      .then(r => r.json())
      .then(data => setKategorijos(data))
  }, [])

  function pasirinktiMarke(e) {
    const id = e.target.value

    setMarke(id)
    setModelis('')
    setVariklis('')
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
    setVarikliai([])

    if (id) {
      fetch('/api/varikliai.php?modelio_id=' + id)
        .then(r => r.json())
        .then(data => setVarikliai(data))
    }
  }

  const pasirinktasVariklis = varikliai.find(
    v => String(v.variklio_id) === variklis
  )

  async function ikelti(e) {
    e.preventDefault()
    setSiunciama(true)
    setZinute('')

    try {
      const atsakymas = await fetch('/api/ikelti.php', {
        method: 'POST',
        body: new FormData(e.currentTarget)
      })

      const data = await atsakymas.json()
      setZinute(data.zinute || data.klaida || 'Skelbimas įkeltas')

    } catch {
      setZinute('Nepavyko įkelti skelbimo')
    }

    setSiunciama(false)
  }

  return (
    <main className="upload-page">
      <a href="/" className="logo">
        Spare<span>.ly</span>
      </a>

      <a href="/#skelbimai" className="upload-back">
        Grįžti į skelbimus
      </a>

      <h1>Įkelti skelbimą</h1>
      <p>Užpildykite informaciją apie parduodamą automobilio dalį.</p>

      <form onSubmit={ikelti}>
        <section className="upload-card">
          <h2>Pagrindinė informacija</h2>

          <label>Skelbimo pavadinimas</label>
          <input
            name="pavadinimas"
            placeholder="Pavyzdžiui, BMW 5 serijos priekinis žibintas"
            required
          />

          <label>Aprašymas</label>
          <textarea
            name="aprasymas"
            rows="5"
            placeholder="Aprašykite detalės būklę ir kitą informaciją"
            required
          />

          <label>Kaina (€)</label>
          <input type="number" name="kaina" min="0" step="0.01" required />

          <label>Miestas</label>
          <input name="miestas" placeholder="Vilnius" required />
        </section>

        <section className="upload-card">
          <h2>Automobilio informacija</h2>

          <div className="upload-grid">
            <div>
              <label>Markė</label>
              <select value={marke} onChange={pasirinktiMarke} required>
                <option value="">Pasirinkite markę</option>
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
                name="modelio_id"
                value={modelis}
                onChange={pasirinktiModeli}
                disabled={!marke}
                required
              >
                <option value="">Pasirinkite modelį</option>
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
                name="metai"
                placeholder="2005"
                min="1950"
                max="2026"
                required
              />
            </div>

            <div>
              <label>Variklis</label>
              <select
                name="variklio_id"
                value={variklis}
                onChange={e => setVariklis(e.target.value)}
                disabled={!modelis}
              >
                <option value="">Pasirinkite variklį</option>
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
                value={pasirinktasVariklis?.galia_kw || ''}
                placeholder="Pagal variklį"
                readOnly
              />
            </div>

            <div>
              <label>Detalės būklė</label>
              <select name="bukle" defaultValue="" required>
                <option value="">Pasirinkite būklę</option>
                <option value="Nauja">Nauja</option>
                <option value="Naudota">Naudota</option>
              </select>
            </div>

            <div>
              <label>Dalies kategorija</label>
              <select name="kategorijos_id" defaultValue="" required>
                <option value="">Pasirinkite kategoriją</option>
                {kategorijos.map(k => (
                  <option key={k.kategorijos_id} value={k.kategorijos_id}>
                    {k.pavadinimas}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="upload-card">
          <h2>Nuotraukos</h2>

          <label>Įkelti nuotraukas</label>
          <input
            type="file"
            name="nuotraukos[]"
            accept="image/jpeg,image/png,image/webp"
            multiple
          />
          <p>Galite pasirinkti iki 5 nuotraukų.</p>
        </section>

        <div className="upload-actions">
          <a href="/" className="cancel-button">Atšaukti</a>

          <button className="btn-orange" disabled={siunciama}>
            {siunciama ? 'Įkeliama...' : 'Paskelbti skelbimą'}
          </button>
        </div>

        {zinute && <p>{zinute}</p>}
      </form>
    </main>
  )
}

export default IkeltiSkelbima
