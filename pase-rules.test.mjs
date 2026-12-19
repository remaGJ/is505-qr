import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example, validate} from './server/domain.mjs'

test('rechaza usar dos veces el mismo código de entrada', () => {
  const duplicated = {
    ...example,
    events: example.events.map(event => ({...event, capacity: 2})),
    tickets: [...example.tickets, {...example.tickets[0], id: 't2', name: 'Otra persona'}]
  }
  assert.equal(validate(duplicated), 'Hay entradas duplicadas.')
})
