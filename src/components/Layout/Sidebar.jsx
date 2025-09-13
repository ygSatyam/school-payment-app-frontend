import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  CreditCard, 
  Building2, 
  Search,
  PlusCircle
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'All Transactions', href: '/transactions', icon: CreditCard },
  { name: 'By School', href: '/school-transactions', icon: Building2 },
  { name: 'Check Status', href: '/check-status', icon: Search },
  { name: 'Create Payment', href: '/create-payment', icon: PlusCircle },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex-1 flex flex-col min-h-0 bg-indigo-700 dark:bg-indigo-800">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center justify-center px-4">
            <h1 className="text-white text-xl font-bold">School Payments</h1>
          </div>
          <nav className="mt-8 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={`${
                    isActive
                      ? 'bg-indigo-800 text-white dark:bg-indigo-900'
                      : 'text-indigo-100 hover:bg-indigo-600 dark:hover:bg-indigo-700'
                  } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;