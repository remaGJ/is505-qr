function cell(value) {
  let text = String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text
  return '"' + text.replaceAll('"', '""') + '"'
}

export function rosterCsv(event, tickets) {
  const rows = [
    ['Evento', 'Fecha', 'Aforo', 'Participante', 'Código', 'Estado'],
    ...tickets.map(ticket => [
      event.name,
      event.date,
      event.capacity,
      ticket.name,
      ticket.code,
      ticket.checkedIn ? 'Ingresó' : 'Pendiente'
    ])
  ]
  return '\uFEFF' + rows.map(row => row.map(cell).join(',')).join('\r\n')
}
