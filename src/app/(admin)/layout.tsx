"use client"

import { usePathname } from "next/navigation"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Clientes", href: "/clientes" },
    { name: "Agendamentos", href: "/agendamentos" },
    { name: "Caixa", href: "/caixa" },
    { name: "Serviços", href: "/servicos" },
    { name: "Profissionais", href: "/profissionais" },
  ]

  return (
    <div className="min-h-screen bg-[var(--background)] flex">
      <aside className="w-64 bg-white border-r border-slate-100 hidden md:flex flex-col">
        <div className="p-6 border-b border-rose-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-rose-400"></div>
          </div>
          <span className="text-xl font-medium text-rose-500 tracking-tight">Sharp Beauty System</span>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <a 
                key={item.href} 
                href={item.href} 
                className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive 
                    ? "bg-rose-50 text-rose-600" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}
              >
                {item.name}
              </a>
            )
          })}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8">
          <h1 className="text-lg font-medium text-slate-700">Sistema</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Olá, Admin</span>
            <div className="w-8 h-8 bg-rose-100 rounded-full border-2 border-rose-200"></div>
          </div>
        </header>
        <div className="p-8 flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
