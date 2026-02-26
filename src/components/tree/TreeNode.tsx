import type { TreeNodeType } from "../../types/tree"

interface Props {
  node: TreeNodeType
  level: number
  onAdd: (id: string) => void
  onDelete: (id: string) => void
}

const LEVEL_GAP_DESKTOP = 140
const LEVEL_GAP_MOBILE = 80

export default function TreeNode({
  node,
  level,
  onAdd,
  onDelete,
}: Props) {
  const isMobile = window.innerWidth < 640
  const gap = isMobile ? LEVEL_GAP_MOBILE : LEVEL_GAP_DESKTOP

  return (
    <div className="relative">
      <div
        className="flex items-center mb-10 relative"
        style={{ marginLeft: level * gap }}
      >
        {/* Horizontal connector */}
        {level > 0 && (
          <div
            className="absolute border-t border-dashed border-gray-300"
            style={{
              width: 50,
              left: -60,
              top: "50%",
            }}
          />
        )}

        {/* Circle */}
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-semibold shadow-md
          ${level === 0 ? "bg-blue-500" : "bg-green-400"}`}
        >
          {node.label}
        </div>

        {/* Card */}
        <div className="ml-6 bg-white px-5 py-3 rounded-2xl shadow-md flex items-center gap-4">
          <span className="text-base font-medium text-gray-700">
            Level A
          </span>

          <button
            onClick={() => onAdd(node.id)}
            className="bg-gray-100 w-8 h-8 rounded-lg text-lg hover:bg-gray-200 transition"
          >
            +
          </button>

          {level !== 0 && (
            <button
              onClick={() => onDelete(node.id)}
              className="bg-red-100 w-8 h-8 rounded-lg text-red-600 hover:bg-red-200 transition"
            >
              −
            </button>
          )}
        </div>
      </div>

      {/* Vertical connector */}
      {node.children.length > 0 && (
        <div
          className="absolute border-l border-dashed border-gray-300"
          style={{
            left: level * gap + 28,
            top: 60,
            height: node.children.length * 90,
          }}
        />
      )}

      {/* Children */}
      {node.children.map((child) => (
        <TreeNode
          key={child.id}
          node={child}
          level={level + 1}
          onAdd={onAdd}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}