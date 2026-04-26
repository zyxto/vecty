import { XMLParser,  } from "fast-xml-parser";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  preserveOrder: true,
})

export const xmlParser = (svg: string) => parser.parse(svg)