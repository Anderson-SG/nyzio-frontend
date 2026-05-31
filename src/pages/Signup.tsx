import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Building2, ArrowRight } from 'lucide-react';

export const Signup: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: ''
  });
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup — navegar para onboarding/integração
    window.location.href = '/integracoes';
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
        Crie sua conta
      </h1>
      <p className="text-[#9ca3af] text-sm mb-8">
        Preencha os dados e cria sua conta para acessar o painel.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#d1d5db] mb-2">
            Nome completo:
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Seu nome"
              className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#d1d5db] mb-2">
            E-mail:
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#d1d5db] mb-2">
            Empresa:
          </label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
            <input
              type="text"
              value={form.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="Nome da empresa"
              className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#d1d5db] mb-2">
              Senha:
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#d1d5db] mb-2">
              Confirmar senha:
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1e1e2e] border border-[#3f3f55] rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-[#6b7280] focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition-colors text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded border-[#3f3f55] bg-[#1e1e2e] text-[#4f46e5] focus:ring-[#4f46e5]"
          />
          <span className="text-sm text-[#9ca3af]">
            Concordo com os{' '}
            <Link to="#" className="text-[#4f46e5] hover:text-[#6366f1]">
              Termos de Serviço
            </Link>{' '}
            e{' '}
            <Link to="#" className="text-[#4f46e5] hover:text-[#6366f1]">
              Política de Privacidade
            </Link>
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          Criar conta
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-[#9ca3af]">
        Já tem uma conta?{' '}
        <Link
          to="/login"
          className="text-[#4f46e5] hover:text-[#6366f1] font-medium transition-colors"
        >
          Faça login
        </Link>
      </p>
    </div>
  );
};

export default Signup;
