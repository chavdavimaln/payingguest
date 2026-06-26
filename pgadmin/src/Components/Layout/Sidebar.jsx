import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CreditCard, LayoutDashboard, BedDouble, User, X, ChevronDown, ChevronRight } from "lucide-react";
import { adminRoles, getCurrentAdmin, hasPrivilege, isSuperAdmin } from "../../Utils/adminAuth";
import { isPaymentModuleEnabled } from "../../Utils/paymentHelper";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const location = useLocation();
    const currentAdmin = getCurrentAdmin();

    const [roomMenuOpen, setRoomMenuOpen] = useState(
        location.pathname.startsWith("/rooms") ||
        location.pathname.startsWith("/tables") ||
        location.pathname.startsWith("/cupboards")
    );
    const [profileMenuOpen, setProfileMenuOpen] = useState(
        location.pathname.startsWith("/students") ||
        location.pathname.startsWith("/student-allocation") ||
        location.pathname.startsWith("/admin")
    );

    const navLinkClass = (active) =>
        `block rounded-lg px-4 py-2 text-start text-sm font-medium transition ${
            active ? "bg-white/15 text-white" : "text-[var(--pg-sidebar-muted)] hover:bg-white/10 hover:text-white"
        }`;

    const closeMobileSidebar = () => setSidebarOpen(false);
    const hasRoomMenu = hasPrivilege(currentAdmin, "rooms") || hasPrivilege(currentAdmin, "allotments");
    const canManagePaymentModule = isSuperAdmin(currentAdmin) || currentAdmin?.role === adminRoles.SINGLE;
    const showPaymentMenu =
        hasPrivilege(currentAdmin, "payments") && (isPaymentModuleEnabled() || canManagePaymentModule);
    const hasProfileMenu =
        hasPrivilege(currentAdmin, "profiles") ||
        hasPrivilege(currentAdmin, "allocation") ||
        hasPrivilege(currentAdmin, "adminProfile") ||
        isSuperAdmin(currentAdmin);

    return (
        <>
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            <aside
                className={`fixed left-0 top-0 z-50 h-screen w-64 transform text-white shadow-2xl transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
                style={{ background: "linear-gradient(180deg, var(--pg-sidebar), #260334)" }}
            >
                {/* Brand section: replace text here when the PG brand name changes. */}
                <div className="h-16 flex items-center justify-between border-b border-white/10 px-5">
                    <Link to="/" className="flex items-center gap-3" onClick={closeMobileSidebar}>
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-lg font-black" style={{ color: "var(--pg-primary)" }}>
                            PG
                        </span>
                        <span>
                            <span className="block text-lg font-black leading-5">PG Admin</span>
                            <span className="text-xs text-[var(--pg-sidebar-muted)]">Paying Guest Panel</span>
                        </span>
                    </Link>
                    <button className="rounded-lg p-1 hover:bg-white/10 lg:hidden" onClick={() => setSidebarOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                {/* Navigation section: add new module links here and protect them with hasPrivilege. */}
                <nav className="h-[calc(100vh-4rem)] overflow-y-auto p-4">
                    <ul className="space-y-1.5">
                        {hasPrivilege(currentAdmin, "dashboard") && (
                            <li>
                                <Link
                                    to="/"
                                    onClick={closeMobileSidebar}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 font-semibold transition ${
                                        location.pathname === "/" ? "bg-white text-[var(--pg-primary)]" : "text-[var(--pg-sidebar-muted)] hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <LayoutDashboard size={20} />
                                    <span>Dashboard</span>
                                </Link>
                            </li>
                        )}

                        {hasProfileMenu && (
                            <li>
                                <button
                                    type="button"
                                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3 font-semibold transition ${
                                        location.pathname.startsWith("/students") ||
                                        location.pathname.startsWith("/student-allocation") ||
                                        location.pathname.startsWith("/admin")
                                            ? "bg-white text-[var(--pg-primary)]"
                                            : "text-[var(--pg-sidebar-muted)] hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <User size={20} />
                                        <span>Profiles</span>
                                    </div>

                                    {profileMenuOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                                </button>

                                {profileMenuOpen && (
                                    <ul className="mt-2 space-y-1 pl-5">
                                        {hasPrivilege(currentAdmin, "profiles") && (
                                            <li>
                                                <Link
                                                    to="/students"
                                                    onClick={closeMobileSidebar}
                                                    className={navLinkClass(location.pathname === "/students")}
                                                >
                                                    Profile Lists
                                                </Link>
                                            </li>
                                        )}
                                        {hasPrivilege(currentAdmin, "allocation") && (
                                            <li>
                                                <Link
                                                    to="/student-allocation"
                                                    onClick={closeMobileSidebar}
                                                    className={navLinkClass(
                                                        location.pathname === "/student-allocation",
                                                    )}
                                                >
                                                    Student Allocation
                                                </Link>
                                            </li>
                                        )}
                                        {isSuperAdmin(currentAdmin) && (
                                            <li>
                                                <Link
                                                    to="/admin/users"
                                                    onClick={closeMobileSidebar}
                                                    className={navLinkClass(location.pathname === "/admin/users")}
                                                >
                                                    Admin Users
                                                </Link>
                                            </li>
                                        )}
                                        {hasPrivilege(currentAdmin, "adminProfile") && (
                                            <li>
                                                <Link
                                                    to="/admin/profile"
                                                    onClick={closeMobileSidebar}
                                                    className={navLinkClass(location.pathname === "/admin/profile")}
                                                >
                                                    Admin Profile
                                                </Link>
                                            </li>
                                        )}
                                    </ul>
                                )}
                            </li>
                        )}
                        {hasRoomMenu && (
                            <li>
                                <button
                                    type="button"
                                    onClick={() => setRoomMenuOpen(!roomMenuOpen)}
                                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3 font-semibold transition ${
                                        location.pathname.startsWith("/rooms") ||
                                        location.pathname.startsWith("/tables") ||
                                        location.pathname.startsWith("/cupboards")
                                            ? "bg-white text-[var(--pg-primary)]"
                                            : "text-[var(--pg-sidebar-muted)] hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <BedDouble size={20} />
                                        <span>Rooms</span>
                                    </div>

                                    {roomMenuOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                                </button>

                                {roomMenuOpen && (
                                    <ul className="mt-2 space-y-1 pl-5">
                                        {hasPrivilege(currentAdmin, "rooms") && (
                                            <>
                                                <li>
                                                    <Link
                                                        to="/rooms"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(location.pathname === "/rooms")}
                                                    >
                                                        All Rooms
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        to="/rooms/add"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(location.pathname === "/rooms/add")}
                                                    >
                                                        Add Room
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        to="/rooms/occupied"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(
                                                            location.pathname === "/rooms/occupied",
                                                        )}
                                                    >
                                                        Occupied Rooms
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        to="/rooms/vacant"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(location.pathname === "/rooms/vacant")}
                                                    >
                                                        Vacant Rooms
                                                    </Link>
                                                </li>
                                            </>
                                        )}
                                        {hasPrivilege(currentAdmin, "allotments") && (
                                            <>
                                                <li>
                                                    <Link
                                                        to="/tables/allotment"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(
                                                            location.pathname === "/tables/allotment",
                                                        )}
                                                    >
                                                        Table Allotment
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        to="/cupboards/allotment"
                                                        onClick={closeMobileSidebar}
                                                        className={navLinkClass(
                                                            location.pathname === "/cupboards/allotment",
                                                        )}
                                                    >
                                                        Cupboard Allotment
                                                    </Link>
                                                </li>
                                            </>
                                        )}
                                    </ul>
                                )}
                            </li>
                        )}

                        {showPaymentMenu && (
                            <li>
                                <Link
                                    to="/payments"
                                    onClick={closeMobileSidebar}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 font-semibold transition ${
                                        location.pathname === "/payments"
                                            ? "bg-white text-[var(--pg-primary)]"
                                            : "text-[var(--pg-sidebar-muted)] hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <CreditCard size={20} />
                                    <span>Payment Management</span>
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
