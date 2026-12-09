
import { useState, useEffect } from 'react'

function Admin() {
  const [skelbimai, setSkelbimai] = useState([])
  const [vartotojai, setVartotojai] = useState([])
  const [klaida, setKlaida] = useState('')

  useEffect(() => {
    gautiDuomenis()
  }, [])

  async function gautiDuomenis() {
    try {
      const atsakymas = await fetch('/api/admin.php')
      const data = await atsakymas.json()

      if (!atsakymas.ok) {
        setKlaida(data.klaida)
        return
      }

      setSkelbimai(data.skelbimai)
      setVartotojai(data.vartotojai)
      setKlaida('')
    } catch {
      setKlaida('Nepavyko gauti duomenų')
    }
  }

  async function atliktiVeiksma(veiksmas, id) {
    if (
      (veiksmas === 'pasalinti' || veiksmas === 'blokuoti') &&
      !window.confirm('Ar tikrai norite atlikti šį veiksmą?')
    ) return

    try {
      const atsakymas = await fetch('/api/admin.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ veiksmas, id })
      })

      const data = await atsakymas.json()

      if (atsakymas.ok) {
        gautiDuomenis()
      } else {
        alert(data.klaida)
      }
    } catch {
      alert('Veiksmo atlikti nepavyko')
    }
  }

  async function atsijungti() {
    await fetch('/api/atsijungimas.php', { method: 'POST' })
    window.location.href = '/'
  }

  function busenosKlase(busena) {
    if (busena === 'Aktyvus') return 'admin-status-active'
    if (busena === 'Tikrinamas') return 'admin-status-pending'
    return 'admin-status-blocked'
  }

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-inner">
          <a href="/" className="logo">
            Spare<span>.ly</span>
          </a>

          <nav className="admin-nav">
            <a href="/">Pagrindinis</a>
            <a href="/mano-skelbimai">Mano paskyra</a>
            <a href="/admin" className="admin-nav-active">
              Administratoriaus aplinka
            </a>
            <button onClick={atsijungti}>Atsijungti</button>
          </nav>

          <a href="/ikelti" className="btn-orange">
            Įkelti skelbimą
          </a>
        </div>
      </header>

      <main className="container admin-page">
        <h1>Administratoriaus aplinka</h1>
        <p>Skelbimų ir vartotojų valdymas.</p>

        {klaida && <p>{klaida}</p>}

        {!klaida && (
          <>
            <h2>Skelbimų moderavimas</h2>

            <div className="my-ads-table">
              <table>
                <thead>
                  <tr>
                    <th>Skelbimo pavadinimas</th>
                    <th>Pardavėjas</th>
                    <th>Data</th>
                    <th>Būsena</th>
                    <th>Veiksmai</th>
                  </tr>
                </thead>

                <tbody>
                  {skelbimai.map(s => (
                    <tr key={s.skelbimo_id}>
                      <td><strong>{s.pavadinimas}</strong></td>
                      <td>{s.pardavejas}</td>
                      <td>{s.ikelimo_data}</td>

                      <td>
                        <span className={'admin-status ' + busenosKlase(s.busena)}>
                          {s.busena === 'Tikrinamas'
                            ? 'Laukia patvirtinimo'
                            : s.busena}
                        </span>
                      </td>

                      <td>
                        <div className="admin-actions">
                          <a
                            href={'/skelbimas/' + s.skelbimo_id}
                            className="edit-ad"
                          >
                            Peržiūrėti
                          </a>

                          {s.busena === 'Tikrinamas' && (
                            <button
                              className="approve-ad"
                              onClick={() => atliktiVeiksma('patvirtinti', s.skelbimo_id)}
                            >
                              Patvirtinti
                            </button>
                          )}

                          <button
                            className="delete-ad"
                            onClick={() => atliktiVeiksma('pasalinti', s.skelbimo_id)}
                          >
                            Pašalinti
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Vartotojų valdymas</h2>

            <div className="my-ads-table">
              <table>
                <thead>
                  <tr>
                    <th>Vardas ir pavardė</th>
                    <th>El. paštas</th>
                    <th>Būsena</th>
                    <th>Veiksmai</th>
                  </tr>
                </thead>

                <tbody>
                  {vartotojai.map(v => (
                    <tr key={v.vartotojo_id}>
                      <td><strong>{v.vardas} {v.pavarde}</strong></td>
                      <td>{v.el_pastas}</td>

                      <td>
                        <span className={'admin-status ' + busenosKlase(v.busena)}>
                          {v.busena}
                        </span>
                      </td>

                      <td>
                        {v.role !== 'administratorius' &&
                          v.busena !== 'Užblokuotas' && (
                            <button
                              className="delete-ad"
                              onClick={() => atliktiVeiksma('blokuoti', v.vartotojo_id)}
                            >
                              Blokuoti
                            </button>
                          )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      <footer className="admin-footer">
        <div className="admin-footer-inner">
          <span>© 2026 Spare.ly</span>
          <span>Nemokami automobilių dalių skelbimai Lietuvoje.</span>
        </div>
      </footer>
    </>
  )
}

export default Admin
