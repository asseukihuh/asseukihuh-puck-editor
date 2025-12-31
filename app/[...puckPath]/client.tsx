"use client";

import { Puck, Render } from "@measured/puck";
import config from "@/config";
import { useDemoData } from "@/lib/use-demo-data";
import { useEffect, useState } from "react";

export function Client({ path, isEdit }: { path: string; isEdit: boolean }) {
  const metadata = {
    example: "Hello, world",
  };

  const { data, resolvedData, key, isLoading } = useDemoData({
    path,
    isEdit,
    metadata,
  });

  const [isClient, setIsClient] = useState(false);
  const [currentData, setCurrentData] = useState(data);
  const [lastSavedData, setLastSavedData] = useState(data);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    setCurrentData(data);
    setLastSavedData(data);
  }, [data]);

  useEffect(() => {
    if (!isEdit || !isClient) return;

    const interval = setInterval(() => {
      if (currentData && JSON.stringify(currentData) !== JSON.stringify(lastSavedData)) {
        localStorage.setItem(key, JSON.stringify(currentData));
        setLastSavedData(currentData);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [currentData, lastSavedData, key, isEdit, isClient]);

  if (!isClient || isLoading) return null;

  if (isEdit) {
    return (
      <div>
        <style>{`
          * {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            user-select: none !important;
          }
          input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"] {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            user-select: text !important;
          }
        `}</style>
        <Puck
          config={config}
          data={currentData}
          onChange={(newData) => {
            setCurrentData(newData);
          }}
          onPublish={async (data) => {
            localStorage.setItem(key, JSON.stringify(data));
            setLastSavedData(data);
          }}
          headerPath={path}
          overrides={{
            headerActions: ({ children }) => (
              <>
                <div>
                  <a
                    href={path}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "#f3f4f6",
                      color: "#374151",
                      border: "1px solid #d1d5db",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "500",
                      textDecoration: "none",
                      transition: "all 0.2s",
                      display: "inline-block",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = "#e5e7eb";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.backgroundColor = "#f3f4f6";
                    }}
                  >
                    View page
                  </a>
                </div>
                {children}
              </>
            ),
          }}
          metadata={metadata}
        />
      </div>
    );
  }

  if (currentData.content) {
    return <Render config={config} data={resolvedData} metadata={metadata} />;
  }

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <h1>404</h1>
        <p>Page does not exist. Go to /edit to create a page.</p>
      </div>
    </div>
  );
}

export default Client;
