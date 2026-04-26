import { XMLParser } from "fast-xml-parser";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  preserveOrder: true,
  attributeValueProcessor: (attrName, attrValue, jPathOrMatcher) => {
    if (attrValue.startsWith('expr:(')) { // TODO: Replace with a regex to match the expression
      const id = Math.random().toString(36).substring(2, 15)
      const newAttrValue = `[expr_id:${id}](${attrValue.slice(6, -1)})`
      return newAttrValue
    }
    return attrValue
  }

})

export const xmlParser = (svg: string) => parser.parse(svg)