import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bot, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export function Header() {
  const { isAdmin } = useApp();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900 text-white">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault();
            try {
              logout();
            } catch {}
            navigate("/login");
          }}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold">AI HUB</span>
        </Link>

        <nav className="flex items-center gap-4">
          {/* {isAdmin && (
            <Link to="/admin">
              <Button
                variant={location.pathname === "/admin" ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
          )} */}

          {/* Current user display + Logout */}
          <div className="ml-2 flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              aria-label="Current user"
            >
              <div className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-700 text-sm font-medium text-white">
                {user?.username ? user.username.charAt(0).toUpperCase() : "G"}
              </div>
              <span className="hidden sm:inline">
                {user?.username ?? "Guest"}
              </span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="ml-2 text-white hover:bg-gray-800/60"
              onClick={() => {
                try {
                  logout();
                } catch {}
                navigate("/login");
              }}
            >
              Logout
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
