import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Heart,
  Printer,
  Eye,
  Copy,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Lock,
  Send,
  Twitter,
  MessageCircle,
  Share2,
  Menu,
  ShieldCheck,
  CheckCircle2,
  User,
  Flame,
  Clock,
  Users,
  TrendingUp,
  Zap,
  UserPlus,
  UserCheck,
  Camera,
  Save,
  AlertCircle,
  X,
  Plus,
  Wallet,
  FileText,
  Globe,
  HelpCircle,
  LogOut,
  Upload,
  Info,
  Trash2,
  ChevronDown,
  Bell,
  Filter,
  Calendar,
  DollarSign,
  Tag,
  Package,
  Gift,
  ExternalLink,
  Star,
  Check,
  Settings,
} from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "like" | "transaction" | "system";
  read: boolean;
  targetId?: number;
  targetPage?: string;
}

const NotificationItem: React.FC<{
  notification: Notification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({ notification, onRead, onDelete }) => {
  const getIcon = () => {
    switch (notification.type) {
      case "like":
        return <Heart className="w-4 h-4 text-danger" fill="currentColor" />;
      case "transaction":
        return <Wallet className="w-4 h-4 text-[#4caf50]" />;
      case "system":
        return <Info className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div
      className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 relative group ${!notification.read ? "bg-primary/5" : ""}`}
      onClick={() => onRead(notification.id)}
    >
      <div className="shrink-0 mt-1">{getIcon()}</div>
      <div className="flex flex-col gap-0.5 flex-grow pr-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[14px] text-gray-900">
            {notification.title}
          </span>
          <span className="text-[11px] text-gray-400 whitespace-nowrap">
            {notification.time}
          </span>
        </div>
        <p className="text-[13px] text-gray-600 line-clamp-2 leading-relaxed">
          {notification.message}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(notification.id);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-300 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
        title="Delete notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

const FeedItemSkeleton = () => (
  <div className="flex flex-col bg-white h-full border border-gray-100 rounded-sm p-1 overflow-hidden relative group">
    <div className="w-full relative pt-[75%] bg-gray-100 mb-4 shrink-0 rounded-sm overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
    </div>
    <div className="px-2 flex flex-col flex-grow">
      <div className="flex items-center justify-between mb-2">
        <div className="h-6 bg-gray-100 rounded w-1/2 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
        <div className="h-6 bg-gray-100 rounded w-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
      </div>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div className="h-4 bg-gray-100 rounded w-1/3 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
          </div>
          <div className="h-4 bg-gray-100 rounded w-1/4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
          </div>
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="h-4 bg-gray-100 rounded w-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
        <div className="h-4 bg-gray-100 rounded w-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
        <div className="h-4 bg-gray-100 rounded w-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
      </div>
      <div className="mt-auto">
        <div className="h-10 bg-gray-100 rounded w-full mb-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
        <div className="h-12 bg-gray-100 rounded w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
        </div>
      </div>
    </div>
  </div>
);

import { HelpPage } from "./HelpPage";

const MobileMenu = ({
  isOpen,
  onClose,
  onProfileClick,
  onLogout,
  onCreateClick,
  onHelpClick,
}: {
  isOpen: boolean;
  onClose: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onCreateClick: () => void;
  onHelpClick: () => void;
}) => {
  const [view, setView] = useState<"main" | "language">("main");

  if (!isOpen) return null;

  const languages = [
    { name: "Hindi", flag: "🇮🇳" },
    { name: "English (USA)", flag: "🇺🇸" },
    { name: "English (UK)", flag: "🇬🇧" },
    { name: "French", flag: "🇫🇷" },
    { name: "Russian", flag: "🇷🇺" },
    { name: "Mexican", flag: "🇲🇽" },
    { name: "Spanish", flag: "🇪🇸" },
  ];

  return (
    <div className="fixed inset-0 z-[200] md:hidden">
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="absolute right-0 top-0 h-full w-[320px] bg-white shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col rounded-l-3xl overflow-hidden">
        <div className="p-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-700 text-white p-1.5 rounded-full shadow-lg hover:bg-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {view === "main" ? (
          <div className="flex-grow flex flex-col px-6 overflow-y-auto pb-10">
            <div className="flex flex-col items-center mb-12">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="User"
                  className="w-28 h-28 rounded-full object-cover mb-4 border-4 border-white shadow-xl"
                />
              </div>
              <span className="font-serif font-bold text-[22px] text-gray-800 tracking-tight">
                Merlin Morgana
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              <button
                className="flex items-center justify-between w-full bg-[#f4f7ff] p-4 rounded-sm group active:scale-[0.98] transition-all"
                onClick={() => {
                  onCreateClick();
                  onClose();
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#5c85c8]/20 p-2.5 rounded-sm">
                    <Plus className="w-5 h-5 text-[#5c85c8]" />
                  </div>
                  <span className="text-gray-800 font-medium text-[16px]">
                    Create a Kunda Box
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button
                className="flex items-center justify-between w-full bg-[#f4f7ff] p-4 rounded-sm group active:scale-[0.98] transition-all"
                onClick={() => {
                  onProfileClick();
                  onClose();
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#5c85c8]/20 p-2.5 rounded-sm">
                    <User className="w-5 h-5 text-[#5c85c8]" />
                  </div>
                  <span className="text-gray-800 font-medium text-[16px]">
                    View Profile
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="flex items-center justify-between w-full bg-[#f4f7ff] p-4 rounded-sm group active:scale-[0.98] transition-all">
                <div className="flex items-center gap-4">
                  <div className="bg-[#5c85c8]/20 p-2.5 rounded-sm">
                    <Wallet className="w-5 h-5 text-[#5c85c8]" />
                  </div>
                  <span className="text-gray-800 font-medium text-[16px]">
                    Payment
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="flex items-center justify-between w-full bg-[#f4f7ff] p-4 rounded-sm group active:scale-[0.98] transition-all">
                <div className="flex items-center gap-4">
                  <div className="bg-[#5c85c8]/20 p-2.5 rounded-sm">
                    <FileText className="w-5 h-5 text-[#5c85c8]" />
                  </div>
                  <span className="text-gray-800 font-medium text-[16px]">
                    Transactions
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="mt-12">
              <div className="h-px bg-gray-100 w-full mb-8"></div>

              <div className="flex flex-col gap-6">
                <button
                  className="flex items-center justify-between w-full group active:bg-gray-50 p-2 rounded-sm transition-colors"
                  onClick={() => setView("language")}
                >
                  <div className="flex items-center gap-4">
                    <Globe className="w-6 h-6 text-[#5c85c8]" />
                    <span className="text-gray-800 font-medium text-[17px]">
                      Change Language
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 rotate-90" />
                </button>

                <button
                  className="flex items-center gap-4 w-full group active:bg-gray-50 p-2 rounded-sm transition-colors"
                  onClick={() => {
                    onHelpClick();
                    onClose();
                  }}
                >
                  <MessageCircle className="w-6 h-6 text-[#5c85c8]" />
                  <span className="text-gray-800 font-medium text-[17px]">
                    Help
                  </span>
                </button>

                <button
                  className="flex items-center justify-between w-full group active:bg-gray-50 p-2 rounded-sm transition-colors"
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-[#5c85c8] p-1.5 rounded-sm">
                      <LogOut className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium text-[17px]">
                      Log Out
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-grow flex flex-col px-6 overflow-y-auto pb-10">
            <div className="flex items-center mb-8">
              <button
                onClick={() => setView("main")}
                className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>
              <h3 className="font-serif font-bold text-[20px] text-gray-800 ml-2">
                Select Language
              </h3>
            </div>
            <div className="flex flex-col gap-8">
              {languages.map((lang) => (
                <button
                  key={lang.name}
                  className="flex items-center gap-5 w-full group active:scale-[0.98] transition-transform"
                  onClick={() => setView("main")}
                >
                  <span className="text-3xl">{lang.flag}</span>
                  <span className="text-gray-800 font-medium text-[18px]">
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Header = ({
  onHomeClick,
  onProfileClick,
  onCreateClick,
  isLoggedIn = true,
  onLogout,
  onLoginClick,
  onSignUpClick,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: {
  onHomeClick?: () => void;
  onProfileClick?: () => void;
  onCreateClick?: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
  onLoginClick?: () => void;
  onSignUpClick?: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchValue]);

  useEffect(() => {
    if (debouncedSearch) {
      console.log("Searching for:", debouncedSearch);
      // Here you would typically call an API
    }
  }, [debouncedSearch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isUserDropdownOpen &&
        !(event.target as Element).closest(".user-dropdown-container")
      ) {
        setIsUserDropdownOpen(false);
      }
      if (
        isNotificationOpen &&
        !(event.target as Element).closest(".notification-container")
      ) {
        setIsNotificationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isUserDropdownOpen, isNotificationOpen]);

  const handleNotificationClick = (id: string) => {
    onNotificationRead(id);
    setIsNotificationOpen(false);
  };

  return (
    <>
      <header className="flex flex-col bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
          <div
            className="flex items-center gap-1 cursor-pointer group"
            onClick={onHomeClick}
          >
            <div className="bg-primary text-white font-serif font-bold text-xl md:text-2xl w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-sm mr-[2px] group-hover:bg-primary/90 transition-colors">
              K
            </div>
            <span className="font-serif text-xl md:text-2xl tracking-tight text-gray-900 group-hover:text-primary transition-colors">
              undaBox
            </span>
          </div>

          <div className="hidden lg:flex items-center bg-[#f4f5f7] rounded-sm px-4 py-2 w-[300px] xl:w-[450px] focus-within:ring-1 focus-within:ring-primary/20 transition-all relative">
            <Search className="w-4 h-4 text-gray-400 mr-3" strokeWidth={2} />
            <input
              type="text"
              placeholder="Search for a Kunda box"
              className="bg-transparent outline-none text-[14px] w-full font-sans placeholder-gray-400 text-gray-800 pr-8"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            {searchValue && (
              <button
                onClick={() => setSearchValue("")}
                className="absolute right-12 p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={onFilterToggle}
              className="ml-2 p-1.5 hover:bg-gray-200 rounded-sm transition-colors text-gray-500"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 font-sans text-[14px] lg:text-[15px] font-medium">
            {isLoggedIn ? (
              <>
                <div className="relative notification-container">
                  <button
                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                    className="relative p-2 text-gray-600 hover:text-primary transition-colors"
                  >
                    <Bell className="w-6 h-6" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 bg-danger text-white text-[10px] font-bold min-w-[16px] h-[16px] flex items-center justify-center rounded-full border-2 border-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {isNotificationOpen && (
                    <div className="absolute right-0 top-full mt-4 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-[100] animate-in fade-in zoom-in-95 duration-200">
                      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h3 className="font-bold text-gray-900">
                          Notifications
                        </h3>
                        <button
                          onClick={onMarkAllNotificationsAsRead}
                          className="text-[12px] text-primary font-medium hover:underline"
                        >
                          Mark all as read
                        </button>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <NotificationItem
                              key={n.id}
                              notification={n}
                              onRead={handleNotificationClick}
                              onDelete={onNotificationDelete}
                            />
                          ))
                        ) : (
                          <div className="p-8 text-center text-gray-500">
                            <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                            <p className="text-[14px]">No new notifications</p>
                          </div>
                        )}
                      </div>
                      <div className="p-3 border-t border-gray-100 text-center bg-gray-50/50">
                        <button className="text-[13px] text-gray-600 font-medium hover:text-primary transition-colors">
                          View all notifications
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={onCreateClick}
                  className="px-4 lg:px-6 py-1.5 bg-[#5c85c8] text-white rounded-sm hover:bg-[#5c85c8]/90 transition-colors shadow-sm hover:shadow-md active:scale-[0.98]"
                >
                  Create a Kunda Box
                </button>
                <a
                  href="#"
                  onClick={onHelpClick}
                  className="text-gray-800 hover:text-primary transition-colors"
                >
                  Help
                </a>
                <div className="relative user-dropdown-container">
                  <div
                    className="flex items-center gap-2 cursor-pointer group"
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  >
                    <div className="w-8 h-8 rounded-full border-2 border-gray-900 flex items-center justify-center group-hover:border-primary transition-colors overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                        alt="User"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-gray-900 group-hover:text-primary transition-colors hidden xl:block">
                      Merlin Morgana
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isUserDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </div>

                  {isUserDropdownOpen && (
                    <div className="absolute right-0 top-full mt-4 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-4 z-[100] animate-in fade-in zoom-in-95 duration-200">
                      <div className="flex flex-col gap-1 px-2">
                        <button
                          onClick={() => {
                            onCreateClick?.();
                            setIsUserDropdownOpen(false);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                        >
                          <div className="bg-[#5c85c8]/10 p-2 rounded-md">
                            <Plus className="w-5 h-5 text-[#5c85c8]" />
                          </div>
                          <span className="font-medium text-gray-800">
                            Create a Kunda Box
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            onProfileClick?.();
                            setIsUserDropdownOpen(false);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                        >
                          <div className="bg-[#5c85c8]/10 p-2 rounded-md">
                            <User className="w-5 h-5 text-[#5c85c8]" />
                          </div>
                          <span className="font-medium text-gray-800">
                            View Profile
                          </span>
                        </button>

                        <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left">
                          <div className="bg-[#5c85c8]/10 p-2 rounded-md">
                            <Wallet className="w-5 h-5 text-[#5c85c8]" />
                          </div>
                          <span className="font-medium text-gray-800">
                            Payment
                          </span>
                        </button>

                        <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left">
                          <div className="bg-[#5c85c8]/10 p-2 rounded-md">
                            <FileText className="w-5 h-5 text-[#5c85c8]" />
                          </div>
                          <span className="font-medium text-gray-800">
                            Transactions
                          </span>
                        </button>

                        <div className="h-px bg-gray-100 my-2 mx-4"></div>

                        <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left">
                          <Globe className="w-5 h-5 text-[#5c85c8]" />
                          <span className="font-medium text-gray-800">
                            Change Language
                          </span>
                        </button>

                        <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left">
                          <MessageCircle className="w-5 h-5 text-[#5c85c8]" />
                          <span className="font-medium text-gray-800">
                            Help
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            onLogout?.();
                            setIsUserDropdownOpen(false);
                          }}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors text-left text-danger"
                        >
                          <div className="bg-danger/10 p-2 rounded-md">
                            <LogOut className="w-5 h-5 text-danger" />
                          </div>
                          <span className="font-medium">Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <a
                  href="#"
                  onClick={onHomeClick}
                  className="text-gray-800 hover:text-primary transition-colors"
                >
                  Home
                </a>
                <a
                  href="#"
                  onClick={onHelpClick}
                  className="text-gray-800 hover:text-primary transition-colors"
                >
                  Help
                </a>
                <div className="flex items-center gap-3 lg:gap-4 ml-2">
                  <button
                    onClick={onLoginClick}
                    className="px-4 lg:px-6 py-1.5 border border-gray-300 text-primary rounded-sm hover:bg-gray-50 transition-colors active:scale-[0.98]"
                  >
                    Log In
                  </button>
                  <button
                    onClick={onSignUpClick}
                    className="px-4 lg:px-6 py-1.5 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md active:scale-[0.98]"
                  >
                    Sign Up
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={onFilterToggle}>
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
            <Search className="w-5 h-5 text-gray-600" />
            <button onClick={() => setIsMenuOpen(true)}>
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onProfileClick={onProfileClick || (() => {})}
        onLogout={onLogout || (() => {})}
        onCreateClick={onCreateClick || (() => {})}
        onHelpClick={onHelpClick || (() => {})}
      />
    </>
  );
};

const CategoryTabs = () => {
  const categories = [
    "All",
    "Trending",
    "Latest",
    "Art",
    "Nature",
    "NFT",
    "Abstract",
    "Fantasy",
    "Sci-Fi",
    "Photography",
    "Digital",
    "3D",
  ];

  return (
    <div className="w-full overflow-x-auto no-scrollbar bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex items-center gap-2 md:gap-3">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`whitespace-nowrap px-5 py-2 rounded-none text-[14px] md:text-[15px] font-sans font-medium transition-all ${
              index === 0
                ? "bg-primary text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <div className="flex flex-col mb-8 mt-12 md:mt-16">
    <div className="flex items-center justify-between py-2">
      <h2 className="font-serif font-bold text-[28px] md:text-[36px] text-gray-900 tracking-tight">
        {title}
      </h2>
      <div className="flex items-center gap-3 md:gap-5">
        <div className="flex items-center gap-1 md:gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95">
            <ChevronLeft className="w-5 h-5 text-gray-600" strokeWidth={2} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95">
            <ChevronRight className="w-5 h-5 text-gray-600" strokeWidth={2} />
          </button>
        </div>
        <button className="text-[14px] md:text-[15px] text-primary hover:text-primary/80 transition-colors font-semibold uppercase tracking-wider">
          View All
        </button>
      </div>
    </div>
    <div className="h-px w-full bg-gradient-to-r from-gray-200 via-gray-100 to-transparent mt-2"></div>
  </div>
);

const MiniChart = () => {
  const [activePoint, setActivePoint] = useState(1);
  const points = [
    { x: 25, y: 30, price: "$80", date: "Mar, 2025" },
    { x: 50, y: 15, price: "$100", date: "May, 2025" },
    { x: 75, y: 35, price: "$120", date: "Jul, 2025" },
    { x: 100, y: 10, price: "$150", date: "Aug, 2025" },
  ];

  return (
    <div
      className="relative w-[100px] h-[45px] flex items-end shrink-0 mt-2 group cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        setActivePoint((prev) => (prev + 1) % points.length);
      }}
    >
      <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 100 45" className="w-full h-full overflow-visible">
          <path
            d={`M 0 45 L ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`}
            fill="none"
            stroke="#5c85c8"
            strokeWidth="2"
            className="group-hover:stroke-primary transition-colors"
          />
          {points.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={activePoint === idx ? "3.5" : "0"}
              fill="#333"
              stroke="white"
              strokeWidth={activePoint === idx ? "1.5" : "0"}
              className="transition-all duration-300"
            />
          ))}
        </svg>

        <div
          className="absolute bg-[#5c85c8] text-white text-[10px] leading-[1.3] px-2 py-1 rounded-sm shadow-sm whitespace-nowrap z-10 transition-all duration-300 pointer-events-none"
          style={{
            left: `${points[activePoint].x}%`,
            top: `${points[activePoint].y}px`,
            transform: "translate(-100%, -100%)",
            marginLeft: "-6px",
            marginTop: "-6px",
            opacity: 1,
          }}
        >
          <div>{points[activePoint].price}</div>
          <div className="text-white/80">{points[activePoint].date}</div>
          <div className="absolute -bottom-[4px] right-[6px] w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#5c85c8]"></div>
        </div>
      </div>
    </div>
  );
};

