import { xmlParser } from '@utils/parser'

export function vecty(svg: string) {
  const parse = xmlParser(svg)
  return parse
}