
import { useState, useEffect } from 'react'

function RedaguotiSkelbima({ id }) {
  const [duomenys, setDuomenys] = useState(null)
  const [markes, setMarkes] = useState([])
  const [modeliai, setModeliai] = useState([])
  const [varikliai, setVarikliai] = useState([])
  const [kategorijos, setKategorijos] = useState([])
  const [klaida, setKlaida] = useState('')

  useEffect(() => {
    async function gauti() {
      const s = await fetch('/api/redaguoti.php?id=' + id)
        .then(r => r.json())

      if (s.klaida) {
        setKlaida(s.klaida)
        return
      }

      const m = await fetch('/api/markes.php').then(r => r.json())
      const k = await fetch('/api/kategorijos.php').then(r => r.json())
      const mo = await fetch('/api/modeliai.php?markes_id=' + s.markes_id)
        .then(r => r.json())
      const v = await fetch('/api/varikliai.php?modelio_id=' + s.modelio_id)
        .then(r => r.json())

      setDuomenys(s)
      setMarkes(m)
      setKategorijos(k)
      setModeliai(mo)
      setVarikliai(v)
    }

    gauti()
  }, [id])

  function keisti(e) {
    setDuomenys({
      ...duomenys,
      [e.target.name]: e.target.value
    })
  }

  function pasirinktiMarke(e) {
    const markes_id = e.target.value

    setDuomenys({
      ...duomenys,
      markes_id,
      modelio_id: '',
      variklio_id: ''
    })

    setModeliai([])
    setVarikliai([])

    if (markes_id) {
      fetch('/api/modeliai.php?markes_id=' + markes_id)
        .then(r => r.json())
        .then(data => setModeliai(data))
    }
  }

  function pasirinktiModeli(e) {
    const modelio_id = e.target.value

    setDuomenys({
      ...duomenys,
      modelio_id,
      variklio_id: ''
    })

    setVarikliai([])

    if (modelio_id) {
      fetch('/api/varikliai.php?modelio_id=' + modelio_id)
        .then(r => r.json())
        .then(data => setVarikliai(data))
    }
  }

  async function issaugoti(e) {
    e.preventDefault()
    setKlaida('')

    const forma = new FormData(e.currentTarget)
    forma.append('id', id)

    const atsakymas = await fetch('/api/redaguoti.php', {
      method: 'POST',
      body: forma
    })

    const data = await atsakymas.json()

    if (data.sekme) {
      window.location.href = '/mano-skelbimai'
    } else {
      setKlaida(data.klaida)
    }
  }

  if (!duomenys) return <p>{klaida || 'Kraunama...'}</p>

  const pasirinktasVariklis = varikliai.find(
    v => String(v.variklio_id) === String(duomenys.variklio_id)
  )

  const nuotraukos = duomenys.nuotraukos || []

  return (
    <main className="upload-page">
      <a href="/" className="logo">
        Spare<span>.ly</span>
      </a>

      <a href="/mano-skelbimai" className="upload-back">
        Grįžti į mano skelbimus
      </a>

      <h1>Redaguoti skelbimą</h1>
      <p>Pakeiskite skelbimo informaciją.</p>

      <form onSubmit={issaugoti}>
        <section className="upload-card">
          <h2>Pagrindinė informacija</h2>

          <label>Skelbimo pavadinimas</label>
          <input
            name="pavadinimas"
            value={duomenys.pavadinimas}
            onChange={keisti}
            required
          />

          <label>Aprašymas</label>
          <textarea
            name="aprasymas"
            rows="5"
            value={duomenys.aprasymas}
            onChange={keisti}
            required
          />

          <label>Kaina (€)</label>
          <input
            type="number"
            name="kaina"
            step="0.01"
            min="0"
            value={duomenys.kaina}
            onChange={keisti}
            required
          />

          <label>Miestas</label>
          <input
            name="miestas"
            value={duomenys.miestas}
            onChange={keisti}
            required
          />
        </section>

        <section className="upload-card">
          <h2>Automobilio informacija</h2>

          <div className="upload-grid">
            <div>
              <label>Markė</label>
              <select value={duomenys.markes_id} onChange={pasirinktiMarke} required>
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
                value={duomenys.modelio_id}
                onChange={pasirinktiModeli}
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
                value={duomenys.metai}
                onChange={keisti}
                required
              />
            </div>

            <div>
              <label>Variklis</label>
              <select
                name="variklio_id"
                value={duomenys.variklio_id || ''}
                onChange={keisti}
              >
                <option value="">Nenurodytas</option>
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
              <select name="bukle" value={duomenys.bukle} onChange={keisti}>
                <option value="Nauja">Nauja</option>
                <option value="Naudota">Naudota</option>
              </select>
            </div>

            <div>
              <label>Dalies kategorija</label>
              <select
                name="kategorijos_id"
                value={duomenys.kategorijos_id}
                onChange={keisti}
                required
              >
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

          {nuotraukos.length > 0 && (
            <>
              <p>Jau įkeltos nuotraukos:</p>

              <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                margin: '15px 0'
              }}>
                {nuotraukos.map(n => (
                  <img
                    key={n.nuotraukos_id}
                    src={'/api/' + n.failo_kelias}
                    alt="Skelbimo nuotrauka"
                    style={{
                      width: '100px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '5px'
                    }}
                  />
                ))}
              </div>
            </>
          )}

          <label>Pridėti nuotraukų</label>
          <input
            type="file"
            name="nuotraukos[]"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={nuotraukos.length >= 5}
          />

          <p>
            Galima pridėti dar {5 - nuotraukos.length} nuotraukų.
            Maksimalus vienos nuotraukos dydis – 5 MB.
          </p>
        </section>

        {klaida && <p style={{ color: 'red' }}>{klaida}</p>}

        <div className="upload-actions">
          <a href="/mano-skelbimai" className="cancel-button">
            Atšaukti
          </a>

          <button type="submit" className="btn-orange">
            Išsaugoti pakeitimus
          </button>
        </div>
      </form>
    </main>
  )
}

export default RedaguotiSkelbima
