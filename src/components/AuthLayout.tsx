import React from 'react';
import { Outlet } from 'react-router-dom';
import { Logo } from './Logo';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center p-4">
      {/* Main card container */}
      <div className="w-full max-w-[960px] min-h-[560px] bg-[#242424] rounded-3xl shadow-2xl overflow-hidden flex">
        {/* Left panel — gradient */}
        <div className="hidden md:flex md:w-[45%] relative overflow-hidden rounded-l-3xl">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] via-[#581c87] via-[#7c3aed] to-[#c4b5fd]" />
          {/* Noise texture overlay */}
          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJnoiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCN6KSIgb3BhY2l0eT0iMC41Ii8+PC9zdmc+')]" />
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-8 h-full">
            {/* Logo icon */}
            <div>
              <Logo showText={false} size="lg" />
            </div>
            {/* Bottom text */}
            <div>
              <h2 className="text-white text-2xl font-bold mb-1">
                Nyzio Tech
              </h2>
              <p className="text-white/70 text-sm">
                FinOps and Cloud Cost Optimization
              </p>
            </div>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="flex-1 flex flex-col justify-center p-8 md:p-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
