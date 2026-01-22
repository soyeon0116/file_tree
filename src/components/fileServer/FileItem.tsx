import React, { useState, type Dispatch, type SetStateAction } from 'react'
import type { TreeNode } from '../../pages/fileServer/FileServer';
import { renameNode } from '../../utils/fileServer/treeUtils';

interface Props{
  fileList : TreeNode[];
  setSelectFolder : Dispatch<SetStateAction<string| null>>;
  setFileData : Dispatch<SetStateAction<TreeNode[]>>;
  selectedFiles:string[];
  setSelectedFiles: Dispatch<SetStateAction<string[]>>;
}

export default function FileItem({fileList, setSelectFolder, setFileData, selectedFiles, setSelectedFiles} : Props) {
  const [editId, setEditId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleDblClick = (v:TreeNode) => {
    if(v.fileType === 'folder') {
      setSelectFolder(v.id);
    }
  }

  const handleEditName =  (v:TreeNode) => {
    setEditId(v.id);
    setEditValue(v.label);
  }

  const handleEditComplete = (id : string) => {
    setFileData(prev => renameNode(prev, id, editValue))
    setEditId(null)
  }

  return (
    <div className='flex flex-col gap-2'>
      {fileList.length === 0 ? (
          <div>빈 폴더 입니다.</div>
        ) : (
          fileList.map(v => (
            <div key={v.id}
            >
              {editId === v.id ? (
                <div className="flex gap-2">
                  <input type="checkbox" checked={selectedFiles.includes(v.id)} 
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFiles(prev => [...prev, v.id]);
                      } else {
                        setSelectedFiles(prev => prev.filter(id => id !== v.id));
                      }
                    }}/>
                  <input 
                    type="text" 
                    className='border border-gray-400 px-1' 
                    value={editValue} 
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => handleEditComplete(v.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleEditComplete(v.id);
                    }}
                  />  
                  <p>
                    {v.fileType === 'folder' ? '' :`.${v.fileType}`}
                  </p>
                </div>
              ) : (
                <div className='flex gap-2 justify-between items-center' 
                  onDoubleClick={() => handleDblClick(v)}>
                  <input type="checkbox" checked={selectedFiles.includes(v.id)} 
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFiles(prev => [...prev, v.id]);
                      } else {
                        setSelectedFiles(prev => prev.filter(id => id !== v.id));
                      }
                    }}/>
                  <p>
                    {v.label}{v.fileType !== 'folder' ? `.${v.fileType}` : ''}
                  </p>
                    <button type='button' className='border border-gray-300 px-2 py-1' onClick={()=>handleEditName(v)}>이름 수정</button>
                </div>
              )}
            </div>
          ))
        )}
    </div>
  )
}
