import { useState } from "react"
import type { TreeNodeType } from "../../types/tree"
import TreeNode from "./TreeNode"

const initialData: TreeNodeType = {
  id: "1",
  label: "A",
  children: [
    {
      id: "2",
      label: "B",
      children: [
        {
          id: "3",
          label: "C",
          children: [
            {
              id: "4",
              label: "D",
              children: [],
            },
          ],
        },
        { id: "5", label: "C", children: [] },
        { id: "6", label: "C", children: [] },
      ],
    },
    { id: "7", label: "B", children: [] },
  ],
}

export default function TreeView() {
  const [tree, setTree] = useState<TreeNodeType>(initialData)

  const addNode = (id: string) => {
    const addRecursive = (node: TreeNodeType): TreeNodeType => {
      if (node.id === id) {
        const newNode: TreeNodeType = {
          id: Date.now().toString(),
          label: "C",
          children: [],
        }
        return { ...node, children: [...node.children, newNode] }
      }

      return {
        ...node,
        children: node.children.map(addRecursive),
      }
    }

    setTree(addRecursive(tree))
  }

  const deleteNode = (id: string) => {
    const removeRecursive = (node: TreeNodeType): TreeNodeType | null => {
      if (node.id === id) return null

      return {
        ...node,
        children: node.children
          .map(removeRecursive)
          .filter(Boolean) as TreeNodeType[],
      }
    }

    const updated = removeRecursive(tree)
    if (updated) setTree(updated)
  }

  return (
    <div className="bg-white w-full max-w-5xl p-8 md:p-14 rounded-3xl shadow-lg overflow-x-auto">
      <h1 className="text-3xl font-semibold mb-12 text-gray-800">
        Tree View
      </h1>

      <TreeNode
        node={tree}
        level={0}
        onAdd={addNode}
        onDelete={deleteNode}
      />
    </div>
  )
}