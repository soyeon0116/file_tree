/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Button } from '@mui/material'
import  { useEffect, useState } from 'react'
import ModalWrap from '../../components/common/ModalWrap'
import TreeWrap from '../../components/fileServer/TreeWrap'
import AlertModal from '../../components/common/AlertModal'
import ToastAlert from '../../components/common/ToastAlert'
import FileListWrap from '../../components/fileServer/FileListWrap'
import Breadcrumb from '../../components/fileServer/Breadcrumb'
import LoadingSpinner from '../../components/common/LoadingSpinner'

export interface TreeNode {
  id: string;
  label : string;
  fileType : string;
  children? : TreeNode[];
  icon?: React.ReactNode;
}

const MUI_X_PRODUCTS: TreeNode[] = [
  {
    id: 'grid',
    label: '폴더 1',
    fileType : 'folder',
    children: [
      { id: 'grid-community', label: '@mui/x-data-grid', fileType: 'pdf' },
      { id: 'grid-pro', label: '@mui/x-data-grid-pro', fileType: 'pdf' },
      { id: 'grid-premium', label: '@mui/x-data-grid-premium', fileType: 'pdf' },
    ],
  },
  {
    id: 'pickers',
    label: '폴더 2',
    fileType : 'folder',
    children: [
      {
        id: 'depth2',
        label: '폴더 2-1',
    fileType : 'folder',
        children:[
            {id: 'data1', label : 'dataaaa', fileType: 'pdf'}
        ]
      },
      { id: 'pickers-pro', label: '@mui/x-date-pickers-pro', fileType: 'pdf' },
    ],
  },
  {
    id : 'chart',
    label : '폴더 3',
    fileType : 'folder',
    children : [],
  }
];



export default function FileServer() {
  const [fileData, setFileData] = useState(MUI_X_PRODUCTS)
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);
  const [selectFolder, setSelectFolder] = useState<string | null>(null);
  const [fileList, setFileList] = useState<TreeNode[]>([]);
  const [breadcrumb, setBreadcrumb] = useState<TreeNode[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
    
  const filterFolders = (items: TreeNode[]): TreeNode[] =>  {
    return items 
    .filter((item) => item.children !== undefined) 
    .map((item) => ({ 
      ...item,
      children: filterFolders(item.children || []), 
    })); 
  }
  const [treeData, setTreeData] = useState<TreeNode[]>(filterFolders(MUI_X_PRODUCTS));

  const onUpload = async (files : FileList) => {
    setIsUploading(true);
    setUploadComplete(false);
    try{
      const newFiles: TreeNode[] = Array.from(files).map((file) => ({ 
        id: file.name, 
        label: file.name, 
        fileType: file.type, 
      }));
      console.log(newFiles)
      await new Promise((resolve) => setTimeout(resolve, 10000));
      setIsUploading(false); 
      setUploadComplete(true);
      setToastMessage("업로드가 완료되었습니다 ✅");
    }catch (err){
      console.error("업로드 실패:", err);
      setIsUploading(false);
    }
  }

  useEffect(() => {
    if(selectFolder) {
      const findNodeById = (items : TreeNode[], id : string, path: TreeNode[] = []) : {node : TreeNode | null; path : TreeNode[]} => {
        for(const item of items ) {
          const newPath = [...path, item];
          if( item.id === id ) return {node : item, path : newPath} ;
          if(item.children) {
            const found = findNodeById(item.children, id, newPath);
            if(found.node) return found;
          }
        } return { node: null, path: []};
      };
      const { node, path } = findNodeById(fileData, selectFolder);
      setFileList(node?.children || []);
      setBreadcrumb(path);
    } else {
      setFileList([]);
      setBreadcrumb([]);
    }
  }, [selectFolder, fileData]);

  useEffect(() => {
    if(uploadComplete) {
      const timer = setTimeout(() => setUploadComplete(false),3000);
      return () => clearTimeout(timer);
    }
  },[uploadComplete]);

  const handleCloseModal = () => { 
    setIsFileModalOpen(false); 
    if (isUploading) { 
      setToastMessage("업로드 중... ⏳"); 
    } 
  };

  return (
    <div>
        <Button variant="contained" onClick={()=> setIsFileModalOpen(true)}>파일 업로드</Button>
        <ModalWrap isOpen={isFileModalOpen} onClose={handleCloseModal} title='파일 업로드' size='w-[1200px]'>
          <div className='flex h-[700px]'>
            <TreeWrap treeData={treeData} setSelectFolder={setSelectFolder} selectFolder={selectFolder} setFileData={setFileData}/>
            <div className="flex-1 border p-4">
              {breadcrumb.length === 0 ? (
                <p>📂 폴더를 선택하세요.</p>
              ) : (
                <FileListWrap fileList={fileList} breadcrumb={breadcrumb} setSelectFolder={setSelectFolder} onUpload={onUpload} setFileData={setFileData} treeData={treeData}/>
              )}
            </div>
          </div>
          {isUploading && (
            <LoadingSpinner txt='업로드 중...'/>
          )}
        </ModalWrap>
        {(uploadComplete && isFileModalOpen) && (
          <AlertModal txt='업로드가 완료되었습니다.' onClose={setUploadComplete}/>
        )}
        {/* ✅ Toast 알림 */}
        {toastMessage && (
          <ToastAlert toastMessage={toastMessage} onClose={setToastMessage}/>
        )}
    </div>
  )
}
