import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import BooksPage from "./components/BooksPage";
import Toast from "./components/Toast";

export default function App() {
  const [view, setView] = useState("dashboard");
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar view={view} setView={setView} />
        <main className="flex-1 p-8">
          {view === "dashboard" && <Dashboard />}
          {view === "books" && <BooksPage showToast={showToast} />}
        </main>
      </div>
      {toast && <Toast {...toast} />}
    </div>
  );
}
