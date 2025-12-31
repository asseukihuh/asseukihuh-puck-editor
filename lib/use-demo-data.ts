"use client";

import { useEffect, useState } from "react";
import { UserData } from "@/config/types";
import { initialData } from "@/config/initial-data";

export function useDemoData({
  path,
  isEdit,
  metadata,
}: {
  path: string;
  isEdit: boolean;
  metadata?: any;
}) {
  const key = `puck-demo:${path}`;
  
  // Initialize with a function to load from localStorage on mount
  const [data, setData] = useState<UserData | null>(() => {
    if (typeof window === 'undefined') return null;
    
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse stored data", e);
      }
    }
    return initialData[path] || { content: [], root: {} };
  });
  
  const [resolvedData, setResolvedData] = useState<UserData | null>(data);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage
  useEffect(() => {
    setIsLoading(true);
    
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData(parsed);
        setResolvedData(parsed);
      } catch (e) {
        console.error("Failed to parse stored data", e);
        const initialPage = initialData[path] || { content: [], root: {} };
        setData(initialPage);
        setResolvedData(initialPage);
      }
    } else {
      const initialPage = initialData[path] || { content: [], root: {} };
      setData(initialPage);
      setResolvedData(initialPage);
    }
    
    setIsLoading(false);
  }, [path, key]);

  // Listen for localStorage changes from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setData(parsed);
          setResolvedData(parsed);
        } catch (err) {
          console.error("Failed to parse storage update", err);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return {
    data: data || { content: [], root: {} },
    resolvedData: resolvedData || { content: [], root: {} },
    key,
    isLoading,
  };
}
