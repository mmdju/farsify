import React from "react";

export const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="max-w-4xl w-full mx-auto px-5 py-12 md:px-10 md:py-16 lg:py-20">
      {children}
    </main>
  );
};
