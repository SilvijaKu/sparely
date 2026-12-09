
import { useState, useEffect } from 'react'

function ManoSkelbimai() {
  const [skelbimai, setSkelbimai] = useState([])
  const [klaida, setKlaida] = useState('')

  useEffect(() => {
    fetch('/api/mano_skelbimai.php')
      .then(r => r.json())
      .then(data => {
        if (data.klaida) {
          setKlaida(data.klaida)
        } else {
          setSkelbimai(data)
        }
      })
      .catch(() => setKlaida('Nepavyko gauti skelbimų'))
  }, [])

  async function pasalinti(id) {
    if (!window.confirm('Tikrai pašalinti skelbimą?')) return

    try {
      const atsakymas = await fetch('/api/trinti_skelbima.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ id })
      })

      const data = await atsakymas.json()

      if (atsakymas.ok) {
        setSkelbimai(skelbimai.filter(s => s.skelbimo_id != id))
      } else {
        alert(data.klaida)
      }
    } catch {
      alert('Nepavyko pašalinti skelbimo')
    }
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
          </nav>
        </div>
      </header>

      <main className="container my-ads">
        <div className="my-ads-header">
          <div>
            <h1>Mano skelbimai</h1>
            <p>Tvarkykite savo įkeltus skelbimus.</p>
          </div>

          <a href="/ikelti" className="btn-orange">
            Įkelti naują skelbimą
          </a>
        </div>

        {klaida && <p>{klaida}</p>}

        {!klaida && skelbimai.length === 0 && (
          <p>Skelbimų nėra.</p>
        )}

        {skelbimai.length > 0 && (
          <div className="my-ads-table">
            <table>
              <thead>
                <tr>
                  <th>Skelbimas</th>
                  <th>Kaina</th>
                  <th>Būsena</th>
                  <th>Veiksmai</th>
                </tr>
              </thead>

              <tbody>
                {skelbimai.map(s => (
                  <tr key={s.skelbimo_id}>
                    <td>
                      <div className="my-ad-name">
                        {s.nuotrauka && (
                          <img src={'/api/' + s.nuotrauka} alt="" />
                        )}

                        <div>
                          <strong>{s.pavadinimas}</strong>
                          <small>{s.ikelimo_data}</small>
                        </div>
                      </div>
                    </td>

                    <td>{Number(s.kaina)} €</td>

                    <td>
                      <span className="ad-status">
                        {s.busena}
                      </span>
                    </td>

                    <td>
                      <a
                        href={'/redaguoti/' + s.skelbimo_id}
                        className="edit-ad">Redaguoti
                      </a>

                      <button
                        className="delete-ad"
                        onClick={() => pasalinti(s.skelbimo_id)}
                      >
                        Pašalinti
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  )
}

export default ManoSkelbimai
