import {test} from 'node:test'
import assert from 'node:assert/strict'
import {rosterCsv} from './roster-csv.js'

test('exporta asistentes y evita fórmulas ejecutables en hojas de cálculo', () => {
  const output = rosterCsv(
    {name: 'Taller, "Pase"', date: '2026-12-19', capacity: 10},
    [{name: '=HYPERLINK("https://ejemplo.invalid")', code: 'P-01', checkedIn: true}]
  )
  assert.match(output, /^\uFEFF"Evento","Fecha","Aforo"/)
  assert.match(output, /"Taller, ""Pase"""/)
  assert.match(output, /"'=HYPERLINK/)
  assert.match(output, /"Ingresó"$/)
})
