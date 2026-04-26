import { recursiveNodes } from '@/functions/recursiveNodes'
import { xmlParser } from '@utils/parser'
import { xmlBuilder } from '@utils/builder'

export function vecty(svg: string) {
  const parse = xmlParser(svg)
  const nodes = recursiveNodes(parse)
  return xmlBuilder(nodes)
}