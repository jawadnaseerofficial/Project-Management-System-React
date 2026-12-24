import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  Bell,
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  Users,
  LogOut,
  UserGroup,
} from "lucide-react";

import { logout } from "../api/AuthServices";
import useAuthStore from "../store/authStore";

function Navbar() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearUser);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const userName =
    user?.user_metadata?.name ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "User";

  const firstLetter = userName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearUser();
      navigate("/login");
    }
  };

  const navLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Projects",
      path: "/projectmanagement",
      icon: FolderKanban,
    },
    {
      name: "Task",
      path: "/task",
      icon: Users,
    },
    {
      name:"Team",
      path:"/team",
      icon: UserGroup,
    },
  ];

  return (
    <nav className="w-full bg-navigation shadow-sm">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link
              to="/dashboard"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight"
            >
              Project<span className="text-white">{" "}Management System</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2 lg:gap-5 mr-12">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm lg:text-base font-medium text-gray-200 hover:text-gray-900 hover:bg-hoverr transition"
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">

            <button
              className="relative p-2 rounded-full text-gray-200 hover:bg-gray-300 hover:text-gray-900 transition"
              aria-label="Notifications"
            >
              <Bell size={21} />

              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 sm:gap-3 p-1 rounded-full hover:bg-hoverr transition"
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >

                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  {firstLetter}
                </div>

                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-white max-w-[120px] lg:max-w-none truncate">
                    {userName}
                  </p>

                  <p className="text-xs text-white">My Account</p>
                </div>

                <ChevronDown
                  size={17}
                  className="hidden sm:block text-gray-500"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 sm:right-0 md:right-0 lg:right-0 xl:right-1 top-full mt-3 w-50 bg-white border border-gray-200 rounded-xl shadow-xl py-2 z-50">

                  <div className="px-4 py-3 ">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                        {firstLetter}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 truncate">
                          {userName}
                        </p>

                        <p className="text-xs text-gray-500 truncate">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium cursor-pointer text-red-600 hover:bg-red-50 transition"
                  >
                    <LogOut size={18} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition font-medium"
                >
                  <Icon size={19} />
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
