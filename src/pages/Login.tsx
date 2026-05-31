import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login — navegar para dashboard
    window.location.href = '/';
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Small icon */}
      <div className="mb-6">
        <div className="w-8 h-8 bg-[#4f46e5] rounded-lg flex items-center justify-center">
          <ArrowRight className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-2xl font-bold text-white mb-2">
        Faça login na sua conta
      </h1>
      <p className="text-[#9ca3af] text-sm mb-8">
        Acesse as integrações e painéis de monitoramento.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-[#d1d5db] mb-2">
            E-mail:
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#d1d5db] mb-2">
            Senha:
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-[#3f3f55] bg-[#1e1e2e] text-[#4f46e5] focus:ring-[#4f46e5]"
            />
            <span className="text-sm text-[#9ca3af]">Lembrar-me</span>
          </label>
          <Link
            to="#"
            className="text-sm text-[#4f46e5] hover:text-[#6366f1] transition-colors"
          >
            Esqueceu a senha?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          Acessar
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-[#9ca3af]">
        Não tem uma conta?{' '}
        <Link
          to="/cadastro"
          className="text-[#4f46e5] hover:text-[#6366f1] font-medium transition-colors"
        >
          Crie sua conta
        </Link>
      </p>
    </div>
  );
};

export default Login;
