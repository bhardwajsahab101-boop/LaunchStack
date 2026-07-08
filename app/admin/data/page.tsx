"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/Footer/footer";
import { 
    Check, 
    X, 
    Send, 
    Search, 
    Mail, 
    Phone, 
    Calendar, 
    Clock, 
    CheckCircle2, 
    XCircle, 
    MessageSquare,
    Users,
    ExternalLink,
    AlertCircle,
    GraduationCap
} from "lucide-react";

type BookingSubmission = {
    id: string;
    name: string;
    email: string;
    mobile: string;
    projectType: string;
    message: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: string;
};

type SchoolTrialSubmission = {
    id: string;
    name: string;
    school: string;
    mobile: string;
    plan: string;
    status: "pending" | "accepted" | "rejected";
    submittedAt: string;
};

export default function AdminDataPage() {
    const [authed, setAuthed] = useState(false);
    const [rows, setRows] = useState<BookingSubmission[]>([]);
    const [trials, setTrials] = useState<SchoolTrialSubmission[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [dashboardTab, setDashboardTab] = useState<"bookings" | "trials">("bookings");
    
    // Modal states for sending message
    const [selectedBooking, setSelectedBooking] = useState<BookingSubmission | null>(null);
    const [selectedTrial, setSelectedTrial] = useState<SchoolTrialSubmission | null>(null);
    const [messageChannel, setMessageChannel] = useState<"whatsapp" | "email">("whatsapp");
    const [messageText, setMessageText] = useState("");

    // Modal state for viewing full brief
    const [viewingBooking, setViewingBooking] = useState<BookingSubmission | null>(null);

    useEffect(() => {
        const ok = sessionStorage.getItem("admin_authed") === "1";
        Promise.resolve().then(() => setAuthed(ok));
    }, []);

    useEffect(() => {
        if (!authed) return;
        (async () => {
            try {
                const resBookings = await fetch("/api/admin/bookings");
                const dataBookings = (await resBookings.json()) as { submissions: BookingSubmission[] };
                setRows(dataBookings.submissions || []);
            } catch (err) {
                console.error("Error fetching bookings:", err);
            }
            try {
                const resTrials = await fetch("/api/admin/school-trials");
                const dataTrials = (await resTrials.json()) as { trials: SchoolTrialSubmission[] };
                setTrials(dataTrials.trials || []);
            } catch (err) {
                console.error("Error fetching school trials:", err);
            } finally {
                setLoading(false);
            }
        })();
    }, [authed]);

    const handleStatusChange = async (booking: BookingSubmission, newStatus: "accepted" | "rejected") => {
        try {
            const res = await fetch("/api/admin/bookings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: booking.id,
                    status: newStatus,
                    name: booking.name,
                    email: booking.email
                })
            });
            if (res.ok) {
                setRows(prev => prev.map(r => r.id === booking.id ? { ...r, status: newStatus } : r));
            } else {
                alert("Failed to update status. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("Error updating status.");
        }
    };

    const handleTrialStatusChange = async (trial: SchoolTrialSubmission, newStatus: "accepted" | "rejected") => {
        try {
            const res = await fetch("/api/admin/school-trials", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: trial.id,
                    status: newStatus,
                    name: trial.name,
                    school: trial.school
                })
            });
            if (res.ok) {
                setTrials(prev => prev.map(t => t.id === trial.id ? { ...t, status: newStatus } : t));
            } else {
                alert("Failed to update status. Please try again.");
            }
        } catch (e) {
            console.error(e);
            alert("Error updating status.");
        }
    };

    const openMessageModal = (booking: BookingSubmission) => {
        setSelectedBooking(booking);
        
        let defaultMsg = "";
        if (booking.status === "accepted") {
            defaultMsg = `Hi ${booking.name}, this is LaunchStack. We are excited to let you know that your booking request for "${booking.projectType}" has been ACCEPTED! 🚀\n\nWe will reach out to you shortly to schedule our consultation. Please let us know if you have any questions!`;
        } else if (booking.status === "rejected") {
            defaultMsg = `Hi ${booking.name}, thank you for your booking request for "${booking.projectType}". Unfortunately, due to our current capacity, we are unable to accept your request at this time. We will keep your details on file and reach out if a spot opens up. Thank you again!`;
        } else {
            defaultMsg = `Hi ${booking.name}, thank you for your booking request for "${booking.projectType}". We have received it and it is currently under review! We will get back to you shortly.`;
        }
        
        setMessageText(defaultMsg);
        setMessageChannel("whatsapp");
    };

    const openTrialMessageModal = (trial: SchoolTrialSubmission) => {
        setSelectedTrial(trial);
        
        let defaultMsg = "";
        if (trial.status === "accepted") {
            defaultMsg = `Hi ${trial.name}, this is LaunchStack. We have approved your free trial request for "School OS" (EduManage) under the ${trial.plan} plan! 🎓 We are setting up your campus portal now and will reach out with credentials shortly.`;
        } else if (trial.status === "rejected") {
            defaultMsg = `Hi ${trial.name}, thank you for your interest in School OS. Unfortunately, we cannot process your trial request at this time. We will notify you if a slot opens up. Thank you!`;
        } else {
            defaultMsg = `Hi ${trial.name}, thank you for your free trial request for "School OS" (EduManage) under the ${trial.plan} plan. We have received it and it is currently under review! We will get back to you shortly.`;
        }
        
        setMessageText(defaultMsg);
        setMessageChannel("whatsapp");
    };

    const handleSendMessage = () => {
        if (selectedTrial) {
            const mobileNum = selectedTrial.mobile || "";
            const cleanMobile = mobileNum.replace(/[^\d+]/g, "");
            const url = `https://wa.me/${cleanMobile}?text=${encodeURIComponent(messageText)}`;
            window.open(url, "_blank");
            setSelectedTrial(null);
            return;
        }

        if (!selectedBooking) return;
        
        if (messageChannel === "whatsapp") {
            // Clean phone number: remove non-digit characters except possibly + at start
            const mobileNum = selectedBooking.mobile || "";
            const cleanMobile = mobileNum.replace(/[^\d+]/g, "");
            const url = `https://wa.me/${cleanMobile}?text=${encodeURIComponent(messageText)}`;
            window.open(url, "_blank");
        } else {
            const url = `mailto:${selectedBooking.email || ""}?subject=${encodeURIComponent("Booking Status - LaunchStack")}&body=${encodeURIComponent(messageText)}`;
            window.open(url, "_blank");
        }
        setSelectedBooking(null);
    };

    if (!authed) {
        return (
            <div className="min-h-screen bg-[#030014] text-white flex flex-col justify-between">
                <Navbar />
                <div className="mx-auto max-w-md w-full px-6 py-20 flex-1 flex flex-col justify-center">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center backdrop-blur-xl shadow-2xl">
                        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                        <h1 className="text-2xl font-bold text-white">Access Denied</h1>
                        <p className="mt-3 text-sm text-slate-400">You must sign in as an administrator to view booking submissions.</p>
                        <a
                            href="/admin"
                            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 py-3 text-sm font-semibold text-white transition-colors"
                        >
                            Go to Login
                        </a>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    // Compute stats
    const stats = dashboardTab === "bookings" ? {
        total: rows.length,
        pending: rows.filter(r => r.status === "pending").length,
        accepted: rows.filter(r => r.status === "accepted").length,
        rejected: rows.filter(r => r.status === "rejected").length,
    } : {
        total: trials.length,
        pending: trials.filter(t => t.status === "pending").length,
        accepted: trials.filter(t => t.status === "accepted").length,
        rejected: trials.filter(t => t.status === "rejected").length,
    };

    // Filter rows
    const filteredRows = rows.filter(r => {
        const matchesStatus = statusFilter === "all" || r.status === statusFilter;
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch = !query || 
            r.name.toLowerCase().includes(query) ||
            r.email.toLowerCase().includes(query) ||
            r.mobile.toLowerCase().includes(query) ||
            r.projectType.toLowerCase().includes(query) ||
            r.message.toLowerCase().includes(query);
        return matchesStatus && matchesSearch;
    });

    const filteredTrials = trials.filter(t => {
        const matchesStatus = statusFilter === "all" || t.status === statusFilter;
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch = !query || 
            t.name.toLowerCase().includes(query) ||
            t.school.toLowerCase().includes(query) ||
            t.mobile.toLowerCase().includes(query) ||
            t.plan.toLowerCase().includes(query);
        return matchesStatus && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#030014] text-white flex flex-col">
            <Navbar />
            
            <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto relative">
                {/* Glow Backgrounds */}
                <div className="glow-orb top-10 left-[10%] w-[350px] h-[350px] bg-indigo-500/5 animate-pulse-slow pointer-events-none" />
                <div className="glow-orb bottom-10 right-[10%] w-[400px] h-[400px] bg-violet-500/5 animate-pulse-slow pointer-events-none" />

                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white">
                            Administration Panel
                        </h1>
                        <p className="mt-2 text-sm text-slate-400">
                            Monitor and manage project proposals and School OS trials.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-mono">Authed Session</span>
                        <button 
                            onClick={() => {
                                sessionStorage.removeItem("admin_authed");
                                window.location.href = "/admin";
                            }}
                            className="text-xs px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-slate-300"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Main Tab Switcher */}
                <div className="flex border-b border-white/10 mb-8 gap-6">
                    <button
                        onClick={() => {
                            setDashboardTab("bookings");
                            setStatusFilter("all");
                        }}
                        className={`pb-4 text-sm font-bold tracking-wide transition-all relative flex items-center gap-2 ${
                            dashboardTab === "bookings" 
                                ? "text-indigo-400 font-extrabold" 
                                : "text-slate-400 hover:text-white"
                        }`}
                    >
                        <Users className="w-4 h-4" />
                        <span>General Bookings</span>
                        {dashboardTab === "bookings" && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
                        )}
                    </button>
                    <button
                        onClick={() => {
                            setDashboardTab("trials");
                            setStatusFilter("all");
                        }}
                        className={`pb-4 text-sm font-bold tracking-wide transition-all relative flex items-center gap-2 ${
                            dashboardTab === "trials" 
                                ? "text-indigo-400 font-extrabold" 
                                : "text-slate-400 hover:text-white"
                        }`}
                    >
                        <GraduationCap className="w-4 h-4" />
                        <span>School OS Trials</span>
                        {dashboardTab === "trials" && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
                        )}
                    </button>
                </div>

                {/* Stat Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: dashboardTab === "bookings" ? "Total Bookings" : "Total Trials", val: stats.total, icon: dashboardTab === "bookings" ? Users : GraduationCap, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
                        { label: "Pending Approval", val: stats.pending, icon: Clock, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
                        { label: "Accepted", val: stats.accepted, icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
                        { label: "Rejected", val: stats.rejected, icon: XCircle, color: "text-rose-400 bg-rose-500/10 border-rose-500/20" }
                    ].map((s, idx) => (
                        <div key={idx} className={`glass rounded-2xl p-4 sm:p-5 border flex items-center justify-between shadow-lg ${s.color.split(" ").slice(2).join(" ")}`}>
                            <div className="text-left">
                                <span className="text-xs text-slate-400 font-medium block">{s.label}</span>
                                <span className="text-2xl font-bold mt-1 block">{loading ? "..." : s.val}</span>
                            </div>
                            <div className={`p-2.5 rounded-xl border border-white/5 ${s.color.split(" ").slice(0,2).join(" ")}`}>
                                <s.icon className="w-5 h-5" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Filters and Controls */}
                <div className="glass rounded-3xl border border-white/[0.06] p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Status Tabs */}
                    <div className="flex bg-white/[0.04] p-1 rounded-xl border border-white/[0.06] self-start md:self-auto overflow-x-auto max-w-full">
                        {[
                            { id: "all", label: dashboardTab === "bookings" ? "All Bookings" : "All Trials" },
                            { id: "pending", label: "Pending" },
                            { id: "accepted", label: "Accepted" },
                            { id: "rejected", label: "Rejected" }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setStatusFilter(tab.id as any)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                                    statusFilter === tab.id 
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15" 
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Search Field */}
                    <div className="relative w-full md:max-w-xs">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={dashboardTab === "bookings" ? "Search proposals..." : "Search trials..."}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                        />
                        {searchQuery && (
                            <button 
                                onClick={() => setSearchQuery("")}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Submissions List */}
                {loading ? (
                    <div className="glass rounded-3xl border border-white/[0.06] p-12 text-center text-slate-400">
                        <Clock className="w-8 h-8 text-indigo-500 animate-spin mx-auto mb-3" />
                        <p className="text-sm">Fetching data...</p>
                    </div>
                ) : (dashboardTab === "bookings" ? filteredRows.length === 0 : filteredTrials.length === 0) ? (
                    <div className="glass rounded-3xl border border-white/[0.06] p-12 text-center text-slate-400">
                        <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                        <p className="text-sm">No items matching criteria found.</p>
                    </div>
                ) : dashboardTab === "bookings" ? (
                    <div className="space-y-4">
                        {filteredRows.map((r) => (
                            <div 
                                key={r.id}
                                className={`glass rounded-3xl border transition-all duration-300 p-5 sm:p-6 text-left relative overflow-hidden group shadow-lg ${
                                    r.status === "accepted" ? "border-emerald-500/20 hover:border-emerald-500/30" : 
                                    r.status === "rejected" ? "border-rose-500/20 hover:border-rose-500/30" :
                                    "border-white/[0.05] hover:border-white/10"
                                }`}
                            >
                                {/* Glowing status bar accent */}
                                <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                                    r.status === "accepted" ? "bg-emerald-500" : 
                                    r.status === "rejected" ? "bg-rose-500" :
                                    "bg-amber-500"
                                }`} />

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pl-2">
                                    {/* Sender Details */}
                                    <div className="lg:col-span-4 space-y-3">
                                        <div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="text-lg font-bold text-white leading-tight">
                                                    {r.name}
                                                </h3>
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                                                    r.status === "accepted" ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : 
                                                    r.status === "rejected" ? "text-rose-400 bg-rose-500/10 border border-rose-500/20" :
                                                    "text-amber-400 bg-amber-500/10 border border-amber-500/20 animate-pulse"
                                                }`}>
                                                    {r.status}
                                                </span>
                                            </div>
                                            <span className="text-[10px] text-slate-500 block font-mono mt-1">
                                                ID: {r.id.substring(0, 8)}...
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs text-slate-400 font-medium">
                                            <div className="flex items-center gap-2 hover:text-white transition-colors">
                                                <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                                <a href={`mailto:${r.email}`}>{r.email}</a>
                                            </div>
                                            <div className="flex items-center gap-2 hover:text-white transition-colors">
                                                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                                <a href={`tel:${r.mobile}`}>{r.mobile}</a>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500">
                                                <Calendar className="w-3.5 h-3.5 shrink-0" />
                                                <span>{new Date(r.submittedAt).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Proposal Content */}
                                    <div className="lg:col-span-5 space-y-2">
                                        <div>
                                            <span className="text-[9px] text-indigo-400 font-semibold uppercase tracking-wider block">PROJECT TYPE</span>
                                            <span className="text-sm font-bold text-slate-200 block mt-0.5">
                                                {r.projectType}
                                            </span>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider block">PROPOSAL BRIEF</span>
                                                <button 
                                                    onClick={() => setViewingBooking(r)}
                                                    className="text-[9px] text-indigo-400 hover:text-indigo-300 font-semibold focus:outline-none hover:underline"
                                                >
                                                    Read Full
                                                </button>
                                            </div>
                                            <p 
                                                onClick={() => setViewingBooking(r)}
                                                className="text-xs text-slate-400 mt-1 leading-relaxed whitespace-pre-wrap bg-white/[0.01] border border-white/[0.04] p-3 rounded-xl max-h-[140px] overflow-y-auto cursor-pointer hover:bg-white/[0.03] transition-colors"
                                            >
                                                {r.message}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions Pane */}
                                    <div className="lg:col-span-3 lg:text-right flex flex-row lg:flex-col items-center lg:items-stretch gap-2.5 justify-end h-full">
                                        {/* Accept/Reject Buttons */}
                                        {r.status === "pending" && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusChange(r, "accepted")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-4 transition-colors shadow-lg shadow-emerald-600/10 gap-1.5"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span>Accept</span>
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(r, "rejected")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold text-xs py-2.5 px-4 transition-colors gap-1.5"
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                    <span>Reject</span>
                                                </button>
                                            </>
                                        )}

                                        {r.status === "accepted" && (
                                            <>
                                                <button
                                                    onClick={() => openMessageModal(r)}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-4 transition-colors shadow-lg shadow-indigo-600/10 gap-1.5"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    <span>Message client</span>
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(r, "rejected")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-slate-400 hover:text-white font-semibold text-xs py-2.5 px-3 transition-colors gap-1"
                                                >
                                                    <span>Reject instead</span>
                                                </button>
                                            </>
                                        )}

                                        {r.status === "rejected" && (
                                            <>
                                                <button
                                                    onClick={() => openMessageModal(r)}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-indigo-400 hover:text-indigo-300 font-semibold text-xs py-2.5 px-4 transition-colors gap-1.5"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    <span>Message client</span>
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(r, "accepted")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-3 transition-colors gap-1.5"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span>Accept instead</span>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredTrials.map((t) => (
                            <div 
                                key={t.id}
                                className={`glass rounded-3xl border transition-all duration-300 p-5 sm:p-6 text-left relative overflow-hidden group shadow-lg ${
                                    t.status === "accepted" ? "border-emerald-500/20 hover:border-emerald-500/30" : 
                                    t.status === "rejected" ? "border-rose-500/20 hover:border-rose-500/30" :
                                    "border-white/[0.05] hover:border-white/10"
                                }`}
                            >
                                {/* Glowing status bar accent */}
                                <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                                    t.status === "accepted" ? "bg-emerald-500" : 
                                    t.status === "rejected" ? "bg-rose-500" :
                                    "bg-amber-500"
                                }`} />

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pl-2">
                                    {/* School & Contact Details */}
                                    <div className="lg:col-span-5 space-y-3">
                                        <div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="text-lg font-bold text-white leading-tight">
                                                    {t.school}
                                                </h3>
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                                                    t.status === "accepted" ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : 
                                                    t.status === "rejected" ? "text-rose-400 bg-rose-500/10 border border-rose-500/20" :
                                                    "text-amber-400 bg-amber-500/10 border border-amber-500/20 animate-pulse"
                                                }`}>
                                                    {t.status}
                                                </span>
                                            </div>
                                            <span className="text-[10px] text-slate-500 block font-mono mt-1">
                                                ID: {t.id.substring(0, 8)}...
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs text-slate-400 font-medium">
                                            <div className="flex items-center gap-2 text-slate-200">
                                                <span className="text-slate-500 font-mono text-[10px] uppercase">CONTACT PERSON</span>
                                                <span className="font-semibold">{t.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2 hover:text-white transition-colors">
                                                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                                <a href={`tel:${t.mobile}`}>{t.mobile}</a>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500">
                                                <Calendar className="w-3.5 h-3.5 shrink-0" />
                                                <span>{new Date(t.submittedAt).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Plan selection */}
                                    <div className="lg:col-span-4 space-y-2">
                                        <div>
                                            <span className="text-[9px] text-indigo-400 font-semibold uppercase tracking-wider block font-mono">SELECTED TRIAL PLAN</span>
                                            <span className="inline-flex mt-1 items-center px-3 py-1 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 capitalize font-mono">
                                                {t.plan} Plan
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions Pane */}
                                    <div className="lg:col-span-3 lg:text-right flex flex-row lg:flex-col items-center lg:items-stretch gap-2.5 justify-end h-full">
                                        {/* Accept/Reject Buttons */}
                                        {t.status === "pending" && (
                                            <>
                                                <button
                                                    onClick={() => handleTrialStatusChange(t, "accepted")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-4 transition-colors shadow-lg shadow-emerald-600/10 gap-1.5"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span>Accept</span>
                                                </button>
                                                <button
                                                    onClick={() => handleTrialStatusChange(t, "rejected")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold text-xs py-2.5 px-4 transition-colors gap-1.5"
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                    <span>Reject</span>
                                                </button>
                                            </>
                                        )}

                                        {t.status === "accepted" && (
                                            <>
                                                <button
                                                    onClick={() => openTrialMessageModal(t)}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-4 transition-colors shadow-lg shadow-indigo-600/10 gap-1.5"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    <span>Message WhatsApp</span>
                                                </button>
                                                <button
                                                    onClick={() => handleTrialStatusChange(t, "rejected")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-slate-400 hover:text-white font-semibold text-xs py-2.5 px-3 transition-colors gap-1"
                                                >
                                                    <span>Reject instead</span>
                                                </button>
                                            </>
                                        )}

                                        {t.status === "rejected" && (
                                            <>
                                                <button
                                                    onClick={() => openTrialMessageModal(t)}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-indigo-400 hover:text-indigo-300 font-semibold text-xs py-2.5 px-4 transition-colors gap-1.5"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    <span>Message WhatsApp</span>
                                                </button>
                                                <button
                                                    onClick={() => handleTrialStatusChange(t, "accepted")}
                                                    className="flex-1 lg:flex-none inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 px-3 transition-colors gap-1.5"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span>Accept instead</span>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />

            {/* Messaging Floating Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
                    <div className="glass w-full max-w-lg rounded-3xl border border-white/10 bg-[#0c0926] p-6 sm:p-8 shadow-2xl text-left transform scale-100 transition-transform">
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                            <div>
                                <h3 className="text-lg font-bold text-white">Send Update Message</h3>
                                <p className="text-xs text-slate-400 mt-1">Notify {selectedBooking.name} regarding booking request.</p>
                            </div>
                            <button 
                                onClick={() => setSelectedBooking(null)}
                                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Booking Context */}
                        <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4 mb-5 space-y-1.5 text-xs text-slate-300">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Project Type:</span>
                                <span className="font-bold text-white">{selectedBooking.projectType}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Status:</span>
                                <span className={`font-bold capitalize ${
                                    selectedBooking.status === "accepted" ? "text-emerald-400" : "text-rose-400"
                                }`}>{selectedBooking.status}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Mobile:</span>
                                <span className="font-mono">{selectedBooking.mobile}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Email:</span>
                                <span className="font-mono">{selectedBooking.email}</span>
                            </div>
                        </div>

                        {/* Channel Selection tabs */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-slate-400 mb-2 font-mono">SELECT CHANNEL</label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setMessageChannel("whatsapp")}
                                    className={`py-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                                        messageChannel === "whatsapp" 
                                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                            : "border-white/10 bg-white/[0.01] text-slate-400 hover:text-white"
                                    }`}
                                >
                                    <Phone className="w-3.5 h-3.5" />
                                    <span>WhatsApp</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMessageChannel("email")}
                                    className={`py-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                                        messageChannel === "email" 
                                            ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                                            : "border-white/10 bg-white/[0.01] text-slate-400 hover:text-white"
                                    }`}
                                >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>Email</span>
                                </button>
                            </div>
                        </div>

                        {/* Message Editor */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-xs font-semibold text-slate-400 font-mono">MESSAGE BODY</label>
                                <button 
                                    onClick={() => {
                                        const statusVal = selectedBooking.status;
                                        if (statusVal === "accepted") {
                                            setMessageText(`Hi ${selectedBooking.name}, this is LaunchStack. We are excited to let you know that your booking request for "${selectedBooking.projectType}" has been ACCEPTED! 🚀\n\nWe will reach out to you shortly to schedule our consultation. Please let us know if you have any questions!`);
                                        } else {
                                            setMessageText(`Hi ${selectedBooking.name}, thank you for your booking request for "${selectedBooking.projectType}". Unfortunately, due to our current capacity, we are unable to accept your request at this time. We will keep your details on file and reach out if a spot opens up. Thank you again!`);
                                        }
                                    }}
                                    className="text-[10px] text-indigo-400 hover:underline"
                                >
                                    Reset Template
                                </button>
                            </div>
                            <textarea
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                rows={6}
                                className="w-full bg-white/[0.01] border border-white/10 rounded-2xl p-4 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                            />
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="flex-1 py-3 border border-white/10 bg-white/[0.01] text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendMessage}
                                className={`flex-1 py-3 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-lg ${
                                    messageChannel === "whatsapp" 
                                        ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/10" 
                                        : "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/10"
                                }`}
                            >
                                <span>Open Client</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* School Trial Messaging Floating Modal */}
            {selectedTrial && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
                    <div className="glass w-full max-w-lg rounded-3xl border border-white/10 bg-[#0c0926] p-6 sm:p-8 shadow-2xl text-left transform scale-100 transition-transform">
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                            <div>
                                <h3 className="text-lg font-bold text-white">Send Update Message</h3>
                                <p className="text-xs text-slate-400 mt-1">Notify {selectedTrial.name} regarding School OS Trial.</p>
                            </div>
                            <button 
                                onClick={() => setSelectedTrial(null)}
                                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Trial Context */}
                        <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4 mb-5 space-y-1.5 text-xs text-slate-300">
                            <div className="flex justify-between">
                                <span className="text-slate-500">School/Institute:</span>
                                <span className="font-bold text-white">{selectedTrial.school}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Trial Plan:</span>
                                <span className="font-bold text-white capitalize">{selectedTrial.plan}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Status:</span>
                                <span className={`font-bold capitalize ${
                                    selectedTrial.status === "accepted" ? "text-emerald-400" : "text-rose-400"
                                }`}>{selectedTrial.status}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Mobile:</span>
                                <span className="font-mono">{selectedTrial.mobile}</span>
                            </div>
                        </div>

                        {/* Channel (Only WhatsApp for School OS trials) */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-slate-400 mb-2 font-mono">COMMUNICATION CHANNEL</label>
                            <div className="py-3 px-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5" />
                                <span>WhatsApp (No email collected for trials)</span>
                            </div>
                        </div>

                        {/* Message Editor */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-xs font-semibold text-slate-400 font-mono">MESSAGE BODY</label>
                                <button 
                                    onClick={() => {
                                        const statusVal = selectedTrial.status;
                                        if (statusVal === "accepted") {
                                            setMessageText(`Hi ${selectedTrial.name}, this is LaunchStack. We have approved your free trial request for "School OS" (EduManage) under the ${selectedTrial.plan} plan! 🎓 We are setting up your campus portal now and will reach out with credentials shortly.`);
                                        } else {
                                            setMessageText(`Hi ${selectedTrial.name}, thank you for your interest in School OS. Unfortunately, we cannot process your trial request at this time. We will notify you if a slot opens up. Thank you!`);
                                        }
                                    }}
                                    className="text-[10px] text-indigo-400 hover:underline"
                                >
                                    Reset Template
                                </button>
                            </div>
                            <textarea
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                rows={6}
                                className="w-full bg-white/[0.01] border border-white/10 rounded-2xl p-4 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                            />
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => setSelectedTrial(null)}
                                className="flex-1 py-3 border border-white/10 bg-white/[0.01] text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendMessage}
                                className="flex-1 py-3 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-lg bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/10"
                            >
                                <span>Open Client</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Full Proposal Modal */}
            {viewingBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
                    <div className="glass w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0c0926] p-6 sm:p-8 shadow-2xl text-left transform scale-100 transition-transform flex flex-col max-h-[90vh]">
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                            <div>
                                <h3 className="text-xl font-bold text-white">Proposal Details</h3>
                                <p className="text-xs text-slate-400 mt-1">Submitted on {new Date(viewingBooking.submittedAt).toLocaleString()}</p>
                            </div>
                            <button 
                                onClick={() => setViewingBooking(null)}
                                className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Client Details Grid */}
                        <div className="grid grid-cols-2 gap-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4 mb-5 text-xs text-slate-300">
                            <div>
                                <span className="text-slate-500 block font-mono">CLIENT NAME</span>
                                <span className="text-sm font-bold text-white mt-1 block">{viewingBooking.name}</span>
                            </div>
                            <div>
                                <span className="text-slate-500 block font-mono">PROJECT TYPE</span>
                                <span className="text-sm font-bold text-indigo-300 mt-1 block">{viewingBooking.projectType}</span>
                            </div>
                            <div>
                                <span className="text-slate-500 block font-mono">EMAIL ADDRESS</span>
                                <a href={`mailto:${viewingBooking.email}`} className="text-sm font-bold text-white hover:text-indigo-400 transition-colors mt-1 block break-all">
                                    {viewingBooking.email}
                                </a>
                            </div>
                            <div>
                                <span className="text-slate-500 block font-mono">MOBILE NUMBER</span>
                                <a href={`tel:${viewingBooking.mobile}`} className="text-sm font-bold text-white hover:text-indigo-400 transition-colors mt-1 block font-mono">
                                    {viewingBooking.mobile}
                                </a>
                            </div>
                            <div className="col-span-2 border-t border-white/5 pt-3 flex justify-between items-center">
                                <span className="text-slate-500 font-mono">CURRENT STATUS</span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                    viewingBooking.status === "accepted" ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : 
                                    viewingBooking.status === "rejected" ? "text-rose-400 bg-rose-500/10 border border-rose-500/20" :
                                    "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                                }`}>
                                    {viewingBooking.status}
                                </span>
                            </div>
                        </div>

                        {/* Description Section */}
                        <div className="flex-1 overflow-y-auto min-h-[150px] mb-6">
                            <span className="text-xs font-semibold text-slate-400 font-mono block mb-2">STARTUP DESCRIPTION / CLIENT BRIEF</span>
                            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans selection:bg-indigo-500 selection:text-white">
                                {viewingBooking.message}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3 border-t border-white/5 pt-4">
                            <button
                                onClick={() => setViewingBooking(null)}
                                className="px-5 py-3 border border-white/10 bg-white/[0.01] text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors"
                            >
                                Close
                            </button>
                            
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(viewingBooking.message);
                                    alert("Brief copied to clipboard!");
                                }}
                                className="px-5 py-3 border border-white/10 bg-white/5 text-indigo-400 hover:text-indigo-300 rounded-xl text-xs font-semibold transition-colors"
                            >
                                Copy Description
                            </button>

                            <div className="flex-1" />

                            <button
                                onClick={() => {
                                    const target = viewingBooking;
                                    setViewingBooking(null);
                                    setTimeout(() => {
                                        openMessageModal(target);
                                    }, 100);
                                }}
                                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                            >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Message Client</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
