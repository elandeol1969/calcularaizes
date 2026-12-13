import { useState } from 'react'
import './App.css'

const initialCoefficients = { a: '', b: '', c: '' }

function formatRoot(value) {
  const normalizedValue = Math.abs(value) < 1e-12 ? 0 : value

  return new Intl.NumberFormat('pt-BR', {
    maximumSignificantDigits: 10,
  }).format(normalizedValue)
}

function App() {
  const [coefficients, setCoefficients] = useState(initialCoefficients)
  const [result, setResult] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setCoefficients((current) => ({ ...current, [name]: value }))
    setResult(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const { a, b, c } = Object.fromEntries(
      Object.entries(coefficients).map(([key, value]) => [key, Number(value)]),
    )

    if (!Object.values(coefficients).every((value) => value.trim() !== '')) {
      setResult({ type: 'error', message: 'Preencha os três coeficientes.' })
      return
    }

    if (![a, b, c].every(Number.isFinite)) {
      setResult({ type: 'error', message: 'Informe valores numéricos válidos.' })
      return
    }

    if (a === 0) {
      setResult({
        type: 'error',
        message: 'O coeficiente a precisa ser diferente de zero para formar uma equação quadrática.',
      })
      return
    }

    const delta = b ** 2 - 4 * a * c

    if (delta < 0) {
      setResult({ type: 'no-real-roots' })
      return
    }

    if (delta === 0) {
      setResult({ type: 'one-root', x: -b / (2 * a) })
      return
    }

    const squareRootOfDelta = Math.sqrt(delta)
    setResult({
      type: 'two-roots',
      x1: (-b + squareRootOfDelta) / (2 * a),
      x2: (-b - squareRootOfDelta) / (2 * a),
    })
  }

  function handleClear() {
    setCoefficients(initialCoefficients)
    setResult(null)
  }

  return (
    <main className="calculator">
      <header className="calculator__header">
        <div className="brand-caption">
          <div className="brand-mark" aria-hidden="true">x²</div>
          <p className="eyebrow">MATEMÁTICA, SEM COMPLICAÇÃO</p>
        </div>
        <h1>Calculadora de raízes</h1>
        <p className="intro">
          Encontre as raízes reais de uma equação do segundo grau.
        </p>
      </header>

      <section className="calculator__card" aria-labelledby="form-title">
        <div className="section-heading">
          <div>
            <p className="step-label">EQUAÇÃO QUADRÁTICA</p>
            <h2 id="form-title">Insira os coeficientes</h2>
          </div>
          <span className="equation" aria-label="a x ao quadrado mais b x mais c igual a zero">
            ax² + bx + c = 0
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="coefficient-fields">
            {['a', 'b', 'c'].map((coefficient) => (
              <label className="coefficient-field" key={coefficient} htmlFor={`coefficient-${coefficient}`}>
                <span className="coefficient-field__label">
                  Coeficiente <strong>{coefficient}</strong>
                </span>
                <input
                  id={`coefficient-${coefficient}`}
                  name={coefficient}
                  type="number"
                  step="any"
                  value={coefficients[coefficient]}
                  onChange={handleChange}
                  placeholder="Ex.: 2"
                  required
                />
              </label>
            ))}
          </div>

          <div className="form-actions">
            <button className="button button--primary" type="submit">
              Calcular <span aria-hidden="true">→</span>
            </button>
            <button className="button button--secondary" type="button" onClick={handleClear}>
              Limpar
            </button>
          </div>
        </form>

        <div className="result-area" aria-live="polite" aria-atomic="true">
          {result && (
            <section className={`result result--${result.type}`} aria-label="Resultado do cálculo">
              {result.type === 'error' && (
                <>
                  <span className="result__icon" aria-hidden="true">!</span>
                  <div>
                    <h2>Verifique os valores</h2>
                    <p>{result.message}</p>
                  </div>
                </>
              )}
              {result.type === 'no-real-roots' && (
                <>
                  <span className="result__icon" aria-hidden="true">∅</span>
                  <div>
                    <h2>Não existem raízes reais</h2>
                    <p>O discriminante é negativo para os coeficientes informados.</p>
                  </div>
                </>
              )}
              {result.type === 'one-root' && (
                <>
                  <span className="result__icon" aria-hidden="true">=</span>
                  <div>
                    <h2>Uma raiz real</h2>
                    <p className="root-value">X′ = {formatRoot(result.x)}</p>
                    <p>As duas raízes são iguais.</p>
                  </div>
                </>
              )}
              {result.type === 'two-roots' && (
                <>
                  <span className="result__icon" aria-hidden="true">✓</span>
                  <div>
                    <h2>Duas raízes reais</h2>
                    <div className="root-values">
                      <p className="root-value">X′ = {formatRoot(result.x1)}</p>
                      <p className="root-value">X″ = {formatRoot(result.x2)}</p>
                    </div>
                  </div>
                </>
              )}
            </section>
          )}
        </div>
      </section>

      <footer className="calculator__footer">
        <span aria-hidden="true">✳</span> A fórmula usada é x = (−b ± √Δ) / 2a, onde Δ = b² − 4ac.
      </footer>
    </main>
  )
}

export default App