interface FeedItemProps {
  id: number;
  image: string;
  title: string;
  creator: string;
  creatorAvatar: string;
  isVerified?: boolean;
  tags: string[];
  likes: number;
  prints: number;
  views: number;
  copiesStatus: string;
  price: string;
  buttonText: string;
  isLiked?: boolean;
  onLikeToggle?: (id: number) => void;
  onTagClick?: (tag: string) => void;
  isOwned?: boolean;
  onResellClick?: () => void;
}

const FeedItem: React.FC<FeedItemProps & { onClick: () => void }> = ({
  id,
  image,
  title,
  creator,
  creatorAvatar,
  isVerified = false,
  tags,
  likes,
  prints,
  views,
  copiesStatus,
  price,
  buttonText,
  isLiked = false,
  onLikeToggle,
  onTagClick,
  isOwned = false,
  onResellClick,
  onClick,
}) => {
  const isSoldOut = copiesStatus.toLowerCase() === "sold out";
  const [isFollowed, setIsFollowed] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toggleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newFollowState = !isFollowed;
    setIsFollowed(newFollowState);
    if (newFollowState) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onLikeToggle) {
      onLikeToggle(id);
    }
  };

  const visibleTags = showAllTags ? tags : tags.slice(0, 3);
  const hasMoreTags = tags.length > 3;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col bg-white h-full cursor-pointer group border border-transparent hover:border-gray-100 transition-all rounded-sm p-1"
      onClick={onClick}
    >
      <div className="w-full relative pt-[75%] bg-gray-100 mb-4 shrink-0 overflow-hidden rounded-sm">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-gray-900/95 text-white px-4 py-2 rounded-full text-[13px] font-bold flex items-center gap-2 shadow-lg z-20 whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Following {creator}
            </motion.div>
          )}
        </AnimatePresence>
        {!isSoldOut && (
          <div className="absolute top-3 left-3 bg-white px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm z-10">
            <Flame className="w-3.5 h-3.5 text-danger" fill="currentColor" />
            <span className="text-[10px] font-semibold text-gray-900 uppercase tracking-widest">
              Trending
            </span>
          </div>
        )}
      </div>
      <div className="px-3 pb-3 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <h3 className="font-serif font-bold text-[20px] md:text-[22px] text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-1.5 shrink-0 cursor-pointer bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded-full transition-colors group/like relative"
            onClick={handleLikeClick}
          >
            <Heart
              className={`w-[16px] h-[16px] md:w-[18px] md:h-[18px] transition-colors ${isLiked ? "text-danger" : "text-gray-400 hover:text-danger"}`}
              fill={isLiked ? "currentColor" : "none"}
              stroke={isLiked ? "none" : "currentColor"}
            />
            <span
              className={`text-[14px] md:text-[15px] font-bold transition-colors ${isLiked ? "text-danger" : "text-gray-600"}`}
            >
              {isLiked ? likes + 1 : likes}
            </span>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] font-medium rounded opacity-0 group-hover/like:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
              Likes
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </motion.div>
        </div>

        <div className="flex items-start justify-between mb-4 gap-2">
          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex items-center gap-3">
              <img
                src={creatorAvatar}
                alt={creator}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover shrink-0 shadow-sm border border-gray-100"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <a
                    href="#"
                    className="font-sans font-semibold text-gray-900 text-[15px] md:text-[16px] hover:text-primary truncate leading-tight flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {creator}
                    {isVerified && (
                      <div
                        className="bg-primary text-white rounded-full p-[3px]"
                        title="Verified Creator"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                    )}
                  </a>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleFollow}
                  className={`flex items-center gap-1 transition-all duration-300 w-fit ${isFollowed ? "text-emerald-600" : "text-primary hover:text-primary/80"}`}
                >
                  {isFollowed ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5" strokeWidth={2.5} />
                      <span className="font-sans text-[13px] font-bold">
                        Following
                      </span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" strokeWidth={2.5} />
                      <span className="font-sans text-[13px] font-bold">
                        Follow
                      </span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap mt-1">
              {visibleTags.map((tag) => (
                <a
                  key={tag}
                  href="#"
                  className="font-sans text-gray-600 text-[12px] md:text-[13px] hover:text-primary hover:bg-primary/10 transition-colors whitespace-nowrap bg-gray-100 px-2.5 py-1 rounded-full font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (onTagClick) onTagClick(tag);
                  }}
                >
                  {tag}
                </a>
              ))}
              {hasMoreTags && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowAllTags(!showAllTags);
                  }}
                  className="font-sans text-gray-500 text-[12px] md:text-[13px] hover:text-primary font-bold transition-colors px-2 py-1"
                >
                  {showAllTags ? "Show less" : `+${tags.length - 3} more`}
                </button>
              )}
            </div>
          </div>
          <div className="shrink-0 scale-90 origin-right mt-1">
            <MiniChart />
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between gap-1 mb-4 bg-white">
            <div className="flex items-center gap-2 md:gap-3 text-gray-500 text-[13px] md:text-[14px] font-medium shrink min-w-0">
              <div className="flex items-center gap-1.5 shrink-0 group/icon relative">
                <Printer
                  className="w-[16px] h-[16px] text-gray-400"
                  strokeWidth={2}
                />
                <span className="text-gray-700">{prints}</span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] font-medium rounded opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                  Prints
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300 shrink-0"></div>
              <div className="flex items-center gap-1.5 shrink-0 group/icon relative">
                <Eye
                  className="w-[16px] h-[16px] text-gray-400"
                  strokeWidth={2}
                />
                <span className="text-gray-700">{views}</span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] font-medium rounded opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                  Views
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300 shrink-0"></div>
              <div className="flex items-center gap-1.5 min-w-0 group/icon relative">
                <Copy
                  className="w-[16px] h-[16px] text-gray-400 shrink-0"
                  strokeWidth={2}
                />
                <span
                  className={`${isSoldOut ? "text-danger font-bold" : "text-gray-700"} truncate`}
                >
                  {copiesStatus}
                </span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] font-medium rounded opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                  Copies
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
            </div>
            <div className="bg-[#f4f5f7] px-3 md:px-4 py-1.5 md:py-2 rounded-sm text-gray-900 font-sans font-bold text-[14px] md:text-[17px] shrink-0 shadow-sm">
              {price}
            </div>
          </div>

          <button
            className={`w-full font-sans text-[16px] md:text-[18px] font-bold py-3 md:py-4 rounded-sm transition-all shadow-sm hover:shadow-md active:scale-[0.98] relative overflow-hidden group ${isOwned ? "bg-white text-primary border border-primary hover:bg-gray-50" : isSoldOut ? "bg-[#1a232e] text-white hover:bg-black" : "bg-primary text-white hover:bg-primary/90"}`}
            onClick={(e) => {
              e.stopPropagation();
              if (isOwned && onResellClick) {
                onResellClick();
              } else {
                onClick();
              }
            }}
          >
            {!isSoldOut && !isOwned && (
              <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
            )}
            <span className="relative z-10">
              {isOwned ? "Resell" : isSoldOut ? "Buy From Owners" : buttonText}
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Footer = () => (
  <footer className="bg-[#f0f4f8] pt-16 pb-8 mt-12">
    <div className="max-w-[1400px] mx-auto px-4 md:px-8">
      <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-1 cursor-pointer group">
            <div className="bg-primary text-white font-serif font-bold text-4xl w-12 h-12 flex items-center justify-center rounded-sm mr-[2px] group-hover:bg-primary/90 transition-colors">
              K
            </div>
            <span className="font-serif text-[32px] tracking-tight text-gray-900 group-hover:text-primary transition-colors">
              undaBox
            </span>
          </div>
          <p className="text-gray-500 text-[14px] leading-relaxed max-w-[250px]">
            Displayed prices are in USD. Transactions are performed with
            Ethereum.
          </p>
          <div className="flex gap-4">
            <button className="w-8 h-8 rounded-full bg-[#5c85c8] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
              <Facebook className="w-4 h-4" fill="currentColor" stroke="none" />
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-300 text-gray-400 flex items-center justify-center hover:bg-white transition-colors">
              <Instagram className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="font-bold text-[13px] uppercase tracking-wider text-gray-900">
            Resources
          </h3>
          <div className="flex flex-wrap md:flex-col gap-x-8 gap-y-3 text-gray-500 text-[14px]">
            <a href="#" className="hover:text-primary transition-colors">
              Help
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Blog
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Disclaimer
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Payment Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Refunds & Return Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-8 text-gray-400 text-[13px]">
        kunda Box Corp 2000-2025, All Rights Reserved
      </div>
    </div>
  </footer>
);

const popularData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "Sold Out",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: false,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "5 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
];

const flowersData = [
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1495954484750-af469f2f9be5?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: false,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1535083252446-faea5c140da8?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 11,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "2 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
];

const natureData = [
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: false,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "10 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    title: "Beautiful Building",
    creator: "Pati Arman",
    creatorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    isVerified: true,
    tags: ["#lovely", "#Beautiful", "#Earth"],
    likes: 100,
    prints: 100,
    views: 100,
    copiesStatus: "8 Copies left",
    price: "$80,000",
    buttonText: "Invest Now",
  },
];

