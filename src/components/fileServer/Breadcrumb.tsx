import type { TreeNode } from '../../pages/fileServer/FileServer'

interface Props {
  breadcrumb : TreeNode[]
}
export default function Breadcrumb({breadcrumb}:Props) {
  return (
    <div>
        {breadcrumb.length === 0 ? (
          <p>📂 폴더를 선택하세요.</p>
          ) : (
            breadcrumb.map((item, idx) => (
              <span key={item.id}>
                {item.label}
                {idx < breadcrumb.length - 1 && " / "}
              </span>
            ))
          )
        }
    </div>
  )
}
