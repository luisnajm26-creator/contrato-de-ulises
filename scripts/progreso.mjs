// Calcula el avance del proyecto a partir de las casillas de ROADMAP.md
// y lo escribe entre las marcas <!-- progreso:inicio --> y <!-- progreso:fin -->
// de README.md y ROADMAP.md.
//
// Uso: node scripts/progreso.mjs

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const rutaRoadmap = join(raiz, 'ROADMAP.md')

const INICIO = '<!-- progreso:inicio -->'
const FIN = '<!-- progreso:fin -->'

// Lee las fases, metas y pasos de la hoja de ruta
function leerRoadmap(texto) {
  const fases = []
  let fase = null
  let meta = null
  let enBloqueDeCodigo = false

  for (const linea of texto.split(/\r?\n/)) {
    // Ignorar lo que esté dentro de bloques ``` (como el diagrama)
    if (linea.trim().startsWith('```')) {
      enBloqueDeCodigo = !enBloqueDeCodigo
      continue
    }
    if (enBloqueDeCodigo) continue

    const tituloFase = linea.match(/^## (Fase \d+) — (.+)$/)
    if (tituloFase) {
      fase = { id: tituloFase[1], nombre: tituloFase[2].trim(), pasos: [] }
      meta = null
      fases.push(fase)
      continue
    }
    const tituloMeta = linea.match(/^### (.+)$/)
    if (tituloMeta && fase) {
      meta = tituloMeta[1].trim()
      continue
    }
    const paso = linea.match(/^\s*- \[( |x|X)\] (.+)$/)
    if (paso && fase) {
      fase.pasos.push({ hecho: paso[1] !== ' ', texto: paso[2].trim(), meta })
    }
  }
  return fases
}

// Cuadros de colores: en GitHub se distinguen mejor que los caracteres de bloque
function barra(fraccion, ancho) {
  const llenos = Math.round(fraccion * ancho)
  return '🟩'.repeat(llenos) + '⬜'.repeat(ancho - llenos)
}

function porcentaje(hechos, total) {
  return total === 0 ? 0 : Math.round((hechos / total) * 100)
}

// Quita la sintaxis de enlaces de Markdown para mostrar solo el texto
function sinEnlaces(texto) {
  return texto.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
}

function generarBloque(fases) {
  const todos = fases.flatMap((f) => f.pasos)
  const hechos = todos.filter((p) => p.hecho).length
  const total = todos.length
  const pct = porcentaje(hechos, total)

  const faseActual = fases.find((f) => f.pasos.some((p) => !p.hecho))
  const siguiente = faseActual?.pasos.find((p) => !p.hecho)

  const lineas = []
  lineas.push(`**Avance total: ${pct} %** — ${hechos} de ${total} pasos`)
  lineas.push('')
  lineas.push(`${barra(hechos / (total || 1), 20)} **${pct} %**`)
  lineas.push('')
  if (faseActual) {
    lineas.push(`- 📍 **Estás en:** ${faseActual.id} — ${faseActual.nombre}`)
    if (siguiente?.meta) lineas.push(`- 🎯 **Meta actual:** ${siguiente.meta}`)
    if (siguiente) lineas.push(`- 👣 **Siguiente paso:** ${sinEnlaces(siguiente.texto)}`)
  } else {
    lineas.push('🎉 **Todas las fases están completas.**')
  }
  lineas.push('')
  lineas.push('| Fase | Avance | |')
  lineas.push('|---|---|---|')
  for (const f of fases) {
    const h = f.pasos.filter((p) => p.hecho).length
    const t = f.pasos.length
    const p = porcentaje(h, t)
    const marca = p === 100 ? '✅' : f === faseActual ? '📍' : ''
    lineas.push(`| ${f.id} — ${f.nombre} | ${barra(h / (t || 1), 10)} ${p} % (${h}/${t}) | ${marca} |`)
  }
  lineas.push('')
  lineas.push(`<sub>Calculado con \`node scripts/progreso.mjs\` a partir de [ROADMAP.md](ROADMAP.md).</sub>`)
  return lineas.join('\n')
}

function reemplazarBloque(ruta, bloque) {
  const texto = readFileSync(ruta, 'utf8')
  const i = texto.indexOf(INICIO)
  const j = texto.indexOf(FIN)
  if (i === -1 || j === -1 || j < i) {
    console.warn(`No encontré las marcas de progreso en ${ruta}; lo dejo igual.`)
    return
  }
  const nuevo = texto.slice(0, i + INICIO.length) + '\n' + bloque + '\n' + texto.slice(j)
  if (nuevo !== texto) writeFileSync(ruta, nuevo)
}

const fases = leerRoadmap(readFileSync(rutaRoadmap, 'utf8'))
const bloque = generarBloque(fases)

// En ROADMAP.md el enlace a sí mismo no hace falta
reemplazarBloque(join(raiz, 'README.md'), bloque)
reemplazarBloque(rutaRoadmap, bloque.replace(/ a partir de \[ROADMAP\.md\]\(ROADMAP\.md\)/, ''))

const todos = fases.flatMap((f) => f.pasos)
console.log(`Avance: ${todos.filter((p) => p.hecho).length} de ${todos.length} pasos.`)
