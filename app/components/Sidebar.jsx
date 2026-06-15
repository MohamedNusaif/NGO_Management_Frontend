"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Donations", href: "/dashboard/donations" },
    { name: "Requests", href: "/dashboard/requests" },
    { name: "Distributions", href: "/dashboard/distributions" },
  ];

  const logout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");
    
    if (confirmed) {
      localStorage.removeItem("token");
      router.push("/login");
    }
  };

  return (
    /* Changed border-r color to indigo-500 with a 30% opacity overlay to stand out vividly */
    <aside className="w-[200px] h-screen p-4 border-r-2 border-indigo-500/30 bg-gradient-to-b from-slate-50 to-slate-100/80 font-sans flex flex-col gap-5 select-none antialiased transition-all duration-300 ease-in-out">
      {/* Header */}
      <div className="flex items-center gap-2 px-2 pt-2">
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 shadow-[0_0_6px_rgba(79,70,229,0.6)] animate-pulse" />
        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
        Panel
        </h3>
      </div>

      {/* Navigation & Actions Area */}
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-lg text-m font-medium transition-all duration-200 ease-out transform active:scale-[0.98] ${
                isActive
                  ? "bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/15 translate-x-0.5"
                  : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 hover:translate-x-0.5"
              }`}
            >
              {item.name}
            </Link>
          );
        })}

        {/* Changed separator line color to match the indigo theme framework */}
        <div className="my-2 border-t border-indigo-500/20" />

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-lg text-m font-medium text-rose-600 transition-all duration-200 ease-out transform active:scale-[0.98] hover:bg-rose-50 hover:text-rose-700 hover:translate-x-0.5"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
