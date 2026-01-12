
import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, User, CheckCircle2, AlertCircle, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { AuthView } from '../types';

interface AuthFormsProps {
  view: AuthView;
  setView: (view: AuthView) => void;
  onLogin: (data: any) => void;
}

export const AuthForms: React.FC<AuthFormsProps> = ({ view, setView, onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [shake, setShake] = useState(false);

  // Validação de força de senha
  const getPasswordStrength = () => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Simulação de API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (view === 'login') {
        if (email === 'teste@corpofit.com' && password === 'Senha123!') {
          onLogin({ id: '1', name: 'Usuário Pro', email });
        } else {
          throw new Error('Email ou senha incorretos');
        }
      } else if (view === 'register') {
        if (password !== confirmPassword) throw new Error('As senhas não coincidem');
        onLogin({ id: '2', name, email });
      } else {
        setView('login'); // Para esqueci senha
      }
    } catch (err: any) {
      setError(err.message);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  const renderRequirements = () => {
    const requirements = [
      { label: 'Mínimo 8 caracteres', met: password.length >= 8 },
      { label: 'Uma letra maiúscula', met: /[A-Z]/.test(password) },
      { label: 'Um número', met: /[0-9]/.test(password) },
      { label: 'Caractere especial', met: /[^A-Za-z0-9]/.test(password) },
    ];

    return (
      <div className="grid grid-cols-1 gap-2 mt-4">
        {requirements.map((req, i) => (
          <div key={i} className={`flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest ${req.met ? 'text-green-500' : 'text-white/20'}`}>
            <CheckCircle2 size={12} />
            <span>{req.label}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-6 animate-in fade-in duration-700">
      <div className={`w-full max-w-[450px] bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden ${shake ? 'animate-shake' : ''}`}>
        
        {/* Header */}
        <div className="p-10 pb-6 text-center space-y-2">
          <div className="inline-block px-4 py-1 bg-gradient-to-r from-[#ff6b35] to-[#ff003c] rounded-full mb-4">
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Protocolo CorpoFit</span>
          </div>
          <h1 className="text-white font-montserrat font-black text-3xl uppercase tracking-tighter italic">
            {view === 'login' ? 'Bem-vindo de volta' : view === 'register' ? 'Criar sua conta' : 'Recuperar senha'}
          </h1>
          <p className="text-white/40 text-xs font-medium uppercase tracking-widest">
            {view === 'login' ? 'Acesse sua área de membros' : view === 'register' ? 'Inicie sua jornada hoje' : 'Enviaremos instruções para seu email'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-10 pb-10 space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-center space-x-3 text-red-500 text-xs font-bold animate-in slide-in-from-top-2">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {view === 'register' && (
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Nome Completo</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#ff6b35] transition-colors" size={18} />
                <input 
                  type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome completo"
                  className="w-full bg-[#2a2a2a] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#ff6b35]/50 focus:bg-[#2f2f2f] transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#ff6b35] transition-colors" size={18} />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full bg-[#2a2a2a] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#ff6b35]/50 focus:bg-[#2f2f2f] transition-all"
              />
            </div>
          </div>

          {(view === 'login' || view === 'register') && (
            <div className="space-y-2">
              <div className="flex justify-between items-center px-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Senha</label>
                {view === 'login' && (
                  <button type="button" onClick={() => setView('forgot-password')} className="text-[10px] font-black uppercase tracking-widest text-[#ff6b35] hover:underline">Esqueceu a senha?</button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#ff6b35] transition-colors" size={18} />
                <input 
                  type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#2a2a2a] border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white text-sm focus:outline-none focus:border-[#ff6b35]/50 focus:bg-[#2f2f2f] transition-all"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              {view === 'register' && (
                <div className="space-y-4">
                   <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-500 ${getPasswordStrength() <= 50 ? 'bg-red-500' : getPasswordStrength() <= 75 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${getPasswordStrength()}%` }}></div>
                   </div>
                   {renderRequirements()}
                </div>
              )}
            </div>
          )}

          {view === 'register' && (
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-4">Confirmar Senha</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#ff6b35] transition-colors" size={18} />
                <input 
                  type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#2a2a2a] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#ff6b35]/50 focus:bg-[#2f2f2f] transition-all"
                />
              </div>
            </div>
          )}

          {view === 'login' && (
            <div className="flex items-center space-x-3 px-2">
               <input 
                type="checkbox" id="remember" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4 rounded-md accent-[#ff6b35] cursor-pointer" 
               />
               <label htmlFor="remember" className="text-[10px] font-black uppercase tracking-widest text-white/40 cursor-pointer">Lembrar-me neste dispositivo</label>
            </div>
          )}

          <button 
            type="submit" disabled={loading}
            className="w-full py-5 bg-[#ff6b35] hover:bg-[#ff8c61] disabled:opacity-50 text-white font-montserrat font-black uppercase text-xs tracking-[0.2em] rounded-2xl shadow-xl shadow-orange-900/20 transition-all active:scale-95 flex items-center justify-center space-x-2"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <span>{view === 'login' ? 'ENTRAR' : view === 'register' ? 'CRIAR CONTA' : 'ENVIAR INSTRUÇÕES'}</span>}
          </button>

          <p className="text-center text-[10px] font-black uppercase tracking-widest text-white/20 pt-4">
            {view === 'login' ? 'Ainda não tem conta? ' : view === 'register' ? 'Já tem uma conta? ' : 'Lembrou a senha? '}
            <button 
              type="button" 
              onClick={() => setView(view === 'login' ? 'register' : 'login')}
              className="text-[#ff6b35] hover:underline"
            >
              {view === 'login' ? 'Cadastre-se' : view === 'register' ? 'Faça login' : 'Voltar para login'}
            </button>
          </p>

          <div className="flex items-center justify-center space-x-2 text-white/10 text-[9px] font-bold pt-4">
             <ShieldCheck size={12} />
             <span>SEUS DADOS ESTÃO 100% SEGUROS</span>
          </div>
        </form>
      </div>
    </div>
  );
};
