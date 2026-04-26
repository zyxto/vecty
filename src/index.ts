import { xmlParser } from '@utils/parser'

export function vecty(svg: string) {
  return xmlParser(svg)
}