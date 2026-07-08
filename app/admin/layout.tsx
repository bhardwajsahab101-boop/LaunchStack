import React from "react";

export default function AdminLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return <div className="min-h-screen bg-[#0B0F19] text-white">{children}</div>;
}


