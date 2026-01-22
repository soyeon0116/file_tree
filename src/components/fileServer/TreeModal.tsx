import React, { useState } from 'react'
import ModalWrap from '../common/ModalWrap';
import { RichTreeView } from '@mui/x-tree-view';
import FolderIcon from '@mui/icons-material/Folder'; 
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import type { TreeNode } from '../../pages/fileServer/FileServer';

interface Props {
    isOpen : boolean;
    onClose : () => void;
    treeData : TreeNode[];
    modalAction : 'cut' | 'copy' | null
}

export default function TreeModal({isOpen, onClose, treeData, modalAction}:Props) {
    const [selectFolder, setSelectFolder] = useState<string | null>(null)
    const handleConfirm = () => {
        console.log(selectFolder )
    }
     const handleSelectedChange = (event: React.SyntheticEvent | null, itemId: string | null) => {
        setSelectFolder(itemId)
    }
  return (
    <ModalWrap isOpen={isOpen} onClose={onClose} title='폴더 선택' size='w-[300px]' footer={
        <>
            <button onClick={handleConfirm} className="px-4 py-2 bg-blue-500 text-white rounded">{modalAction}</button>
            <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">취소</button>
        </>
    }>
        <RichTreeView 
          items={treeData}
          selectedItems={selectFolder}
          onSelectedItemsChange={handleSelectedChange}
          slots={{ expandIcon: FolderOpenIcon, collapseIcon: FolderIcon, endIcon: FolderIcon }}/>
    </ModalWrap>
  )
}