const UserListContent = ({
  type,
  users,
  onToggleFollow,
  onRemoveUser,
}: {
  type: "Followers" | "Following";
  users: any[];
  onToggleFollow: (id: number) => void;
  onRemoveUser: (id: number) => void;
}) => (
  <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3">
    {users.map((user) => (
      <div
        key={user.id}
        className="border border-gray-100 rounded-sm p-4 flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-[16px] text-gray-900">
                {user.name}
              </span>
              <span className="text-gray-300">.</span>
              <button
                onClick={() => onToggleFollow(user.id)}
                className={`text-[14px] font-medium transition-colors ${user.isFollowing ? "text-[#4caf50]" : "text-[#5c85c8] hover:underline"}`}
              >
                {user.isFollowing ? "Following" : "Follow"}
              </button>
            </div>
            <span className="text-gray-500 text-[13px] font-medium">
              {user.followers} <span className="font-normal">Followers</span>
            </span>
          </div>
        </div>

        {type === "Followers" ? (
          <button
            onClick={() => onRemoveUser(user.id)}
            className="px-5 py-1.5 border border-[#5c85c8] text-[#5c85c8] rounded-sm text-[14px] font-medium hover:bg-[#5c85c8]/5 transition-colors"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={() => onToggleFollow(user.id)}
            className={`px-5 py-1.5 rounded-sm text-[14px] font-medium transition-all ${user.isFollowing ? "border border-[#5c85c8] text-[#5c85c8] hover:bg-[#5c85c8]/5" : "bg-[#5c85c8] text-white hover:bg-[#5c85c8]/90 shadow-sm"}`}
          >
            {user.isFollowing ? "Following" : "Follow"}
          </button>
        )}
      </div>
    ))}
  </div>
);

const UserListOverlay = ({
  type,
  isOpen,
  onClose,
}: {
  type: "Followers" | "Following";
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 2,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 3,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 4,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 5,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 6,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 7,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 8,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
  ]);

  if (!isOpen) return null;

  const toggleFollow = (id: number) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, isFollowing: !u.isFollowing } : u,
      ),
    );
  };

  const removeUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="bg-white w-full max-w-[450px] rounded-sm shadow-2xl relative z-10 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 flex items-center justify-center relative">
          <h2 className="font-serif font-bold text-[22px] text-gray-900">
            {type}
          </h2>
          <button
            onClick={onClose}
            className="absolute right-6 text-gray-400 hover:text-gray-900 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4">
          <div className="bg-[#f2f2f2] rounded-sm px-4 py-2.5 flex items-center gap-3">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none text-[15px] w-full font-sans text-gray-800 placeholder-gray-400"
            />
          </div>
        </div>

        <UserListContent
          type={type}
          users={users}
          onToggleFollow={toggleFollow}
          onRemoveUser={removeUser}
        />
      </div>
    </div>
  );
};

const UserListPage = ({
  type,
  onBack,
}: {
  type: "Followers" | "Following";
  onBack: () => void;
}) => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 2,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 3,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 4,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 5,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 6,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 7,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 8,
      name: "Pati Arman",
      followers: "100k",
      isFollowing: type === "Following",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
  ]);

  const toggleFollow = (id: number) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, isFollowing: !u.isFollowing } : u,
      ),
    );
  };

  const removeUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-50">
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="font-serif font-bold text-[22px] text-gray-900">
          {type}
        </h2>
        <div className="w-6 h-6"></div>
      </div>

      <div className="p-4">
        <div className="bg-[#f2f2f2] rounded-sm px-4 py-2.5 flex items-center gap-3">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-[15px] w-full font-sans text-gray-800 placeholder-gray-400"
          />
        </div>
      </div>

      <UserListContent
        type={type}
        users={users}
        onToggleFollow={toggleFollow}
        onRemoveUser={removeUser}
      />
    </div>
  );
};

