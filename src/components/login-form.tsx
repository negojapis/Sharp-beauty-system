"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export function LoginForm() {
  const [email, setEmail] = useState("felipe.goncalves@teste.com")
  const [password, setPassword] = useState("$Chyter001")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isSignUp, setIsSignUp] = useState(false)
  
  const router = useRouter()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)
    
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else {
        setSuccess("Conta criada com sucesso! Você já pode entrar.")
        setIsSignUp(false) // Volta para a tela de login
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setError(error.message)
      } else {
        router.push("/dashboard")
      }
    }
    
    setLoading(false)
  }

  return (
    <Card className="w-full card-premium border-rose-100 shadow-rose-50/50">
      <CardHeader className="space-y-2 text-center pb-8">
        <div className="mx-auto w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mb-2">
          <div className="w-6 h-6 border-2 border-rose-400 rounded-full" />
        </div>
        <p className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-2">Sharp Beauty System</p>
        <CardTitle className="text-2xl font-normal text-slate-700">
          {isSignUp ? "Criar Nova Conta" : "Bem-vinda de volta"}
        </CardTitle>
        <CardDescription className="text-slate-400">
          {isSignUp ? "Preencha os dados para se cadastrar" : "Entre com seus dados para acessar o sistema"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-600 font-normal">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="seu@email.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-slate-200 focus-visible:ring-rose-200"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-slate-600 font-normal">Senha</Label>
            </div>
            <Input 
              id="password" 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-slate-200 focus-visible:ring-rose-200"
            />
          </div>
          
          {error && <p className="text-sm text-rose-500 text-center">{error}</p>}
          {success && <p className="text-sm text-emerald-500 text-center">{success}</p>}
          
          <Button 
            type="submit" 
            className="w-full bg-rose-500 hover:bg-rose-600 text-white rounded-xl py-6 font-medium shadow-sm transition-all hover:shadow-md mt-4" 
            disabled={loading}
          >
            {loading ? "Aguarde..." : (isSignUp ? "Criar Conta" : "Entrar")}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col items-center justify-center gap-2 text-sm text-slate-400 mt-4">
        <button 
          onClick={() => {
            setIsSignUp(!isSignUp)
            setError(null)
            setSuccess(null)
          }} 
          className="text-rose-500 hover:underline"
        >
          {isSignUp ? "Já tem uma conta? Fazer login" : "Não tem conta? Registre-se aqui"}
        </button>
      </CardFooter>
    </Card>
  )
}
