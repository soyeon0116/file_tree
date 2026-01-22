import type { ReactNode } from "react";
import ClearIcon from '@mui/icons-material/Clear';

interface CommonModalProps {
    isOpen : boolean;
    onClose : () => void;
    title : string;
    children :ReactNode;
    size : string;
    footer?: React.ReactNode;
}
export default function ModalWrap({ isOpen, onClose, title, children, size, footer }: CommonModalProps) {
    if(!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} ></div>
        <div className={`relative bg-white rounded-lg shadow-lg p-6 z-10 ${size}`}>
            <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">{title}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 pointer-events-auto" >
               <ClearIcon/>
            </button>
            </div>
            <div>{children}</div>
            {footer && <div className="mt-4 flex justify-end space-x-2">{footer}</div>}
        </div>
    </div>
  )
}
