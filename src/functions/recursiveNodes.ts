export function recursiveNodes(node: any) {
  if (node.children) {
    return node.children.map(recursiveNodes)
  }
  return node
}