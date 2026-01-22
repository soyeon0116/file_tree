import type { TreeNode } from "../../pages/fileServer/FileServer";

export const renameNode = (items : TreeNode[], id: string, newLabel : string):TreeNode[] => {
    return items.map(item => {
        if(item.id === id) {
            return { ...item, label : newLabel};
        }
        if(item.children) {
            return { ...item, children : renameNode(item.children, id, newLabel)}
        }
        return item;
    })
}

export const copyNode = (items : TreeNode[], id: string, ):TreeNode[] => {}
export const moveNode = (items : TreeNode[], id: string, ):TreeNode[] => {}