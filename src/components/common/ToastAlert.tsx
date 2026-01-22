import React, { type Dispatch, type SetStateAction } from 'react'
import ClearIcon from '@mui/icons-material/Clear';

interface Props{
    toastMessage : string;
    onClose: Dispatch<SetStateAction<string | null>>;
}

export default function ToastAlert({toastMessage, onClose} : Props) {
  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded shadow-lg">
        {toastMessage}
        <button onClick={() => onClose(null)}><ClearIcon/></button>
    </div>
  )
}
