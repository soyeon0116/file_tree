import { RichTreeView } from '@mui/x-tree-view'
import { type Dispatch, type SetStateAction } from 'react';
import type { TreeNode } from '../../pages/fileServer/FileServer';
import { renameNode } from '../../utils/fileServer/treeUtils';
import FolderIcon from '@mui/icons-material/Folder'; 
import FolderOpenIcon from '@mui/icons-material/FolderOpen';


interface Props {
  treeData : TreeNode[];
  setSelectFolder : Dispatch<SetStateAction<string| null>>;
  selectFolder : string | null;
  setFileData : Dispatch<SetStateAction<TreeNode[]>>;
}

export default function TreeWrap({treeData,setSelectFolder, selectFolder, setFileData}:Props) {
  const handleSelectedChange = (event: React.SyntheticEvent | null, itemId: string | null) => {
    setSelectFolder(itemId)
  }

  const handleItemLabelChange = (itemId: string, newLabel: string) =>{
     setFileData(prev => renameNode(prev, itemId, newLabel))
  }

  return (
    <div className='w-[30%] mr-2'>
        <RichTreeView
          items={treeData}
          isItemEditable
          selectedItems={selectFolder}
          onSelectedItemsChange={handleSelectedChange}
          onItemLabelChange={handleItemLabelChange}
          slots={{ expandIcon: FolderOpenIcon, collapseIcon: FolderIcon, endIcon: FolderIcon }}
        />
    </div>
  )
}