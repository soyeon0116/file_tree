import { useState, type Dispatch, type SetStateAction } from "react";
import type { TreeNode } from "../../pages/fileServer/FileServer";
import FileItem from "./FileItem";
import Breadcrumb from "./Breadcrumb";
import TreeModal from "./TreeModal";

interface Props {
  fileList : TreeNode[];
  breadcrumb: TreeNode[];
  setSelectFolder : Dispatch<SetStateAction<string| null>>;
  onUpload: (files: FileList) => void;
  setFileData : Dispatch<SetStateAction<TreeNode[]>>;
  treeData : TreeNode[];
}
export default function FileListWrap({fileList, breadcrumb, setSelectFolder, onUpload, setFileData, treeData} : Props) {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isOpenTreeModal, setIsOpenTreeModal] = useState(false);
  const [modalAction, setModalAction] = useState<'copy' | 'cut' | null>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { 
    e.preventDefault(); 
  }; 

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => { 
    e.preventDefault(); 
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) { 
      onUpload(e.dataTransfer.files); 
    } 
  };

  const handleCopyCutBtn = (action: 'copy' | 'cut') => {
    setModalAction(action);
    setIsOpenTreeModal(true);
  }


  return (
    <div
      className="h-full"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="mb-4 text-sm text-gray-600">
        {selectedFiles.length !== 0 ? (
          <>
            <button type="button" className='border border-gray-300 rounded-sm px-2 py-1 mr-2' onClick={() => handleCopyCutBtn('copy')}>복사</button>
            <button type="button" className='border border-gray-300 rounded-sm px-2 py-1 mr-2' onClick={() => handleCopyCutBtn('cut')}>잘라내기</button>
          </>
        ) : (
          <Breadcrumb breadcrumb={breadcrumb}/>
        )}
        <FileItem fileList={fileList} setSelectFolder={setSelectFolder} setFileData={setFileData} selectedFiles={selectedFiles} setSelectedFiles={setSelectedFiles}/>
      </div>

      {isOpenTreeModal && (
        <TreeModal isOpen={isOpenTreeModal} onClose={() => setIsOpenTreeModal(false)} treeData={treeData} modalAction={modalAction}/>
      )}
    </div>
  )
}
