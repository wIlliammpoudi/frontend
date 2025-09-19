import type { Folder as FolderType } from "@/types/api";
import { FileText, Folder, FolderOpen, Trash2 } from "lucide-react"
import { useState } from "react";
import { Button } from "./ui/button";

interface FolderCardProps {
    folder: FolderType
    handleDeleteClick: (folder: FolderType) => void
}

export const FolderCard = ({folder, handleDeleteClick}: FolderCardProps) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div 
            className="rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all cursor-pointer group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="flex flex-col items-center text-center">
                <div className="mb-3">
                    {isHovered ? 
                        <FolderOpen className="h-12 w-12 text-blue-600" /> : 
                        <Folder className="h-12 w-12 text-blue-600" />
                    }
                </div>

                <h3 className="font-medium mb-1 truncate w-full">{folder.name}</h3>

                <div className="flex items-center justify-between w-full text-xs text-gray-500">
                    <span className="flex items-center">
                        <FileText className="h-3 w-3 mr-1" />
                        {folder.notes_count || 0} fichiers
                    </span>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-400"
                        onClick={(e) => { e.preventDefault(); handleDeleteClick(folder); }}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
