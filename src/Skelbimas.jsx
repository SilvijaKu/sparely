
import { useState, useEffect } from 'react'

function Skelbimas({ id }) {
  const [skelbimas, setSkelbimas] = useState(null)
  const [nuotrauka, setNuotrauka] = useState(0)
  const [rodytiTel, setRodytiTel] = useState(false)
  const [klaida, setKlaida] = useState('')

  useEffect(() => {
    fetch('/api/skelbimas.php?id=' + id)
      .then(r => r.json())
      .then(data => {
        if (data.klaida) {
          setKlaida(data.klaida)
        } else {
          setSkelbimas(data)
        }
      })
      .catch(() => setKlaida('Nepavyko gauti skelbimo'))
  }, [id])

  if (klaida) return <p>{klaida}</p>
  if (!skelbimas) return <p>Kraunama...</p>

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

      <main className="container detail-page">
        <a href="/#skelbimai">Grįžti į skelbimus</a>

        <div className="detail-layout">
          <div className="detail-gallery">
            {skelbimas.nuotraukos.length > 0 ? (
              <>
                <img
                  className="detail-main-image"
                  src={'/api/' + skelbimas.nuotraukos[nuotrauka]}
                  alt={skelbimas.pavadinimas}
                />

                <div className="detail-thumbnails">
                  {skelbimas.nuotraukos.map((foto, i) => (
                    <img
                      key={i}
                      src={'/api/' + foto}
                      onClick={() => setNuotrauka(i)}
                      alt="Nuotrauka"
                    />
                  ))}
                </div>
              </>
            ) : (
              <p>Nuotraukų nėra</p>
            )}
          </div>

          <div className="detail-info">
            <h1>{skelbimas.pavadinimas}</h1>
            <h2>{Number(skelbimas.kaina)} €</h2>

            <div className="detail-specs">
              <p>Markė: <b>{skelbimas.marke}</b></p>
              <p>Modelis: <b>{skelbimas.modelis}</b></p>
              <p>Metai: <b>{skelbimas.metai}</b></p>
              <p>Variklis: <b>{skelbimas.variklis || '-'}</b></p>
              <p>Galia: <b>{skelbimas.galia_kw || '-'} kW</b></p>
              <p>Kategorija: <b>{skelbimas.kategorija}</b></p>
              <p>Būklė: <b>{skelbimas.bukle}</b></p>
              <p>Miestas: <b>{skelbimas.miestas}</b></p>
            </div>

            <h3>Aprašymas</h3>
            <p className="detail-description">
              {skelbimas.aprasymas}
            </p>

            <h3>Pardavėjas</h3>
            <p>{skelbimas.pardavejas}</p>

            <a
              className="btn-orange contact-button"
              href={'mailto:' + skelbimas.el_pastas}
            >
              Susisiekti su pardavėju
            </a>

            <button
              className="phone-button"
              onClick={() => setRodytiTel(!rodytiTel)}
            >
              {rodytiTel
                ? (skelbimas.telefonas || 'Telefonas nenurodytas')
                : 'Rodyti telefono numerį'}
            </button>
          </div>
        </div>
      </main>
    </>
  )
}

export default Skelbimas
