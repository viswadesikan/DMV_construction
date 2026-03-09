import { useState, useCallback, useRef } from "react";

export interface FileItem {
  id: string;
  name: string;
  uploadDate: string;
  category: string;
  subcategory?: string;
  fileData?: string;
  fileType?: string;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const STORAGE_KEY = "dmv_files";

const getStoredFiles = (): FileItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : getDefaultFiles();
  } catch {
    return getDefaultFiles();
  }
};

const getDefaultFiles = (): FileItem[] => [
  { id: generateId(), name: "DTCP Layout Plan - Plot A", uploadDate: "2026-02-15", category: "dtcp", subcategory: "layout" },
  { id: generateId(), name: "Building Approval - Block C", uploadDate: "2026-02-14", category: "dtcp", subcategory: "building" },
  { id: generateId(), name: "Village Panchayat Permit", uploadDate: "2026-02-13", category: "localbody", subcategory: "village" },
  { id: generateId(), name: "Town Panchayat NOC", uploadDate: "2026-02-12", category: "localbody", subcategory: "town" },
  { id: generateId(), name: "Municipality Clearance", uploadDate: "2026-02-11", category: "localbody", subcategory: "municipality" },
  { id: generateId(), name: "Vasthu Compliance Report", uploadDate: "2026-02-10", category: "vasthu" },
  { id: generateId(), name: "DTCP Layout G.O 2026", uploadDate: "2026-02-09", category: "go", subcategory: "dtcp-layout" },
  { id: generateId(), name: "Building G.O Amendment", uploadDate: "2026-02-08", category: "go", subcategory: "building" },
  { id: generateId(), name: "Local Body G.O Update", uploadDate: "2026-02-07", category: "go", subcategory: "localbody" },
  { id: generateId(), name: "Site Inspection Report", uploadDate: "2026-02-06", category: "dtcp", subcategory: "building" },
];

const saveFiles = (files: FileItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
};

export function useFiles() {
  const [files, setFiles] = useState<FileItem[]>(getStoredFiles);
  const [deletedFile, setDeletedFile] = useState<FileItem | null>(null);
  const undoTimerRef = useRef<NodeJS.Timeout | null>(null);

  const addFile = useCallback((name: string, category: string, subcategory?: string, fileData?: string, fileType?: string) => {
    const newFile: FileItem = {
      id: generateId(),
      name,
      uploadDate: new Date().toISOString().split("T")[0],
      category,
      subcategory,
      fileData,
      fileType,
    };
    setFiles((prev) => {
      const updated = [newFile, ...prev];
      saveFiles(updated);
      return updated;
    });
  }, []);

  const getFilesByCategory = useCallback(
    (category: string, subcategory?: string) => {
      return files.filter(
        (f) => f.category === category && (!subcategory || f.subcategory === subcategory)
      );
    },
    [files]
  );

  const deleteFile = useCallback((id: string) => {
    const fileToDelete = files.find((f) => f.id === id);
    if (!fileToDelete) return;

    setDeletedFile(fileToDelete);
    setFiles((prev) => {
      const updated = prev.filter((f) => f.id !== id);
      saveFiles(updated);
      return updated;
    });

    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => {
      setDeletedFile(null);
    }, 10000);
  }, [files]);

  const undoDelete = useCallback(() => {
    if (!deletedFile) return;
    
    setFiles((prev) => {
      const updated = [deletedFile, ...prev];
      saveFiles(updated);
      return updated;
    });
    
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setDeletedFile(null);
  }, [deletedFile]);

  const recentFiles = files.slice(0, 10);

  return { files, recentFiles, addFile, getFilesByCategory, deleteFile, deletedFile, undoDelete };
}