const CreatePage = ({
  onBack,
  onProfileClick,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: {
  onBack: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
}) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [copies, setCopies] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);
  const [submitState, setSubmitState] = useState<
    "idle" | "processing" | "success"
  >("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newImages = Array.from(e.target.files).map((file: File, index) => {
        const url = URL.createObjectURL(file);
        const size = (file.size / (1024 * 1024)).toFixed(2) + "MB";
        return {
          id: Date.now() + index,
          url,
          size,
          resolution: "Auto",
          isFree: false,
          error: file.size > 100 * 1024 * 1024, // 100MB
        };
      });
      setImages((prev) => {
        const updatedImages = [...prev, ...newImages];
        if (updatedImages.some((img) => img.error)) {
          setErrors((errs) => ({
            ...errs,
            images: "Please remove images that exceed the 100MB limit",
          }));
        } else {
          setErrors((errs) => ({ ...errs, images: "" }));
        }
        return updatedImages;
      });
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (tags.length < 10 && !tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
        setTagInput("");
      }
    }
  };

  const toggleFree = (id: number) => {
    setImages(
      images.map((img) =>
        img.id === id ? { ...img, isFree: !img.isFree } : img,
      ),
    );
  };

  const deleteImage = (id: number) => {
    setImages((prev) => {
      const newImages = prev.filter((img) => img.id !== id);
      if (!newImages.some((img) => img.error)) {
        setErrors((errs) => {
          if (errs.images === "Please remove images that exceed the 100MB limit") {
            return { ...errs, images: "" };
          }
          return errs;
        });
      }
      return newImages;
    });
    if (currentPreviewIndex >= images.length - 1) {
      setCurrentPreviewIndex(Math.max(0, images.length - 2));
    }
  };

  const moveImage = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index > 0) {
      const newImages = [...images];
      [newImages[index - 1], newImages[index]] = [
        newImages[index],
        newImages[index - 1],
      ];
      setImages(newImages);
    } else if (direction === "down" && index < images.length - 1) {
      const newImages = [...images];
      [newImages[index + 1], newImages[index]] = [
        newImages[index],
        newImages[index + 1],
      ];
      setImages(newImages);
    }
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length < 4) {
      newErrors.title = "Title is too short";
    }

    if (!price.trim()) {
      newErrors.price = "Price is required";
    } else if (isNaN(Number(price)) || Number(price) <= 0) {
      newErrors.price = "Please enter a valid price";
    }

    if (!copies.trim()) {
      newErrors.copies = "Number of copies is required";
    } else if (
      isNaN(Number(copies)) ||
      !Number.isInteger(Number(copies)) ||
      Number(copies) <= 0
    ) {
      newErrors.copies = "Please enter a valid whole number";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (images.length === 0) {
      newErrors.images = "Please upload at least one image";
    } else if (images.some((img) => img.error)) {
      newErrors.images = "Please remove images that exceed the 100MB limit";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitState("processing");
    setTimeout(() => {
      setSubmitState("success");
      // In a real app, this would create the item and pass it back
      // For now, we'll just simulate success and go back
      setTimeout(() => {
        onBack();
      }, 1500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <Header
        onHomeClick={onBack}
        onProfileClick={onProfileClick}
        onCreateClick={() => {}}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-20">
        <div className="flex items-center gap-4 mb-6 md:mb-10">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-gray-900" />
          </button>
          <h1 className="font-serif font-bold text-[24px] md:text-[32px] text-gray-900">
            Create a Kunda Box
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8 order-2 lg:order-1">
            {/* Preview Card */}
            {images.length > 0 && (
              <div className="border border-gray-100 rounded-sm p-4 md:p-6 bg-white shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[14px] font-bold text-gray-900">
                    Preview
                  </span>
                  {images.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setCurrentPreviewIndex((prev) =>
                            prev > 0 ? prev - 1 : images.length - 1,
                          )
                        }
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="text-[12px] font-medium text-gray-500">
                        {currentPreviewIndex + 1} / {images.length}
                      </span>
                      <button
                        onClick={() =>
                          setCurrentPreviewIndex((prev) =>
                            prev < images.length - 1 ? prev + 1 : 0,
                          )
                        }
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="relative mb-4">
                  <img
                    src={images[currentPreviewIndex].url}
                    className="w-full aspect-[4/3] object-cover rounded-sm"
                  />
                </div>
                <h3 className="font-serif font-bold text-[18px] text-gray-900 mb-2">
                  {title || "Your Title Here"}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="text-primary font-sans text-[13px] underline decoration-primary/30 underline-offset-2">
                    Merlin Morgana
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tags.map((tag) => (
                    <span key={tag} className="text-primary text-[12px]">
                      #{tag}
                    </span>
                  ))}
                  {tags.length === 0 && (
                    <span className="text-gray-400 text-[12px] italic">
                      No tags added
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-gray-500 text-[13px]">
                      <Eye className="w-4 h-4" />
                      <span>0</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500 text-[13px]">
                      <Copy className="w-4 h-4" />
                      <span>{copies || "0"} Copies left</span>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-[14px]">
                    ${price || "0"}
                  </span>
                </div>
              </div>
            )}

            {/* Upload Area */}
            <div className="flex flex-col gap-2">
              <div
                className={`border-2 border-dashed ${errors.images ? "border-danger bg-danger/5" : "border-gray-200 bg-gray-50/30"} rounded-sm p-8 md:p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors`}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload
                  className={`w-8 h-8 md:w-10 md:h-10 ${errors.images ? "text-danger" : "text-gray-400"} mb-4`}
                />
                <span
                  className={`${errors.images ? "text-danger" : "text-gray-600"} font-medium mb-6 text-center text-[14px] md:text-[16px]`}
                >
                  Add Pictures to your Kunda Box
                </span>
                <button className="bg-[#5c85c8] text-white px-8 md:px-12 py-2.5 md:py-3 rounded-sm font-medium hover:bg-[#5c85c8]/90 transition-all shadow-md active:scale-[0.98]">
                  Browse
                </button>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
              </div>
              {errors.images && (
                <span className="text-danger text-[13px] font-medium">
                  {errors.images}
                </span>
              )}
            </div>

            {/* Image List */}
            {images.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-gray-900 text-[15px]">
                  Uploaded Images
                </h3>
                {images.map((img, index) => (
                  <div
                    key={img.id}
                    className="flex items-center justify-between p-3 border border-gray-100 rounded-sm bg-white shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={img.url}
                        className="w-12 h-12 object-cover rounded-sm"
                      />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-medium text-gray-900">
                          Image {index + 1}
                        </span>
                        <span className="text-[11px] text-gray-500">
                          {img.size}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFree(img.id)}
                        className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${img.isFree ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                      >
                        {img.isFree ? "Free Preview" : "Make Free"}
                      </button>
                      <button
                        onClick={() => deleteImage(img.id)}
                        className="p-1.5 text-gray-400 hover:text-danger transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7 border border-gray-100 rounded-sm p-4 md:p-6 lg:p-10 bg-white shadow-sm order-1 lg:order-2">
            <div className="flex flex-col gap-5 md:gap-6">
              {/* Title */}
              <div className="flex flex-col gap-2">
                <label className="font-bold text-gray-900 text-[14px] md:text-[15px]">
                  Kunda Box Title
                </label>
                <input
                  type="text"
                  placeholder="Enter a Title"
                  className={`w-full border ${errors.title ? "border-danger focus:ring-danger/20" : "border-gray-200 focus:border-primary"} rounded-sm p-3 outline-none transition-all text-gray-700 text-[14px] md:text-[15px]`}
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: "" });
                  }}
                />
                {errors.title && (
                  <span className="text-danger text-[12px] md:text-[13px] font-medium">
                    {errors.title}
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="flex flex-col gap-2">
                <label className="font-bold text-gray-900 text-[14px] md:text-[15px]">
                  Price
                </label>
                <input
                  type="text"
                  placeholder="USD"
                  className={`w-full border ${errors.price ? "border-danger focus:ring-danger/20" : "border-gray-200 focus:border-primary"} rounded-sm p-3 outline-none transition-all text-gray-700 text-[14px] md:text-[15px]`}
                  value={price}
                  onChange={(e) => {
                    setPrice(e.target.value);
                    if (errors.price) setErrors({ ...errors, price: "" });
                  }}
                />
                {errors.price && (
                  <span className="text-danger text-[12px] md:text-[13px] font-medium">
                    {errors.price}
                  </span>
                )}
              </div>

              {/* Number of Copies */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5">
                  <label className="font-bold text-gray-900 text-[14px] md:text-[15px]">
                    Number of Copies
                  </label>
                  <Info className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Enter Number of Copies"
                  className={`w-full border ${errors.copies ? "border-danger focus:ring-danger/20" : "border-gray-200 focus:border-primary"} rounded-sm p-3 outline-none transition-all text-gray-700 text-[14px] md:text-[15px]`}
                  value={copies}
                  onChange={(e) => {
                    setCopies(e.target.value);
                    if (errors.copies) setErrors({ ...errors, copies: "" });
                  }}
                />
                {errors.copies && (
                  <span className="text-danger text-[12px] md:text-[13px] font-medium">
                    {errors.copies}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label className="font-bold text-gray-900 text-[14px] md:text-[15px]">
                  Description
                </label>
                <textarea
                  placeholder="Add a description"
                  className={`w-full h-24 md:h-32 border ${errors.description ? "border-danger focus:ring-danger/20" : "border-gray-200 focus:border-primary"} rounded-sm p-3 md:p-4 outline-none transition-all resize-none text-gray-700 text-[14px] md:text-[15px]`}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description)
                      setErrors({ ...errors, description: "" });
                  }}
                />
                {errors.description && (
                  <span className="text-danger text-[12px] md:text-[13px] font-medium">
                    {errors.description}
                  </span>
                )}
              </div>

              {/* Add Tag */}
              <div className="flex flex-col gap-2">
                <label className="font-bold text-gray-900 text-[14px] md:text-[15px]">
                  Add Tag
                </label>
                <input
                  type="text"
                  placeholder="Enter Tags and press Enter"
                  className="w-full border border-gray-200 rounded-sm p-3 outline-none focus:border-primary transition-all text-gray-700 text-[14px] md:text-[15px]"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  <AnimatePresence>
                    {tags.map((tag) => (
                      <motion.div
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-2 bg-[#f0f4f8] text-[#5c85c8] px-3 py-1 rounded-full text-[12px] md:text-[13px] font-medium border border-[#5c85c8]/20"
                      >
                        {tag}
                        <button
                          onClick={() => removeTag(tag)}
                          className="hover:text-danger transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <span className="text-gray-400 text-[11px] md:text-[12px] mt-1">
                  Max 10 tags
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mt-2 md:mt-4">
                {submitState === "idle" && (
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-[#5c85c8] text-white py-3 md:py-3.5 rounded-sm font-medium hover:bg-[#5c85c8]/90 transition-all shadow-md active:scale-[0.98] text-[15px] md:text-[16px]"
                  >
                    Submit
                  </button>
                )}
                {submitState === "processing" && (
                  <button
                    disabled
                    className="w-full bg-[#5c85c8]/30 text-[#5c85c8] py-3 md:py-3.5 rounded-sm font-medium cursor-not-allowed flex items-center justify-center gap-2 text-[15px] md:text-[16px]"
                  >
                    <div className="w-4 h-4 border-2 border-[#5c85c8] border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </button>
                )}
                {submitState === "success" && (
                  <button
                    onClick={onBack}
                    className="w-full bg-[#5c85c8] text-white py-3 md:py-3.5 rounded-sm font-medium hover:bg-[#5c85c8]/90 transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 text-[15px] md:text-[16px]"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Uploaded Images Grid */}
        {images.length > 0 && (
          <div className="mt-12 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            <AnimatePresence>
              {images.map((img, idx) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col gap-3 md:gap-4 pb-6 md:pb-8 border-b border-dashed border-gray-200"
                >
                  <div className="relative group">
                    <img
                      src={img.url}
                      className="w-full aspect-[4/3] object-cover rounded-sm shadow-sm"
                    />
                    {img.error && (
                      <div className="absolute inset-0 bg-white/60 flex items-center justify-center p-4 md:p-6">
                        <div className="flex items-start gap-2 text-danger">
                          <AlertCircle className="w-4 h-4 md:w-5 md:h-5 shrink-0 mt-0.5" />
                          <span className="text-[12px] md:text-[13px] font-bold leading-tight">
                            This image file is too big Maximum is 100MB
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 md:gap-3">
                    <div className="flex justify-between items-center text-[12px] md:text-[13px] text-gray-500 font-medium">
                      <span>
                        {img.size} | {img.resolution}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] md:text-[14px] text-gray-900 font-medium">
                          {idx === 0 ? "Cover" : "Set as Free"}
                        </span>
                        {idx !== 0 && (
                          <input
                            type="checkbox"
                            checked={img.isFree}
                            onChange={() => toggleFree(img.id)}
                            className="w-3.5 h-3.5 md:w-4 md:h-4 accent-[#5c85c8]"
                          />
                        )}
                      </div>
                      <div className="flex items-center gap-3 md:gap-4">
                        <button
                          onClick={() => deleteImage(img.id)}
                          className="text-danger text-[13px] md:text-[14px] font-medium hover:underline"
                        >
                          Delete
                        </button>
                        <div className="flex items-center gap-1.5 md:gap-2 border border-gray-200 rounded-sm px-1.5 md:px-2 py-1">
                          <button
                            onClick={() => moveImage(idx, "up")}
                            disabled={idx === 0}
                            className="disabled:opacity-30"
                          >
                            <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400 rotate-180 cursor-pointer hover:text-gray-900" />
                          </button>
                          <span className="text-[12px] md:text-[13px] font-bold text-gray-900">
                            {idx + 1}/{images.length}
                          </span>
                          <button
                            onClick={() => moveImage(idx, "down")}
                            disabled={idx === images.length - 1}
                            className="disabled:opacity-30"
                          >
                            <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400 cursor-pointer hover:text-gray-900" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

const DetailedReport = ({
  onClose,
  creators,
}: {
  onClose: () => void;
  creators: any[];
}) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-serif font-bold text-xl text-gray-900">
              Detailed Referral Report
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Conversion Rate
              </span>
              <p className="text-2xl font-bold text-gray-900">12.5%</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Avg. Earnings
              </span>
              <p className="text-2xl font-bold text-gray-900">$164.20</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Active Referrals
              </span>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Next Payout
              </span>
              <p className="text-2xl font-bold text-gray-900">Mar 15</p>
            </div>
          </div>

          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14px]">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 font-bold text-gray-700">
                      Creator Name
                    </th>
                    <th className="px-6 py-4 font-bold text-gray-700">
                      Join Date
                    </th>
                    <th className="px-6 py-4 font-bold text-gray-700">
                      Total Revenue
                    </th>
                    <th className="px-6 py-4 font-bold text-gray-700">
                      Your Share (5%)
                    </th>
                    <th className="px-6 py-4 font-bold text-gray-700">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {creators.map((creator) => (
                    <tr
                      key={creator.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[12px] font-bold text-gray-500">
                            {creator.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">
                            {creator.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {creator.joined}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        ${(creator.earnings * 20).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 font-bold text-emerald-600">
                        ${creator.earnings.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            creator.status === "Active"
                              ? "bg-emerald-100 text-emerald-700"
                              : creator.status === "Pending"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {creator.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-all"
          >
            Close Report
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const WithdrawEarnings = ({
  onClose,
  balance,
}: {
  onClose: () => void;
  balance: number;
}) => {
  const [step, setStep] = useState<"amount" | "confirm" | "success">("amount");
  const [amount, setAmount] = useState(balance.toFixed(2));

  const handleWithdraw = () => {
    setStep("confirm");
    setTimeout(() => setStep("success"), 1500);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden p-8"
      >
        <AnimatePresence mode="wait">
          {step === "amount" && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <Wallet className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-gray-900 mb-2">
                Withdraw Earnings
              </h2>
              <p className="text-gray-500 text-[15px] mb-8">
                Enter the amount you'd like to transfer to your bank account.
              </p>

              <div className="w-full mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-bold text-gray-400 uppercase tracking-wider">
                    Available Balance
                  </span>
                  <span className="text-[13px] font-bold text-emerald-600">
                    ${balance.toFixed(2)}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-10 pr-4 text-2xl font-bold text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <button
                  onClick={handleWithdraw}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-[17px] hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-[0.98]"
                >
                  Continue to Withdrawal
                </button>
                <button
                  onClick={onClose}
                  className="w-full text-gray-500 font-bold py-2 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}

          {step === "confirm" && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center text-center py-10"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-gray-900 mb-2">
                Processing Request
              </h2>
              <p className="text-gray-500 text-[15px]">
                We're verifying your transaction. This will only take a moment.
              </p>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center mb-6 shadow-lg shadow-emerald-200">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-gray-900 mb-2">
                Transfer Initiated!
              </h2>
              <p className="text-gray-500 text-[15px] mb-8">
                Your withdrawal of{" "}
                <span className="font-bold text-gray-900">${amount}</span> has
                been successfully requested and will arrive in 3-5 business
                days.
              </p>

              <button
                onClick={onClose}
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-[17px] hover:bg-black transition-all active:scale-[0.98]"
              >
                Back to Dashboard
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const ReferralDashboard = ({ onClose }: { onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const referralCode = "MERLIN_KUNDA_2024";
  const referralLink = `https://kundabox.com/join?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const invitedCreators = [
    {
      id: 1,
      name: "Alice Wonderland",
      joined: "2024-01-15",
      earnings: 450.25,
      status: "Active",
    },
    {
      id: 2,
      name: "Bob Builder",
      joined: "2024-02-01",
      earnings: 120.5,
      status: "Active",
    },
    {
      id: 3,
      name: "Charlie Chocolate",
      joined: "2024-02-10",
      earnings: 85.0,
      status: "Pending",
    },
    {
      id: 4,
      name: "Diana Prince",
      joined: "2024-02-25",
      earnings: 0.0,
      status: "New",
    },
  ];

  const totalEarnings = invitedCreators.reduce((acc, c) => acc + c.earnings, 0);
  const referralPercentage = 5; // 5% for life

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-3xl rounded-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
        {showReport && (
          <DetailedReport
            onClose={() => setShowReport(false)}
            creators={invitedCreators}
          />
        )}
        {showWithdraw && (
          <WithdrawEarnings
            onClose={() => setShowWithdraw(false)}
            balance={totalEarnings * 0.8}
          />
        )}

        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-xl text-gray-900">
                Referral Program
              </h2>
              <p className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">
                Earn {referralPercentage}% for life from every creator you
                invite
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-primary/5 p-6 rounded-sm border border-primary/10">
              <div className="flex items-center gap-2 text-primary mb-2">
                <Users className="w-4 h-4" />
                <span className="text-[12px] font-bold uppercase tracking-wider">
                  Total Invited
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">
                {invitedCreators.length}
              </p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-sm border border-emerald-100">
              <div className="flex items-center gap-2 text-emerald-600 mb-2">
                <DollarSign className="w-4 h-4" />
                <span className="text-[12px] font-bold uppercase tracking-wider">
                  Total Earned
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">
                ${totalEarnings.toFixed(2)}
              </p>
            </div>
            <div className="bg-amber-50 p-6 rounded-sm border border-amber-100">
              <div className="flex items-center gap-2 text-amber-600 mb-2">
                <Wallet className="w-4 h-4" />
                <span className="text-[12px] font-bold uppercase tracking-wider">
                  Available to Withdraw
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">
                ${(totalEarnings * 0.8).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Gift className="w-5 h-5 text-primary" />
              Your Referral Link
            </h3>
            <div className="flex gap-2">
              <div className="flex-grow bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 font-mono text-[14px] text-gray-600 truncate">
                {referralLink}
              </div>
              <button
                onClick={handleCopy}
                className={`px-6 py-3 rounded-sm font-medium transition-all flex items-center gap-2 ${copied ? "bg-emerald-500 text-white" : "bg-gray-900 text-white hover:bg-black"}`}
              >
                {copied ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <p className="mt-3 text-[13px] text-gray-500 italic">
              Share this link with fellow creators. When they join and start
              selling, you'll earn {referralPercentage}% of their revenue
              automatically.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Invited Creators</h3>
              <button
                onClick={() => setShowReport(true)}
                className="text-primary text-[13px] font-medium hover:underline flex items-center gap-1"
              >
                View detailed report <ExternalLink className="w-3 h-3" />
              </button>
            </div>
            <div className="border border-gray-100 rounded-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[14px]">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 font-bold text-gray-700">
                        Creator
                      </th>
                      <th className="px-4 py-3 font-bold text-gray-700">
                        Joined
                      </th>
                      <th className="px-4 py-3 font-bold text-gray-700">
                        Your Earnings
                      </th>
                      <th className="px-4 py-3 font-bold text-gray-700">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {invitedCreators.map((creator) => (
                      <tr
                        key={creator.id}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="px-4 py-4 font-medium text-gray-900">
                          {creator.name}
                        </td>
                        <td className="px-4 py-4 text-gray-500">
                          {creator.joined}
                        </td>
                        <td className="px-4 py-4 font-bold text-emerald-600">
                          ${creator.earnings.toFixed(2)}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`px-2 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                              creator.status === "Active"
                                ? "bg-emerald-100 text-emerald-700"
                                : creator.status === "Pending"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {creator.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <div className="flex items-center gap-2 text-gray-500 text-[13px]">
            <Info className="w-4 h-4" />
            <span>Payments are processed every 30 days.</span>
          </div>
          <button
            onClick={() => setShowWithdraw(true)}
            className="bg-primary text-white px-8 py-3 rounded-sm font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
          >
            Withdraw Earnings
          </button>
        </div>
      </div>
    </div>
  );
};

const ProfilePage = ({
  onBack,
  onLogout,
  onNavigateToList,
  onCreateClick,
  likedIds,
  onLikeToggle,
  onFeedItemClick,
  onResellClick,
  onTransactionHistoryClick,
  onPreferencesClick,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: {
  onBack: () => void;
  onLogout: () => void;
  onNavigateToList: (type: "Followers" | "Following") => void;
  onCreateClick: () => void;
  likedIds: number[];
  onLikeToggle: (id: number) => void;
  onFeedItemClick: (item: FeedItemProps) => void;
  onResellClick: (item: FeedItemProps) => void;
  onTransactionHistoryClick: () => void;
  onPreferencesClick: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
}) => {
  const [activeTab, setActiveTab] = useState("Owned");
  const [historyTab, setHistoryTab] = useState("History");
  const [overlayType, setOverlayType] = useState<
    "Followers" | "Following" | null
  >(null);
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const tabs = ["Made", "Owned", "Selling", "Liked"];

  const [language, setLanguage] = useState("english");
  const [preferences, setPreferences] = useState({
    author_purchased_from_you: true,
    author_purchased_from_reseller: true,
    author_approved_to_sell: true,
    reseller_purchased: true,
    buyer_buy: true,
    buyer_sells_out: true,
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allData = [...popularData, ...flowersData, ...natureData];
  const likedItems = allData.filter((item) => likedIds.includes(item.id));
  const ownedItems = allData.slice(0, 3); // Mock owned items

  // Calculate statistics
  const madeItems = allData.filter(
    (item) =>
      item.creator === "Merlin Morgana" || item.creator === "{ Username }",
  );
  const totalCreated = madeItems.length || 42; // Fallback for demo
  const totalSales =
    madeItems.reduce(
      (acc, item) => acc + (parseInt(item.price.replace(/[^0-9]/g, "")) || 0),
      0,
    ) || 125000;
  const avgLikes =
    madeItems.length > 0
      ? Math.round(
          madeItems.reduce((acc, item) => acc + item.likes, 0) /
            madeItems.length,
        )
      : 850;

  const handleStatClick = (type: "Followers" | "Following") => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      onNavigateToList(type);
    } else {
      setOverlayType(type);
    }
  };

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <Header
        onHomeClick={onBack}
        onProfileClick={() => {}}
        onCreateClick={onCreateClick}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <UserListOverlay
        type={overlayType || "Followers"}
        isOpen={!!overlayType}
        onClose={() => setOverlayType(null)}
      />

      {isReferralOpen && (
        <ReferralDashboard onClose={() => setIsReferralOpen(false)} />
      )}

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 pt-10 pb-20">
        <div className="flex flex-col items-center md:flex-row md:justify-between mb-10 gap-4">
          <h1 className="font-serif font-bold text-[28px] md:text-[32px] text-gray-900 text-center md:text-left">
            {"{ Username }"}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative pt-20 md:pt-24">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
                    alt="Profile"
                    className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-white shadow-xl"
                  />
                  <button className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-gray-900 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-black transition-colors">
                    <Camera className="w-4 h-4 md:w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-6 md:p-10 flex flex-col items-center bg-white shadow-sm">
                <div className="mt-24 md:mt-36 w-full flex flex-col items-center">
                  <div className="flex items-center justify-center w-full max-w-[320px] mx-auto mb-8">
                    <div
                      className="flex flex-col items-center cursor-pointer group flex-1"
                      onClick={() => handleStatClick("Followers")}
                    >
                      <span className="font-bold text-[22px] md:text-[28px] text-gray-900 group-hover:text-primary transition-colors">
                        100k
                      </span>
                      <span className="text-gray-500 font-medium text-[13px] md:text-[15px] group-hover:text-primary transition-colors">
                        Followers
                      </span>
                    </div>
                    <div className="w-px h-8 md:h-10 bg-gray-200 border-dashed border-l mx-4 md:mx-6"></div>
                    <div
                      className="flex flex-col items-center cursor-pointer group flex-1"
                      onClick={() => handleStatClick("Following")}
                    >
                      <span className="font-bold text-[22px] md:text-[28px] text-gray-900 group-hover:text-primary transition-colors">
                        100k
                      </span>
                      <span className="text-gray-500 font-medium text-[13px] md:text-[15px] group-hover:text-primary transition-colors">
                        Following
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-px bg-gray-100 mb-8"></div>

                  {/* Aggregated Statistics */}
                  <div className="w-full grid grid-cols-3 gap-2 md:gap-4">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                        <Package className="w-5 h-5 md:w-6 h-6 text-primary" />
                      </div>
                      <span className="font-bold text-gray-900 text-[16px] md:text-[18px]">
                        {totalCreated}
                      </span>
                      <span className="text-[10px] md:text-[11px] text-gray-500 uppercase tracking-wider font-bold">
                        Created
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-2">
                        <DollarSign className="w-5 h-5 md:w-6 h-6 text-emerald-600" />
                      </div>
                      <span className="font-bold text-gray-900 text-[16px] md:text-[18px]">
                        ${(totalSales / 1000).toFixed(1)}k
                      </span>
                      <span className="text-[10px] md:text-[11px] text-gray-500 uppercase tracking-wider font-bold">
                        Sales
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-danger/10 flex items-center justify-center mb-2">
                        <Heart className="w-5 h-5 md:w-6 h-6 text-danger" />
                      </div>
                      <span className="font-bold text-gray-900 text-[16px] md:text-[18px]">
                        {avgLikes}
                      </span>
                      <span className="text-[10px] md:text-[11px] text-gray-500 uppercase tracking-wider font-bold">
                        Avg Likes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setIsReferralOpen(true)}
                className="flex items-center justify-between w-full bg-white hover:bg-primary/5 p-4 md:p-5 rounded-xl transition-all group border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Gift className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-primary font-bold text-[15px] md:text-[16px]">
                    Referral Program
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onTransactionHistoryClick}
                className="w-full bg-[#f8f9fa] hover:bg-gray-100 border border-gray-100 rounded-xl p-5 flex items-center justify-between transition-colors group"
              >
                <span className="font-bold text-gray-900 text-[16px]">
                  Transaction History
                </span>
                <ChevronRight className="w-5 h-5 text-[#5c85c8] group-hover:text-[#4a6b9c] transition-colors" />
              </button>
              <button
                onClick={onPreferencesClick}
                className="w-full bg-[#f8f9fa] hover:bg-gray-100 border border-gray-100 rounded-xl p-5 flex items-center justify-between transition-colors group"
              >
                <span className="font-bold text-gray-900 text-[16px]">
                  Email Preference
                </span>
                <ChevronRight className="w-5 h-5 text-[#5c85c8] group-hover:text-[#4a6b9c] transition-colors" />
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 border border-gray-100 rounded-sm p-6 md:p-10 bg-white shadow-sm">
            <div className="flex flex-col gap-8">
              {/* About Me */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-gray-900">About Me</h2>
                  <button className="flex items-center gap-1.5 text-primary font-medium hover:underline">
                    <span>Save</span>
                    <Save className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  placeholder="Your Profile"
                  className="w-full h-32 border border-gray-200 rounded-sm p-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none text-gray-700"
                />
              </div>

              {/* Payment Setup */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-bold text-gray-900">Payment Setup</h2>
                  <div className="flex items-center gap-1.5 text-[#4caf50] text-[12px] font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>SETUP COMPLETE</span>
                  </div>
                </div>
                <p className="text-gray-500 text-[14px] mb-4">
                  Your Payment Method is Setup
                </p>
                <button className="w-full bg-[#5c85c8] text-white py-3 rounded-sm font-medium hover:bg-[#5c85c8]/90 transition-colors">
                  Edit Payment Details
                </button>
              </div>

              {/* Payout */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-bold text-gray-900">Payout</h2>
                  <div className="flex items-center gap-1.5 text-[#4caf50] text-[12px] font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>SETUP COMPLETE</span>
                  </div>
                </div>
                <p className="text-gray-500 text-[14px] mb-4">
                  Please choose your home country to setup a payout details to
                  receive royalties from Kunda Box
                </p>
                <div className="relative mb-4">
                  <select className="w-full border border-gray-200 rounded-sm p-3 outline-none appearance-none bg-white text-gray-700">
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                  </select>
                  <ChevronRight className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none" />
                </div>
                <button className="w-full bg-[#5c85c8] text-white py-3 rounded-sm font-medium hover:bg-[#5c85c8]/90 transition-colors">
                  Edit Payout Details
                </button>
              </div>

              {/* Language */}
              <div>
                <h2 className="font-bold text-gray-900 mb-2">Language</h2>
                <p className="text-gray-500 text-[14px] mb-4">
                  Choose your preferred language
                </p>
                <div className="relative">
                  <select className="w-full border border-gray-200 rounded-sm p-3 outline-none appearance-none bg-white text-gray-700">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                  <ChevronRight className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20 border-t border-gray-200 pt-10">
          <div className="flex justify-start md:justify-center gap-4 md:gap-8 mb-10 overflow-x-auto hide-scrollbar pb-2">
            {tabs.map((tab) => {
              const count =
                tab === "Liked"
                  ? likedItems.length
                  : tab === "Owned"
                    ? ownedItems.length
                    : 0;
              const showCount = ["Made", "Owned", "Selling", "Liked"].includes(
                tab,
              );
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 md:px-8 py-3 font-medium text-[15px] transition-all relative whitespace-nowrap ${activeTab === tab ? "text-gray-900 bg-gray-100 rounded-sm" : "text-gray-500 hover:text-gray-900"}`}
                >
                  {activeTab === tab && (
                    <div className="absolute -top-[42px] left-1/2 -translate-x-1/2 w-12 h-1 bg-gray-900" />
                  )}
                  <span className="relative">
                    {tab}
                    {showCount && (
                      <span className="absolute -top-2 -right-4 bg-gray-200 text-gray-700 text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center font-bold border border-white shadow-sm">
                        {count}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab === "Owned" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {ownedItems.length > 0 ? (
                ownedItems.map((item) => (
                  <div key={item.id} className="relative group">
                    <FeedItem
                      {...item}
                      isLiked={likedIds.includes(item.id)}
                      onLikeToggle={onLikeToggle}
                      onClick={() => onFeedItemClick(item)}
                      isOwned={true}
                      onResellClick={() => onResellClick(item)}
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <p className="font-serif font-bold text-[24px] text-gray-900">
                    You don't own any Kunda Boxes yet.
                  </p>
                </div>
              )}
            </div>
          ) : activeTab === "Liked" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {likedItems.length > 0 ? (
                likedItems.map((item) => (
                  <FeedItem
                    key={item.id}
                    {...item}
                    isLiked={true}
                    onLikeToggle={onLikeToggle}
                    onClick={() => onFeedItemClick(item)}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <p className="font-serif font-bold text-[24px] text-gray-900">
                    You haven't liked any Kunda Boxes yet.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-serif font-bold text-[24px] text-gray-900">
                You haven't published a Kunda Box yet.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

const TransactionHistoryPage = ({
  onBack,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: any) => {
  const [activeTab, setActiveTab] = useState<'Transaction History' | 'Payout History'>('Transaction History');

  const transactions = [
    { id: '1', name: 'magic #3', status: 'Bought', user: 'From seed_user', amount: '$10.00', date: 'Transaction on 3/3/2026' },
    { id: '2', name: 'Spring Bloom #203', status: 'Failed', user: 'From seed_user', amount: '$528.79', date: 'Transaction on 3/3/2026' },
    { id: '3', name: 'Arctic Aurora #1000', status: 'Bought', user: 'From seed_user', amount: '$12.47', date: 'Transaction on 2/2/2026' },
    { id: '4', name: 'Desert Dunes #393', status: 'Bought', user: 'From seed_user', amount: '$54.87', date: 'Transaction on 2/2/2026' },
  ];

  const payouts: any[] = [
    { id: 'PO-1001', date: '3/3/2026', status: 'sent', amount: '$5.00' },
    { id: 'PO-1002', date: '2/28/2026', status: 'received', amount: '$12.50' },
    { id: 'PO-1003', date: '2/15/2026', status: 'sent', amount: '$100.00' },
  ];

  return (
    <div className="min-h-screen bg-[#f9fafb] animate-in fade-in duration-300 flex flex-col">
      <Header
        onHomeClick={onBack}
        onProfileClick={() => {}}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <div className="flex-grow max-w-[1000px] mx-auto w-full px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-[#5c85c8] hover:underline font-sans text-[15px] flex items-center gap-1 mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to user Profile
          </button>
          <h1 className="font-serif font-bold text-[36px] text-gray-900 mb-2">
            Transaction History
          </h1>
          <p className="text-gray-600 font-sans text-[16px]">
            Your recent purchases and sales will appear here.
          </p>
        </div>

        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('Transaction History')}
            className={`pb-4 font-bold text-[16px] transition-colors relative ${activeTab === 'Transaction History' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Transaction History
            {activeTab === 'Transaction History' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('Payout History')}
            className={`pb-4 font-bold text-[16px] transition-colors relative ${activeTab === 'Payout History' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Payout History
            {activeTab === 'Payout History' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
            )}
          </button>
        </div>

        {activeTab === 'Transaction History' ? (
          transactions.length > 0 ? (
            <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Kunda Box</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Status</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">User</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Amount</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Date</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, index) => (
                      <tr key={tx.id} className={index !== transactions.length - 1 ? 'border-b border-gray-50' : ''}>
                        <td className="py-4 px-6">
                          <a href="#" className="text-[#5c85c8] hover:underline font-medium">{tx.name}</a>
                        </td>
                        <td className="py-4 px-6 text-gray-700">{tx.status}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2 text-[#5c85c8]">
                            <User className="w-4 h-4" />
                            <a href="#" className="hover:underline">{tx.user}</a>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-700">{tx.amount}</td>
                        <td className="py-4 px-6 text-gray-600">{tx.date}</td>
                        <td className="py-4 px-6">
                          <a href="#" className="text-[#5c85c8] hover:underline">See Details</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-white shadow-sm rounded-xl border border-gray-100">
              <p className="font-serif font-bold text-[24px] text-gray-900">
                No transactions found
              </p>
              <p className="text-gray-500 mt-2 font-sans">
                You haven't made any transactions yet.
              </p>
            </div>
          )
        ) : (
          payouts.length > 0 ? (
            <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">ID</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Payout Date</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">Status</th>
                      <th className="py-4 px-6 font-bold text-gray-900 text-[15px]">USD sent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payouts.map((tx, index) => (
                      <tr key={tx.id} className={index !== payouts.length - 1 ? 'border-b border-gray-50' : ''}>
                        <td className="py-4 px-6 text-gray-700">{tx.id}</td>
                        <td className="py-4 px-6 text-gray-600">{tx.date}</td>
                        <td className="py-4 px-6 text-gray-700 capitalize">{tx.status}</td>
                        <td className="py-4 px-6 text-gray-700">{tx.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-white shadow-sm rounded-xl border border-gray-100">
              <p className="font-serif font-bold text-[24px] text-gray-900">
                No payouts found
              </p>
              <p className="text-gray-500 mt-2 font-sans">
                You haven't received any payouts yet.
              </p>
            </div>
          )
        )}
      </div>

      <Footer />
    </div>
  );
};

const EmailPreferencesPage = ({
  onBack,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: any) => {
  const [language, setLanguage] = useState("english");
  const [preferences, setPreferences] = useState({
    author_purchased_from_you: true,
    author_purchased_from_reseller: true,
    author_approved_to_sell: true,
    reseller_purchased: true,
    buyer_buy: true,
    buyer_sells_out: true,
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] animate-in fade-in duration-300 flex flex-col">
      <Header
        onHomeClick={onBack}
        onProfileClick={() => {}}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <div className="flex-grow max-w-[800px] mx-auto w-full px-4 md:px-8 py-8 md:py-12">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-[#5c85c8] hover:underline font-sans text-[15px] flex items-center gap-1 mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to user Profile
          </button>
          <h1 className="font-serif font-bold text-[36px] text-gray-900 mb-2">
            Preferences
          </h1>
          <p className="text-gray-600 font-sans text-[16px]">
            Manage your email notifications and language settings.
          </p>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 md:p-10 mb-8">
          <h2 className="font-serif font-bold text-[28px] text-gray-900 mb-8 pb-6 border-b border-gray-100">
            Language
          </h2>
          <div className="max-w-md">
            <h3 className="font-bold text-[18px] text-gray-900 font-sans mb-1">
              Language
            </h3>
            <p className="text-[14px] text-gray-500 mb-4 font-sans">
              Choose your preferred language
            </p>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-300 rounded-md px-4 py-3 pr-10 font-sans text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#5c85c8]/20 focus:border-[#5c85c8] transition-all"
              >
                <option value="english">English</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
              </select>
              <ChevronDown className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 md:p-10">
          <h2 className="font-serif font-bold text-[28px] text-gray-900 mb-8 pb-6 border-b border-gray-100">
            Email Notifications
          </h2>

          <div className="space-y-10">
            {/* Author Emails */}
            <div>
              <h3 className="font-bold text-[18px] text-gray-900 font-sans mb-6">
                Author Emails
              </h3>
              <div className="space-y-5">
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.author_purchased_from_you}
                      onChange={() => handleToggle("author_purchased_from_you")}
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when a Kunda Box you created is purchased from
                    you
                  </span>
                </label>

                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.author_purchased_from_reseller}
                      onChange={() =>
                        handleToggle("author_purchased_from_reseller")
                      }
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when a Kunda Box you created is purchased from
                    a reseller
                  </span>
                </label>

                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.author_approved_to_sell}
                      onChange={() => handleToggle("author_approved_to_sell")}
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when a Kunda Box you created is approved to
                    sell on Kunda Box marketplace
                  </span>
                </label>
              </div>
            </div>

            {/* Reseller Emails */}
            <div>
              <h3 className="font-bold text-[18px] text-gray-900 font-sans mb-6">
                Reseller Emails
              </h3>
              <div className="space-y-5">
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.reseller_purchased}
                      onChange={() => handleToggle("reseller_purchased")}
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when a Kunda Box you're reselling is purchased
                  </span>
                </label>
              </div>
            </div>

            {/* Buyer Emails */}
            <div>
              <h3 className="font-bold text-[18px] text-gray-900 font-sans mb-6">
                Buyer Emails
              </h3>
              <div className="space-y-5">
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.buyer_buy}
                      onChange={() => handleToggle("buyer_buy")}
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when you buy a Kunda Box
                  </span>
                </label>

                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-0.5">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={preferences.buyer_sells_out}
                      onChange={() => handleToggle("buyer_sells_out")}
                    />
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-md bg-white peer-checked:bg-[#5c85c8] peer-checked:border-[#5c85c8] transition-colors group-hover:border-[#5c85c8]/50"></div>
                    <Check
                      className="w-4 h-4 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[16px] select-none group-hover:text-gray-900 transition-colors pt-0.5">
                    Receive email when a Kunda Box you purchased sells out
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
            <button className="bg-primary text-white px-8 py-2.5 rounded-sm font-sans font-medium hover:bg-primary/90 transition-colors shadow-sm active:scale-[0.98]">
              Save Preferences
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
const ResellPage = ({
  item,
  onBack,
  onProfileClick,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
  onSuccess,
}: {
  item: FeedItemProps;
  onBack: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
  onSuccess: () => void;
}) => {
  const transactionId = "699382fc5e4dce1498dfdc05";
  const date = new Date().toString();
  const [salePrice, setSalePrice] = useState<string>("");
  const youReceive = salePrice ? (parseFloat(salePrice) * 0.9).toFixed(2) : "0"; // Assuming 10% fee

  return (
    <div className="min-h-screen bg-[#f9fafb] animate-in fade-in duration-300 flex flex-col">
      <Header
        onHomeClick={onBack}
        onProfileClick={onProfileClick}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <div className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-8 py-8 md:py-12">
        <div className="bg-white border border-gray-200 shadow-sm rounded-sm p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-16">
          {/* Left side: Image */}
          <div className="w-full md:w-[350px] shrink-0">
            <img
              src={item.image}
              alt={item.title}
              className="w-full rounded-md shadow-lg object-cover"
            />
          </div>

          {/* Right side: Details */}
          <div className="flex-grow flex flex-col justify-center">
            <h1 className="font-serif font-bold text-[32px] md:text-[40px] text-gray-900 mb-4 text-center md:text-left">
              Set Kunda Box for Sale
            </h1>

            <div className="mb-8 text-center md:text-left">
              <p className="text-[16px] md:text-[18px] text-gray-600 font-sans leading-relaxed">
                Set the price that you'd like to sell your Kunda Box for. Once
                another user purchases it, you will transfer your Kunda Box
                ownership to them, while you'll get paid as described below.
              </p>
            </div>

            <div className="w-full mt-4 border-t border-gray-200 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Kunda Box name
                </div>
                <div>
                  <a
                    href="#"
                    className="text-[#1a73e8] hover:underline text-[15px] font-sans"
                  >
                    {item.title}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4 bg-[#f1f3f4]">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Kunda Box ID
                </div>
                <div className="text-gray-700 text-[15px] break-all font-sans">
                  {transactionId}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Created by
                </div>
                <div className="text-gray-700 text-[15px] font-sans">
                  {item.creator}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4 bg-[#f1f3f4]">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Purchased on
                </div>
                <div className="text-gray-700 text-[15px] font-sans">
                  {date}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Purchased for
                </div>
                <div className="text-gray-700 text-[15px] font-sans">
                  {item.price}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-6 px-4 border-t border-b border-gray-200 my-4 items-center">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Sell for
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative max-w-[200px] w-full">
                    <input
                      type="number"
                      placeholder="Sale price"
                      value={salePrice}
                      onChange={(e) => setSalePrice(e.target.value)}
                      className="w-full border border-gray-300 rounded-sm px-4 py-2.5 text-[15px] font-sans focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                  <span className="text-gray-700 font-sans text-[15px]">
                    Dollars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  You receive
                </div>
                <div className="text-gray-700 text-[15px] font-sans font-medium">
                  {youReceive} Dollars
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row justify-center md:justify-end gap-4">
              <button
                onClick={onBack}
                className="bg-white border border-gray-300 text-gray-700 px-10 py-3.5 rounded-sm font-sans font-black text-[18px] hover:bg-gray-50 transition-colors shadow-sm active:scale-[0.98]"
              >
                Cancel
              </button>
              <button
                onClick={onSuccess}
                className="bg-[#5c85c8] text-white px-10 py-3.5 rounded-sm font-sans font-black text-[18px] hover:bg-[#5c85c8]/90 transition-colors shadow-sm active:scale-[0.98]"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const TransactionStatusPage = ({
  item,
  onHomeClick,
  onProfileClick,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: {
  item: FeedItemProps;
  onHomeClick: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
}) => {
  const transactionId = "699382fc5e4dce1498dfdc05";
  const date = new Date().toString();

  return (
    <div className="min-h-screen bg-[#f9fafb] animate-in fade-in duration-300 flex flex-col">
      <Header
        onHomeClick={onHomeClick}
        onProfileClick={onProfileClick}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <div className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-8 py-8 md:py-12">
        <div className="bg-white border border-gray-200 shadow-sm rounded-sm p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-16">
          {/* Left side: Image */}
          <div className="w-full md:w-[350px] shrink-0">
            <img
              src={item.image}
              alt={item.title}
              className="w-full rounded-md shadow-lg object-cover"
            />
          </div>

          {/* Right side: Details */}
          <div className="flex-grow flex flex-col justify-center">
            <h1 className="font-serif font-bold text-[32px] md:text-[40px] text-gray-900 mb-6 text-center md:text-left">
              Transaction Status
            </h1>

            <div className="mb-8 text-center md:text-left">
              <p className="text-[18px] md:text-[20px] text-gray-700 mb-2 font-sans">
                Status:{" "}
                <span className="font-bold text-gray-900">Completed</span>
              </p>
              <p className="text-[16px] md:text-[18px] text-gray-600 font-sans">
                Your transaction was confirmed! You can now view this Kunda Box
                and all its content.
              </p>
            </div>

            <div className="w-full mt-4 border-t border-gray-200 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Kunda Box
                </div>
                <div>
                  <a
                    href="#"
                    className="text-[#1a73e8] hover:underline text-[15px] font-sans"
                  >
                    {item.title}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4 bg-[#f1f3f4]">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Kunda Box ID
                </div>
                <div className="text-gray-700 text-[15px] break-all font-sans">
                  {transactionId}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Purchase Cost
                </div>
                <div className="text-gray-700 text-[15px] font-sans">
                  {item.price}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] py-3 px-4 bg-[#f1f3f4]">
                <div className="font-bold text-gray-900 text-[15px] font-sans">
                  Purchased on
                </div>
                <div className="text-gray-700 text-[15px] font-sans">
                  {date}
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-center md:justify-start">
              <button
                onClick={onHomeClick}
                className="bg-primary text-white px-10 py-3.5 rounded-sm font-sans font-bold hover:bg-primary/90 transition-colors shadow-sm active:scale-[0.98]"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const CheckoutPage = ({
  item,
  onBack,
  onProfileClick,
  onLogout,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
  onSuccess,
}: {
  item: FeedItemProps;
  onBack: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
  onSuccess: () => void;
}) => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <Header
        onHomeClick={onBack}
        onProfileClick={onProfileClick}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 pt-10 pb-12 md:pb-16">
        {/* Shield Divider */}
        <div className="relative flex items-center justify-center mb-10">
          <div className="absolute w-full h-px bg-gray-200"></div>
          <div className="relative bg-white px-4">
            <ShieldCheck
              className="w-8 h-8 text-[#5c85c8]"
              fill="#e1e8f4"
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* FOMO Banner */}
        <div className="bg-red-50 border border-red-100 rounded-sm p-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-start sm:items-center gap-3">
            <div className="bg-red-100 p-2 rounded-full shrink-0 mt-0.5 sm:mt-0">
              <Clock className="w-5 h-5 text-red-600 animate-pulse" />
            </div>
            <div>
              <p className="text-red-900 font-bold text-[15px]">
                Sale is locked for {timeString}
              </p>
              <p className="text-red-700 text-[13px] leading-snug mt-0.5">
                Complete your investment before the timer expires to secure this
                price.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-red-100 shadow-sm shrink-0 self-start sm:self-auto">
            <Flame className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-[13px] font-bold text-red-600">
              Only 1 of 5 copies left!
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="font-serif font-bold text-[28px] md:text-[32px] text-gray-900 mb-3 md:mb-4">
            You're investing early.
          </h1>
          <p className="text-gray-600 text-[15px] md:text-[16px] max-w-[800px] mx-auto px-4">
            This Kunda Box has a limited supply of 1 copy left. Once it sells
            out, it can only be bought from you — at whatever price you set.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[4fr_5fr] xl:grid-cols-[4fr_6fr] gap-8 lg:gap-12 items-start">
          {/* Left Column - Card */}
          <div className="border border-gray-100 rounded-sm p-5 sm:p-6 shadow-sm">
            <div className="relative mb-6">
              <img
                src={item.image}
                alt={item.title}
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              <div className="absolute top-0 right-0 bg-[#ff6b6b] text-white text-[11px] font-bold px-3 py-1.5 uppercase tracking-wider rounded-bl-sm">
                Selling Fast
              </div>
            </div>

            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-serif font-bold text-[22px] text-gray-900 mb-2">
                  {item.title}
                </h3>
                <div className="bg-[#5c85c8] text-white text-[10px] px-2 py-0.5 rounded-sm inline-block mb-3">
                  Author
                </div>
                <div className="flex items-center gap-2">
                  <img
                    src={item.creatorAvatar}
                    alt={item.creator}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <a
                    href="#"
                    className="font-sans text-[#5c85c8] text-[15px] underline decoration-[#5c85c8]/40 underline-offset-2"
                  >
                    {item.creator}
                  </a>
                </div>
              </div>
              <div className="flex flex-col items-end gap-4">
                <div className="flex items-center gap-1.5">
                  <Heart
                    className="w-[20px] h-[20px] text-danger"
                    fill="currentColor"
                    stroke="none"
                  />
                  <span className="text-[16px] text-gray-600 font-medium">
                    {item.likes}
                  </span>
                </div>
                <div className="font-serif font-bold text-[28px] text-gray-900">
                  $5.99
                </div>
              </div>
            </div>

            <div className="flex gap-1.5 mb-8">
              {item.tags.map((t) => (
                <a
                  key={t}
                  href="#"
                  className="font-sans text-[#5c85c8] text-[14px] hover:underline"
                >
                  {t}
                </a>
              ))}
            </div>

            <div className="border-t border-gray-100 border-dashed pt-6 flex flex-col gap-4">
              <div className="flex justify-between items-start sm:items-center text-[15px] gap-4">
                <div className="flex items-start sm:items-center gap-2 text-gray-600">
                  <Printer
                    className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0"
                    strokeWidth={1.5}
                  />
                  <span className="leading-tight">Total Number of Images</span>
                </div>
                <span className="font-bold text-gray-900 shrink-0">10</span>
              </div>
              <div className="flex justify-between items-start sm:items-center text-[15px] gap-4">
                <div className="flex items-start sm:items-center gap-2 text-gray-600">
                  <Eye
                    className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0"
                    strokeWidth={1.5}
                  />
                  <span className="leading-tight">
                    Total Number of in the last week
                  </span>
                </div>
                <span className="font-bold text-gray-900 shrink-0">1,000</span>
              </div>
              <div className="flex justify-between items-start sm:items-center text-[15px] gap-4">
                <div className="flex items-start sm:items-center gap-2 text-gray-600">
                  <Copy
                    className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0"
                    strokeWidth={1.5}
                  />
                  <span className="leading-tight">Number of copies left</span>
                </div>
                <span className="font-bold text-danger animate-pulse shrink-0">
                  1 of 5
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 pt-6 border-t border-gray-100 border-dashed">
              <div className="flex justify-between text-[13px] mb-2">
                <span className="font-bold text-gray-900">95% Sold</span>
                <span className="text-danger font-bold animate-pulse">
                  1 copy remaining!
                </span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-danger h-full rounded-full w-[95%] relative">
                  <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment */}
          <div className="border border-gray-100 rounded-sm p-5 sm:p-8 shadow-sm flex flex-col">
            <h2 className="font-serif font-bold text-[24px] text-gray-900 mb-4">
              Secure Your Position
            </h2>

            <div className="mb-6">
              <p className="text-gray-900 font-bold text-[15px] mb-1">
                Secure payment — powered by Link.
              </p>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                You're still in our checkout; Link simply processes the card
                payments securely on our behalf.
              </p>
            </div>

            <div className="bg-[#1a1f24] rounded-md p-4 mb-4 flex flex-col gap-4">
              <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 xl:gap-0">
                <div className="flex gap-2 sm:gap-3 items-center bg-white px-3 py-2 rounded-md shrink-0">
                  {/* Link */}
                  <div className="flex items-center gap-1">
                    <div className="bg-[#00d66f] w-4 h-4 rounded-full flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>
                    <span className="font-bold text-black text-[15px] tracking-tight">
                      link
                    </span>
                  </div>
                  {/* Apple Pay */}
                  <div className="flex items-center gap-0.5">
                    <svg
                      viewBox="0 0 384 512"
                      className="w-3.5 h-3.5 text-black"
                      fill="currentColor"
                    >
                      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                    </svg>
                    <span className="font-bold text-black text-[15px] tracking-tight">
                      Pay
                    </span>
                  </div>
                  {/* Google Pay */}
                  <div className="flex items-center gap-1">
                    <svg viewBox="0 0 48 48" className="w-4 h-4">
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                    <span className="font-medium text-gray-600 text-[15px] tracking-tight">
                      Pay
                    </span>
                  </div>
                  {/* Mastercard */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="flex items-center relative w-7 h-4">
                      <div className="absolute left-0 w-4 h-4 bg-[#eb001b] rounded-full mix-blend-multiply opacity-90"></div>
                      <div className="absolute right-0 w-4 h-4 bg-[#f79e1b] rounded-full mix-blend-multiply opacity-90"></div>
                    </div>
                    <span className="text-[6px] font-bold mt-0.5">
                      mastercard
                    </span>
                  </div>
                  {/* Visa */}
                  <div className="font-bold text-[#1434cb] italic text-[18px] tracking-tighter leading-none">
                    VISA
                  </div>
                </div>
                <div className="flex flex-col items-start xl:items-end justify-center">
                  <div className="flex items-center gap-2 text-white text-[16px] sm:text-[18px] font-medium">
                    Secure payment via Link{" "}
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-[#00d66f]" />
                  </div>
                  <div className="text-white text-[16px] sm:text-[18px] font-medium mt-1">
                    Pay with Card (Link)
                  </div>
                </div>
              </div>
              <div className="bg-[#333b4d] rounded-sm p-3 flex items-center justify-center gap-3 mt-2">
                <div className="bg-[#ffc107] text-black w-6 h-6 rounded-full flex items-center justify-center font-bold text-[14px] shrink-0">
                  !
                </div>
                <span className="text-white text-[13px] sm:text-[15px] font-bold leading-tight text-center">
                  Tip: Check Your Bank App To Ensure International Payments Are
                  Enabled
                </span>
              </div>
            </div>

            <div className="border-t border-gray-100 border-dashed my-8"></div>

            {/* Investor Pitch */}
            <div className="bg-[#f0f4f8] border border-[#e1e8f4] rounded-sm p-5 mb-8 shadow-sm">
              <h3 className="font-serif font-bold text-[18px] text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Why Invest Now?
              </h3>
              <ul className="flex flex-col gap-3.5">
                <li className="flex items-start gap-2.5 text-[14px] text-gray-700">
                  <Zap
                    className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"
                    fill="currentColor"
                    stroke="none"
                  />
                  <span className="leading-snug">
                    <strong className="text-gray-900">Instant Equity:</strong>{" "}
                    Similar assets in this category have seen a{" "}
                    <strong>45% value increase</strong> within 30 days of
                    selling out.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-[14px] text-gray-700">
                  <Zap
                    className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"
                    fill="currentColor"
                    stroke="none"
                  />
                  <span className="leading-snug">
                    <strong className="text-gray-900">Total Control:</strong>{" "}
                    Once these last 5 copies are gone,{" "}
                    <strong>you dictate the resale price</strong> on the
                    secondary market.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-[14px] text-gray-700">
                  <Zap
                    className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"
                    fill="currentColor"
                    stroke="none"
                  />
                  <span className="leading-snug">
                    <strong className="text-gray-900">Exclusive Yield:</strong>{" "}
                    Owners earn continuous royalties from future prints and
                    views.
                  </span>
                </li>
              </ul>
            </div>

            <h3 className="font-bold text-[18px] text-gray-900 mb-6">
              Investment Summary
            </h3>

            <div className="flex justify-between items-center mb-8">
              <span className="text-gray-600 text-[15px]">
                Initial Investment
              </span>
              <span className="font-serif font-bold text-[28px] text-gray-900">
                $5.99
              </span>
            </div>

            <div className="bg-gray-50 text-gray-900 text-[14px] font-medium p-4 rounded-sm mb-6 flex items-center gap-2">
              <span>←</span> You'll be redirected back to Kunda Box once your
              payment is complete.
            </div>

            <div className="flex items-start gap-3 mb-8">
              <CheckCircle2
                className="w-5 h-5 text-[#5c85c8] shrink-0 mt-0.5"
                fill="#e1e8f4"
                strokeWidth={1.5}
              />
              <p className="text-[13px] text-gray-600 leading-relaxed">
                We partner with Link to handle your payment securely. refund
                guaranteed for any issues. Owners can relist sold out copies
                copies at any price they choose.{" "}
                <strong className="text-gray-900">
                  By continuing, you'll unlock instant access to this Kunda Box
                  and become an owner.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 md:p-6 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-3 md:gap-4 justify-end">
          <button
            className="w-full md:w-auto md:min-w-[200px] bg-white border border-[#5c85c8] text-[#5c85c8] font-sans font-medium text-[16px] py-3.5 px-8 rounded-sm hover:bg-gray-50 transition-colors order-2 md:order-1"
            onClick={onBack}
          >
            Cancel
          </button>
          <button
            className="w-full md:w-auto md:min-w-[300px] bg-[#5c85c8] text-white font-sans font-bold text-[16px] py-3.5 px-8 rounded-sm hover:bg-[#5c85c8]/90 transition-all shadow-md hover:shadow-lg active:scale-[0.98] relative overflow-hidden group order-1 md:order-2"
            onClick={onSuccess}
          >
            <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
            <span className="relative z-10">
              Continue to Secure Link Checkout
            </span>
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const DetailsPage = ({
  item,
  onBack,
  onSimilarClick,
  onBuyClick,
  onProfileClick,
  onLogout,
  isLiked,
  onLikeToggle,
  likedIds,
  onHelpClick,
  notifications,
  onNotificationRead,
  onNotificationDelete,
  onMarkAllNotificationsAsRead,
  onFilterToggle,
}: {
  item: FeedItemProps;
  onBack: () => void;
  onSimilarClick: (item: FeedItemProps) => void;
  onBuyClick: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
  isLiked: boolean;
  onLikeToggle: (id: number) => void;
  likedIds: number[];
  onHelpClick?: () => void;
  notifications: Notification[];
  onNotificationRead: (id: string) => void;
  onNotificationDelete: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onFilterToggle: () => void;
}) => {
  const [activeTab, setActiveTab] = useState("Image");
  const [isFollowed, setIsFollowed] = useState(false);
  const tabs = ["Image", "Owner", "Comments", "Details"];

  const toggleFollow = () => {
    setIsFollowed(!isFollowed);
  };

  const handleLikeClick = () => {
    onLikeToggle(item.id);
  };

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <Header
        onHomeClick={onBack}
        onProfileClick={onProfileClick}
        isLoggedIn={true}
        onLogout={onLogout}
        onHelpClick={onHelpClick}
        notifications={notifications}
        onNotificationRead={onNotificationRead}
        onNotificationDelete={onNotificationDelete}
        onMarkAllNotificationsAsRead={onMarkAllNotificationsAsRead}
        onFilterToggle={onFilterToggle}
      />

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start pb-8 md:pb-10 gap-6 md:gap-0">
          <div className="flex gap-4">
            <img
              src={item.creatorAvatar}
              className="w-[60px] h-[60px] md:w-[72px] md:h-[72px] rounded-full object-cover shadow-sm cursor-pointer hover:opacity-90 transition-opacity shrink-0"
            />
            <div className="flex flex-col justify-center gap-1.5">
              <div className="flex items-center gap-4">
                <div
                  className="flex items-center gap-1.5 cursor-pointer group hover:scale-105 transition-transform active:scale-95"
                  onClick={handleLikeClick}
                >
                  <Heart
                    className={`w-[18px] h-[18px] transition-colors ${isLiked ? "text-danger" : "text-gray-300 group-hover:text-danger"}`}
                    fill={isLiked ? "currentColor" : "none"}
                    stroke={isLiked ? "none" : "currentColor"}
                  />
                  <span
                    className={`text-[15px] font-medium transition-colors ${isLiked ? "text-danger" : "text-gray-600 group-hover:text-gray-900"}`}
                  >
                    {isLiked ? item.likes + 1 : item.likes}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 cursor-pointer group">
                  <Eye
                    className="w-[18px] h-[18px] text-gray-500 group-hover:text-gray-900 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="text-[15px] text-gray-600 font-medium group-hover:text-gray-900 transition-colors">
                    100
                  </span>
                </div>
                <div className="flex items-center gap-1.5 cursor-pointer group">
                  <Copy
                    className="w-[18px] h-[18px] text-gray-500 group-hover:text-gray-900 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="text-[15px] text-gray-600 font-medium group-hover:text-gray-900 transition-colors">
                    10 left
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="font-sans text-primary text-[15px] underline decoration-primary/40 underline-offset-2 hover:text-primary/80 leading-tight"
                  >
                    {item.creator}
                  </a>
                  <button
                    onClick={toggleFollow}
                    className={`flex items-center gap-1.5 transition-all duration-300 active:scale-95 ${isFollowed ? "text-[#4caf50]" : "text-[#5c85c8]"}`}
                  >
                    {isFollowed ? (
                      <>
                        <UserCheck className="w-4 h-4" strokeWidth={1.5} />
                        <span className="font-sans text-[14px]">Following</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" strokeWidth={1.5} />
                        <span className="font-sans text-[14px]">Follow</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex gap-1.5">
                  {item.tags.map((t) => (
                    <a
                      key={t}
                      href="#"
                      className="font-sans text-primary text-[14px] hover:underline"
                    >
                      {t}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
            <div className="flex items-center justify-center md:justify-start gap-1.5 text-danger text-[13px] font-bold animate-pulse bg-red-50 px-3 py-1.5 rounded-full border border-red-100 w-full md:w-auto">
              <Flame className="w-4 h-4 shrink-0" fill="currentColor" />
              <span className="leading-tight">
                Selling fast! 12 people have this in their cart.
              </span>
            </div>
            <button
              className="w-full md:w-auto bg-primary text-white px-10 py-3.5 rounded-sm font-sans text-[18px] hover:bg-primary/90 transition-all shadow-md hover:shadow-lg active:scale-[0.98] relative overflow-hidden group mt-2"
              onClick={onBuyClick}
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
              <span className="relative z-10 font-bold">
                Invest Now at {item.price}
              </span>
            </button>
            <div className="text-[12px] text-gray-500 font-medium text-center md:text-right w-full">
              Price expected to rise after sellout
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-200 mb-8 md:mb-10 relative overflow-x-auto hide-scrollbar">
          <div className="flex gap-2 pt-0 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-6 font-sans text-[15px] transition-colors relative ${activeTab === tab ? "text-gray-900 font-medium bg-gray-200/40" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`}
              >
                {activeTab === tab && (
                  <div className="absolute top-[-1px] left-0 w-full h-[3px] bg-gray-900" />
                )}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-20 min-h-[300px]">
          {activeTab === "Image" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <img
                src={item.image}
                className="w-full aspect-[5/4] object-cover rounded-sm shadow-sm cursor-pointer hover:scale-[1.02] transition-transform duration-300"
              />
              <div className="w-full aspect-[5/4] bg-[#222] flex flex-col items-center justify-center relative rounded-sm shadow-sm overflow-hidden cursor-pointer group">
                <span className="text-[240px] font-serif text-[#111] absolute leading-none select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700">
                  K
                </span>
                <div className="z-10 flex flex-col items-center gap-3 group-hover:-translate-y-1 transition-transform duration-300">
                  <Lock className="w-6 h-6 text-white" strokeWidth={2} />
                  <span className="text-white font-sans text-[15px] font-medium tracking-wide">
                    Only for Owners
                  </span>
                </div>
              </div>
              <img
                src={item.image}
                className="w-full aspect-[5/4] object-cover rounded-sm shadow-sm cursor-pointer hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          )}

          {activeTab === "Owner" && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 border-dashed pb-8 gap-4 sm:gap-0 group"
                >
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.creatorAvatar}
                      className="w-12 h-12 rounded-full object-cover shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
                    />
                    <div className="flex flex-col gap-1">
                      <a
                        href="#"
                        className="font-sans font-bold text-[16px] underline decoration-gray-300 underline-offset-2 hover:text-primary transition-colors"
                      >
                        Adwinnie
                      </a>
                      <span className="text-[14px] text-gray-600">
                        Purchased on -{" "}
                        <span className="font-bold text-gray-900">
                          10/6/2023
                        </span>
                      </span>
                      <span className="text-[14px] text-gray-600">
                        Selling for -{" "}
                        <span className="font-bold text-gray-900">$2,000</span>
                      </span>
                    </div>
                  </div>
                  <button
                    className="w-full sm:w-auto bg-primary text-white px-12 py-2.5 rounded-sm font-sans text-[15px] hover:bg-primary/90 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                    onClick={onBuyClick}
                  >
                    Buy Now
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Comments" && (
            <div className="flex flex-col max-w-[800px] animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="font-bold text-[16px] mb-4 text-gray-900">
                11 Comments
              </h3>
              <div className="flex gap-4 items-center mb-10">
                <div className="flex-grow border border-gray-300 rounded-sm px-4 py-3 flex items-center bg-white shadow-sm focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                  <input
                    type="text"
                    placeholder="Share your thoughts"
                    className="w-full outline-none text-[15px] placeholder-gray-400"
                  />
                </div>
                <button className="text-primary hover:text-primary/80 transition-transform hover:scale-110 active:scale-95 p-2 shrink-0">
                  <Send className="w-6 h-6" fill="currentColor" stroke="none" />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex gap-4 border-b border-gray-200 border-dashed pb-8 group"
                  >
                    <img
                      src={item.creatorAvatar}
                      className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
                    />
                    <div className="flex flex-col">
                      <a
                        href="#"
                        className="font-sans font-bold text-[15px] underline decoration-gray-300 underline-offset-2 hover:text-primary transition-colors"
                      >
                        Adwinnie
                      </a>
                      <p className="text-[15px] text-gray-700 mt-1.5 leading-relaxed">
                        This is the cutest Persian Cat ever! I love the red
                        flower and the tongue sticking out. Great photo 👏
                      </p>
                      <span className="text-[13px] text-gray-400 mt-2">
                        {i === 2 ? "about an hour ago" : "9/6/2023"}
                      </span>
                    </div>
                  </div>
                ))}
                <button className="text-primary text-[14px] font-medium self-start hover:underline mt-2 transition-colors">
                  Load More
                </button>
              </div>
            </div>
          )}

          {activeTab === "Details" && (
            <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="font-bold text-[16px] mb-4 text-gray-900">
                Share to
              </h3>
              <div className="flex gap-3 mb-8">
                <button className="w-9 h-9 rounded-full bg-[#e1e8f4] text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95">
                  <Facebook
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    stroke="none"
                  />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#e1e8f4] text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95">
                  <MessageCircle
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    stroke="none"
                  />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#e1e8f4] text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95">
                  <Twitter
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    stroke="none"
                  />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#e1e8f4] text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 active:scale-95">
                  <Share2 className="w-[18px] h-[18px]" strokeWidth={2} />
                </button>
              </div>
              <p className="text-[15px] text-gray-600 leading-relaxed max-w-[600px]">
                This cat name is persian. We just try to make beautiful nuture
                from our roof.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* View Similar Section */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pb-10 border-t border-gray-100 pt-10">
        <SectionHeader title="View Similar Kunda Boxes" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {popularData.slice(0, 3).map((simItem) => (
            <FeedItem
              key={simItem.id}
              {...simItem}
              isLiked={likedIds.includes(simItem.id)}
              onLikeToggle={onLikeToggle}
              onClick={() => onSimilarClick(simItem)}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

const SearchFilters = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  filters: any;
  onFilterChange: (newFilters: any) => void;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative w-full md:w-[450px] h-[85vh] md:h-auto md:max-h-[85vh] bg-white md:rounded-2xl shadow-2xl animate-in slide-in-from-bottom md:slide-in-from-bottom-4 md:zoom-in-95 duration-300 flex flex-col rounded-t-3xl overflow-hidden">
        <div className="p-4 md:p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <h3 className="font-serif font-bold text-[20px] text-gray-900 flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Advanced Filters
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 md:p-6 no-scrollbar">
          <div className="flex flex-col gap-8">
            {/* Category */}
            <div className="flex flex-col gap-3">
              <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Category
              </label>
              <select
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-gray-50 text-[15px] font-medium appearance-none cursor-pointer"
                value={filters.category}
                onChange={(e) =>
                  onFilterChange({ ...filters, category: e.target.value })
                }
              >
                <option value="All">All Categories</option>
                <option value="Trending">Trending</option>
                <option value="Art">Art</option>
                <option value="Nature">Nature</option>
                <option value="NFT">NFT</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="flex flex-col gap-3">
              <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Price Range
              </label>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full border border-gray-200 rounded-lg py-3 pl-7 pr-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-gray-50 text-[15px] font-medium"
                    value={filters.minPrice}
                    onChange={(e) =>
                      onFilterChange({ ...filters, minPrice: e.target.value })
                    }
                  />
                </div>
                <span className="text-gray-400 font-medium">to</span>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full border border-gray-200 rounded-lg py-3 pl-7 pr-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-gray-50 text-[15px] font-medium"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      onFilterChange({ ...filters, maxPrice: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Creation Date */}
            <div className="flex flex-col gap-3">
              <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Creation Date
              </label>
              <select
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-gray-50 text-[15px] font-medium appearance-none cursor-pointer"
                value={filters.date}
                onChange={(e) =>
                  onFilterChange({ ...filters, date: e.target.value })
                }
              >
                <option value="any">Any Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="flex flex-col gap-3">
              <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Sort By
              </label>
              <select
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all bg-gray-50 text-[15px] font-medium appearance-none cursor-pointer"
                value={filters.sortBy}
                onChange={(e) =>
                  onFilterChange({ ...filters, sortBy: e.target.value })
                }
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t border-gray-100 bg-white flex flex-col gap-3 sticky bottom-0 z-10">
          <button
            onClick={onClose}
            className="w-full bg-primary text-white py-3.5 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-all shadow-md active:scale-[0.98]"
          >
            Show Results
          </button>
          <button
            onClick={() =>
              onFilterChange({
                category: "All",
                minPrice: "",
                maxPrice: "",
                date: "any",
                sortBy: "popular",
              })
            }
            className="w-full text-[15px] text-gray-500 hover:text-gray-900 transition-colors font-bold py-2"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

const CustomDropdown = ({
  label,
  description,
  options,
  value,
  onChange,
}: {
  label?: string;
  description?: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (val: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="flex flex-col gap-1.5 w-full" ref={dropdownRef}>
      {label && (
        <label className="font-bold text-[16px] text-gray-900 font-sans">
          {label}
        </label>
      )}
      {description && (
        <p className="text-[14px] text-gray-500 mb-1 font-sans">
          {description}
        </p>
      )}

      <div className="relative w-full">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-4 py-3 bg-white border ${isOpen ? "border-primary ring-1 ring-primary/20" : "border-gray-300"} rounded-md shadow-sm text-left focus:outline-none transition-all`}
        >
          <span
            className={`block truncate font-sans ${selectedOption ? "text-gray-900" : "text-gray-500"}`}
          >
            {selectedOption ? selectedOption.label : "Select an option..."}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full bg-[#4a4a4a] rounded-lg shadow-xl overflow-hidden border border-gray-600 py-1">
            <ul className="max-h-60 text-base overflow-auto focus:outline-none sm:text-sm">
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={option.value}
                    className={`cursor-pointer select-none relative py-2.5 pl-10 pr-4 transition-colors font-sans text-white hover:bg-[#5c85c8] mx-1 rounded-md`}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                  >
                    <span
                      className={`block truncate ${isSelected ? "font-medium" : "font-normal"}`}
                    >
                      {option.label}
                    </span>
                    {isSelected ? (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white">
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

const LoginModal = ({
  isOpen,
  onClose,
  onLogin,
}: {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 md:p-8 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
        <h2 className="font-serif font-bold text-2xl text-gray-900 mb-2">
          Welcome to KundaBox
        </h2>
        <p className="text-gray-500 mb-8">
          Please sign in or create an account to continue.
        </p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => {
              onLogin();
              onClose();
            }}
            className="w-full bg-primary text-white py-3 rounded-sm font-medium hover:bg-primary/90 transition-all shadow-sm active:scale-[0.98]"
          >
            Log In
          </button>
          <button
            onClick={() => {
              onLogin();
              onClose();
            }}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-sm font-medium hover:bg-gray-50 transition-all active:scale-[0.98]"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<
    | "home"
    | "details"
    | "checkout"
    | "profile"
    | "followers"
    | "following"
    | "create"
    | "help"
    | "transaction-status"
    | "resell"
    | "transaction-history"
    | "preferences"
  >("home");
  const [selectedItem, setSelectedItem] = useState<FeedItemProps | null>(null);
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    category: "All",
    minPrice: "",
    maxPrice: "",
    date: "any",
    sortBy: "popular",
    tag: "",
  });
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "New Like!",
      message: 'Someone liked your "Beautiful Building" Kunda Box.',
      time: "2m ago",
      type: "like",
      read: false,
      targetId: 1,
      targetPage: "details",
    },
    {
      id: "2",
      title: "Successful Transaction",
      message: 'Your purchase of "Desert Oasis" was successful.',
      time: "1h ago",
      type: "transaction",
      read: false,
      targetId: 4,
      targetPage: "details",
    },
    {
      id: "3",
      title: "System Update",
      message: "KundaBox v2.5 is now live with new advanced filters!",
      time: "5h ago",
      type: "system",
      read: true,
      targetPage: "home",
    },
  ]);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNotificationRead = (id: string) => {
    const notification = notifications.find((n) => n.id === id);
    if (notification) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );

      // Navigation logic
      if (notification.targetPage) {
        if (notification.targetPage === "details" && notification.targetId) {
          const allData = [...popularData, ...flowersData, ...natureData];
          const item = allData.find((i) => i.id === notification.targetId);
          if (item) {
            handleItemClick(item);
          }
        } else {
          setCurrentPage(notification.targetPage as any);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    }
  };

  const handleNotificationDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addNotification = (
    title: string,
    message: string,
    type: "like" | "transaction" | "system",
    targetId?: number,
    targetPage?: string,
  ) => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      time: "Just now",
      type,
      read: false,
      targetId,
      targetPage,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const handleLikeToggle = (id: number) => {
    setLikedIds((prev) => {
      const isLiked = prev.includes(id);
      if (!isLiked) {
        const item = [...popularData, ...flowersData, ...natureData].find(
          (i) => i.id === id,
        );
        addNotification(
          "New Like!",
          `You liked "${item?.title || "a Kunda Box"}"`,
          "like",
          id,
          "details",
        );
        return [...prev, id];
      }
      return prev.filter((likedId) => likedId !== id);
    });
  };

  const handleItemClick = (item: FeedItemProps) => {
    setSelectedItem(item);
    setCurrentPage("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBuyClick = (item: FeedItemProps) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    setSelectedItem(item);
    setCurrentPage("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreateClick = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    setCurrentPage("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTagClick = (tag: string) => {
    setSearchFilters((prev) => ({ ...prev, tag }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filterData = (data: FeedItemProps[]) => {
    return data.filter((item) => {
      if (searchFilters.tag && !item.tags.includes(searchFilters.tag))
        return false;
      return true;
    });
  };

  const filteredPopular = filterData(popularData);
  const filteredFlowers = filterData(flowersData);
  const filteredNature = filterData(natureData);

  const handleHomeClick = () => {
    setCurrentPage("home");
    setSelectedItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProfileClick = () => {
    setCurrentPage("profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (currentPage === "transaction-history") {
    return (
      <TransactionHistoryPage
        onBack={() => setCurrentPage("profile")}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "preferences") {
    return (
      <EmailPreferencesPage
        onBack={() => setCurrentPage("profile")}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "help") {
    return (
      <div className="min-h-screen bg-white animate-in fade-in duration-300">
        <Header
          onHomeClick={() => setCurrentPage("home")}
          onProfileClick={() => setCurrentPage("profile")}
          onCreateClick={handleCreateClick}
          isLoggedIn={isLoggedIn}
          onLogout={() => {
            setIsLoggedIn(false);
            handleHomeClick();
          }}
          onLoginClick={() => setShowLoginModal(true)}
          onSignUpClick={() => setShowLoginModal(true)}
          onHelpClick={() => setCurrentPage("help")}
          notifications={notifications}
          onNotificationRead={handleNotificationRead}
          onNotificationDelete={handleNotificationDelete}
          onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
          onFilterToggle={() => setIsFilterOpen(true)}
        />
        <HelpPage onBack={() => setCurrentPage("home")} />
        <Footer />
      </div>
    );
  }

  if (currentPage === "create") {
    return (
      <CreatePage
        onBack={handleHomeClick}
        onProfileClick={handleProfileClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "followers") {
    return (
      <UserListPage type="Followers" onBack={() => setCurrentPage("profile")} />
    );
  }

  if (currentPage === "following") {
    return (
      <UserListPage type="Following" onBack={() => setCurrentPage("profile")} />
    );
  }

  if (currentPage === "profile") {
    return (
      <ProfilePage
        onBack={handleHomeClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onNavigateToList={(type) => setCurrentPage(type.toLowerCase() as any)}
        onCreateClick={handleCreateClick}
        likedIds={likedIds}
        onLikeToggle={handleLikeToggle}
        onFeedItemClick={handleItemClick}
        onResellClick={(item) => {
          setSelectedItem(item);
          setCurrentPage("resell");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onTransactionHistoryClick={() => {
          setCurrentPage("transaction-history");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onPreferencesClick={() => {
          setCurrentPage("preferences");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "details" && selectedItem) {
    return (
      <DetailsPage
        item={selectedItem}
        onBack={handleHomeClick}
        onSimilarClick={handleItemClick}
        onBuyClick={() => handleBuyClick(selectedItem)}
        onProfileClick={handleProfileClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        isLiked={likedIds.includes(selectedItem.id)}
        onLikeToggle={handleLikeToggle}
        likedIds={likedIds}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "checkout" && selectedItem) {
    return (
      <CheckoutPage
        item={selectedItem}
        onBack={() => {
          setCurrentPage("details");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onProfileClick={handleProfileClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
        onSuccess={() => {
          setCurrentPage("transaction-status");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  if (currentPage === "transaction-status" && selectedItem) {
    return (
      <TransactionStatusPage
        item={selectedItem}
        onHomeClick={handleHomeClick}
        onProfileClick={handleProfileClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    );
  }

  if (currentPage === "resell" && selectedItem) {
    return (
      <ResellPage
        item={selectedItem}
        onBack={() => setCurrentPage("profile")}
        onProfileClick={handleProfileClick}
        onLogout={() => {
          setIsLoggedIn(false);
          handleHomeClick();
        }}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
        onSuccess={() => {
          setCurrentPage("profile");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-300">
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={() => setIsLoggedIn(true)}
      />
      <Header
        onHomeClick={handleHomeClick}
        onProfileClick={handleProfileClick}
        onCreateClick={handleCreateClick}
        isLoggedIn={isLoggedIn}
        onLogout={() => setIsLoggedIn(false)}
        onLoginClick={() => setShowLoginModal(true)}
        onSignUpClick={() => setShowLoginModal(true)}
        onHelpClick={() => setCurrentPage("help")}
        notifications={notifications}
        onNotificationRead={handleNotificationRead}
        onNotificationDelete={handleNotificationDelete}
        onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
        onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
      />

      <CategoryTabs />

      <main className="max-w-[1400px] mx-auto px-4 md:px-8 pb-10 relative">
        <SearchFilters
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          filters={searchFilters}
          onFilterChange={setSearchFilters}
        />

        {searchFilters.tag && (
          <div className="flex items-center gap-2 mb-6 bg-primary/5 text-primary px-4 py-2 rounded-sm w-fit">
            <span className="font-medium">
              Showing results for tag:{" "}
              <span className="font-bold">{searchFilters.tag}</span>
            </span>
            <button
              onClick={() => setSearchFilters((prev) => ({ ...prev, tag: "" }))}
              className="hover:text-danger ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(filteredPopular.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader title="Most Popular" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              <AnimatePresence mode="popLayout">
                {isLoading
                  ? Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <FeedItemSkeleton key={`skeleton-popular-${i}`} />
                      ))
                  : filteredPopular.slice(0, 3).map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <FeedItem
                          {...item}
                          isLiked={likedIds.includes(item.id)}
                          onLikeToggle={handleLikeToggle}
                          onClick={() => handleItemClick(item)}
                          onTagClick={handleTagClick}
                        />
                      </motion.div>
                    ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {(filteredFlowers.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader title="Flowers" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              <AnimatePresence mode="popLayout">
                {isLoading
                  ? Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <FeedItemSkeleton key={`skeleton-flowers-${i}`} />
                      ))
                  : filteredFlowers.slice(0, 3).map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <FeedItem
                          {...item}
                          isLiked={likedIds.includes(item.id)}
                          onLikeToggle={handleLikeToggle}
                          onClick={() => handleItemClick(item)}
                          onTagClick={handleTagClick}
                        />
                      </motion.div>
                    ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {(filteredNature.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader title="Nature" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              <AnimatePresence mode="popLayout">
                {isLoading
                  ? Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <FeedItemSkeleton key={`skeleton-nature-${i}`} />
                      ))
                  : filteredNature.slice(0, 3).map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <FeedItem
                          {...item}
                          isLiked={likedIds.includes(item.id)}
                          onLikeToggle={handleLikeToggle}
                          onClick={() => handleItemClick(item)}
                          onTagClick={handleTagClick}
                        />
                      </motion.div>
                    ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
