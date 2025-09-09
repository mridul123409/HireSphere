import React from 'react'
import { Outlet } from 'react-router-dom';
import Header from "@/components/Header";

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Background grid */}
      <div className="grid-background"></div>
      
      {/* Main content */}
      <main className="flex-1 container">
        <Header />
        <Outlet />
      </main>

      {/* Footer */}
      <footer 
        className="w-full bg-[#1e1e1e] text-center py-6" 
        style={{ color: "white" }}
      >
        Made with <span style={{ color: "red" }}>❤️</span> for your career
      </footer>

    </div>
  )
}

export default AppLayout
