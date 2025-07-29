"use client";

import React from "react";
import { useSyncUser } from "@/hooks/useSyncUser";

const MainLayout = ({ children }) => {
  const { loading, error } = useSyncUser();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error syncing user: {error}</div>;
  }

  return <div className="container mx-auto my-20">{children}</div>;
};

export default MainLayout;
