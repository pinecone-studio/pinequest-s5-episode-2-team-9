export function parseWeather(raw) {
  function toNumber(value) {
    if (value === null || value === undefined) {
      return null
    }

    if (typeof value === 'number') {
      return value
    }

    if (String(value).trim() === '') {
      return null
    }

    const number = parseFloat(value)
    return Number.isNaN(number) ? null : number
  }

