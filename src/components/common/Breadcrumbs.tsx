import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[2px] text-slate-500 mb-8">
      <Link to="/" className="hover:text-[#22d3ee] transition-colors flex items-center">
        <Home className="w-3.5 h-3.5 mr-2" />
        HOME
      </Link>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const name = value.replace(/-/g, ' ');

        return (
          <React.Fragment key={to}>
            <ChevronRight className="w-3 h-3 opacity-30" />
            {last ? (
              <span className="text-[#22d3ee]">{name}</span>
            ) : (
              <Link to={to} className="hover:text-[#22d3ee] transition-colors">
                {name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
