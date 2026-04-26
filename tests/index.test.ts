import { expect, test, describe } from 'vitest'
import {readFile} from 'node:fs/promises'
import { vecty } from '../src'
import path from 'path'

describe('vecty parser', () => {
  test('should parse svg', () => {
    const svg = '<svg><rect x="0" y="0" width="100" height="100" fill="red" /></svg>'
    expect(vecty(svg)).toBeDefined()
  })

  test('should parse svg with attributes', () => {
    const svg = `<svg width="100" height="100" viewBox="0 0 100 100">
<rect x="0" y="0" width="100" height="100" fill="red" />
<circle cx="50" cy="50" r="50" fill="blue" />
</svg>`
    const [vectied] = vecty(svg)
    expect(vectied).toBeDefined()
  })

  test('shoud parse a complex svg', async () => {
    const svg = await readFile(path.join(__dirname, '../mocks/svg-1.svg'), 'utf8')
    const vectied = vecty(svg)
    expect(vectied).toBeDefined()
  })

  test('shoud parse a complex svg with expressions', async () => {
    const svg = await readFile(path.join(__dirname, '../mocks/svg-2.svg'), 'utf8')
    const vectied = vecty(svg)
    console.log(JSON.stringify(vectied, null, 2))
    expect(vectied).toBeDefined()
  })
})
