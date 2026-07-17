import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  User,
  Settings,
  ShieldCheck,
  History,
  LayoutDashboard,
  LogOut,
  FileDown,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Clock,
  Truck,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/account")({
  component: AccountDashboard,
});

const userShippingHistory = [
  {
    trackingNumber: "TRK123456789",
    date: "2025-12-18",
    sender: "ABC Electronics Store, Karachi",
    receiver: "Ahmed Khan, Lahore",
    status: "In Transit",
    statusClass: "status-transit",
    estimatedDelivery: "2025-12-20"
  },
  {
    trackingNumber: "TRK987654321",
    date: "2025-12-19",
    sender: "Fashion Hub, Islamabad",
    receiver: "Fatima Ahmed, Rawalpindi",
    status: "Dispatched",
    statusClass: "status-transit",
    estimatedDelivery: "2025-12-21"
  },
  {
    trackingNumber: "TRK111222333",
    date: "2025-12-15",
    sender: "Book Store, Lahore",
    receiver: "Ali Raza, Karachi",
    status: "Delivered",
    statusClass: "status-delivered",
    estimatedDelivery: "2025-12-17"
  },
  {
    trackingNumber: "TRK444555666",
    date: "2025-12-10",
    sender: "Tech World, Faisalabad",
    receiver: "Sara Khan, Multan",
    status: "Delivered",
    statusClass: "status-delivered",
    estimatedDelivery: "2025-12-12"
  },
  {
    trackingNumber: "TRK777888999",
    date: "2025-12-20",
    sender: "Sports Store, Peshawar",
    receiver: "Usman Ali, Quetta",
    status: "Processing",
    statusClass: "status-pending",
    estimatedDelivery: "2025-12-23"
  }
];

function AccountDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState<any>(null);
  
  // Profile edit states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Change password states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Notifications states
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("userLoggedIn");
    if (!loggedIn) {
      toast.error("Please login to access your account");
      navigate({ to: "/login" });
      return;
    }

    const userObj = JSON.parse(loggedIn);
    setUser(userObj);

    // Load full details
    const storedDetails = localStorage.getItem("userData");
    const details = storedDetails ? JSON.parse(storedDetails) : userObj;
    
    const parts = (details.firstName || details.email.split("@")[0]).split(" ");
    setFirstName(details.firstName || parts[0] || "");
    setLastName(details.lastName || parts[1] || "");
    setPhone(details.phone || "");
    setAddress(details.address || "");

    // Load notification preferences
    const savedSettings = localStorage.getItem("notificationSettings");
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setEmailNotif(!!parsed.emailNotifications);
      setSmsNotif(!!parsed.smsNotifications);
      setPushNotif(!!parsed.pushNotifications);
    }
  }, [navigate]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-bone">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-lime border-t-transparent" />
      </div>
    );
  }

  const handleTrackAgain = (trackingNumber: string) => {
    localStorage.setItem("pendingTrackingNumber", trackingNumber);
    navigate({ to: "/" });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedUser = {
      ...user,
      firstName,
      lastName,
      phone,
      address,
    };

    localStorage.setItem("userData", JSON.stringify(updatedUser));
    
    // Update loggedIn email representation
    const userLoggedIn = JSON.parse(localStorage.getItem("userLoggedIn") || "{}");
    localStorage.setItem("userLoggedIn", JSON.stringify({
      ...userLoggedIn,
      firstName,
      lastName
    }));

    setUser(updatedUser);
    toast.success("✓ Profile updated successfully!");
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords do not match!");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      toast.error("Password must be at least 8 characters with uppercase, lowercase, and numbers");
      return;
    }

    toast.success("✓ Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    const settings = {
      emailNotifications: emailNotif,
      smsNotifications: smsNotif,
      pushNotifications: pushNotif
    };
    localStorage.setItem("notificationSettings", JSON.stringify(settings));
    toast.success("✓ Notification preferences saved!");
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("userLoggedIn");
      localStorage.removeItem("rememberMe");
      toast.success("Logged out successfully");
      navigate({ to: "/login" });
    }
  };

  const downloadStatement = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      
      const storedUserData = localStorage.getItem("userData");
      const currentUser = storedUserData ? JSON.parse(storedUserData) : {};
      
      const fullProfileName = `${firstName} ${lastName}`.trim() || currentUser.firstName || user.email.split("@")[0];
      const details = {
        name: fullProfileName,
        email: currentUser.email || user.email,
        phone: phone || currentUser.phone || "N/A",
        address: address || currentUser.address || "N/A",
        signupDate: currentUser.signupDate || user.loginTime || "N/A"
      };

      // Header Fill
      doc.setFillColor(10, 10, 24); // #0A0A18 ink color
      doc.rect(0, 0, 210, 42, "F");
      
      // Brand Title
      doc.setTextColor(201, 255, 61); // #C9FF3D lime
      doc.setFontSize(26);
      doc.setFont(undefined, "bold");
      doc.text("TrackPro Dashboard", 20, 25);
      
      doc.setFontSize(10);
      doc.setFont(undefined, "normal");
      doc.text("Official Account & Shipment Statement", 20, 34);
      
      // Date generated
      const today = new Date().toLocaleDateString("en-US", { 
        year: "numeric", 
        month: "long", 
        day: "numeric" 
      });
      doc.setTextColor(255, 255, 255);
      doc.text(`Generated: ${today}`, 155, 25);

      // Section: Profile
      doc.setTextColor(10, 10, 24);
      doc.setFontSize(16);
      doc.setFont(undefined, "bold");
      doc.text("Account Profile Details", 20, 56);
      
      doc.setDrawColor(201, 255, 61); // lime line
      doc.setLineWidth(0.7);
      doc.line(20, 60, 190, 60);

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      let y = 70;

      const drawRow = (label: string, val: string) => {
        doc.setFont(undefined, "bold");
        doc.text(label, 20, y);
        doc.setFont(undefined, "normal");
        doc.text(val, 60, y);
        y += 8;
      };

      drawRow("Customer Name:", details.name);
      drawRow("Registered Email:", details.email);
      drawRow("Phone Contact:", details.phone);
      drawRow("Shipping Address:", details.address);
      drawRow("Member Since:", details.signupDate);

      // Section: Stats
      y += 10;
      doc.setFontSize(16);
      doc.setFont(undefined, "bold");
      doc.text("Shipment Statistics Summary", 20, y);
      doc.line(20, y + 4, 190, y + 4);
      y += 14;

      const total = userShippingHistory.length;
      const active = userShippingHistory.filter(t => t.status !== "Delivered").length;
      const delivered = userShippingHistory.filter(t => t.status === "Delivered").length;

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      doc.text(`Total Managed Shipments: ${total}`, 20, y);
      y += 8;
      doc.text(`Active Deliveries: ${active}`, 20, y);
      y += 8;
      doc.text(`Completed Deliveries: ${delivered}`, 20, y);
      y += 16;

      // Section: Shipments Table
      doc.setFontSize(16);
      doc.setFont(undefined, "bold");
      doc.text("Managed Shipments Registry", 20, y);
      doc.line(20, y + 4, 190, y + 4);
      y += 12;

      doc.setFontSize(10);
      userShippingHistory.forEach((item, index) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }

        doc.setFont(undefined, "bold");
        doc.text(`${index + 1}. Tracking Reference: ${item.trackingNumber}`, 20, y);
        y += 6;
        
        doc.setFont(undefined, "normal");
        doc.text(`Origin: ${item.sender}`, 25, y);
        y += 5;
        doc.text(`Destination: ${item.receiver}`, 25, y);
        y += 5;
        doc.text(`Current Status: ${item.status} | Est Delivery: ${item.estimatedDelivery}`, 25, y);
        y += 9;
      });

      // Footer across all pages
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFillColor(10, 10, 24);
        doc.rect(0, 282, 210, 15, "F");
        doc.setTextColor(201, 255, 61);
        doc.setFontSize(8.5);
        doc.text("© 2026 TrackPro Inc. | Live Parcel Intelligence", 105, 291, { align: "center" });
        doc.text(`Page ${i} of ${pageCount}`, 190, 291, { align: "right" });
      }

      doc.save(`TrackPro_Account_Statement_${firstName || "Report"}_${Date.now()}.pdf`);
      toast.success("✓ Statement PDF downloaded successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate PDF. Make sure package is installed.");
    }
  };

  const displayName = `${firstName} ${lastName}`.trim() || user.email.split("@")[0];
  const userInitials = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase() || "👤";

  // Dashboard Stats Calculations
  const totalShipmentsCount = userShippingHistory.length;
  const activeShipmentsCount = userShippingHistory.filter(s => s.status !== "Delivered").length;
  const deliveredShipmentsCount = userShippingHistory.filter(s => s.status === "Delivered").length;

  return (
    <main className="min-h-screen bg-ink text-bone pt-28 pb-16 px-4 md:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-lime/5 to-transparent blur-3xl" />
      
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Banner Card */}
        <div className="mb-8 rounded-2xl border-2 border-lime/30 bg-gradient-to-r from-ink-soft to-ink/40 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="mono-tag text-lime font-mono">§ Dashboard Console</span>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight">
              Hello, <span className="text-lime">{displayName}</span>
            </h1>
            <p className="mt-1 text-sm text-bone/60">
              Manage your address, notification alerts, and download official shipment history reports.
            </p>
          </div>
          <Link to="/" className="shrink-0 rounded-full border border-lime text-lime hover:bg-lime hover:text-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200">
            ← Back to Home
          </Link>
        </div>

        {/* Outer Grid */}
        <div className="grid gap-8 md:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-bone/10 bg-ink-soft/40 p-6 text-center backdrop-blur-sm">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-lime bg-lime/10 font-display text-2xl font-bold text-lime shadow-[0_0_20px_rgba(201,255,61,0.15)]">
                {userInitials}
              </div>
              <h2 className="font-display text-lg font-bold text-bone truncate">{displayName}</h2>
              <p className="text-xs text-bone/50 mt-1 truncate">{user.email}</p>
            </div>

            {/* Menu Links */}
            <nav className="rounded-2xl border border-bone/10 bg-ink-soft/30 p-2 flex flex-col gap-1.5">
              {[
                { id: "dashboard", label: "Dashboard Overview", icon: LayoutDashboard },
                { id: "history", label: "Shipments History", icon: History },
                { id: "profile", label: "Edit Profile Info", icon: User },
                { id: "security", label: "Account Security", icon: ShieldCheck },
                { id: "settings", label: "Notifications", icon: Settings },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveTab(m.id)}
                    className={`flex items-center gap-3 px-4 py-3 text-sm rounded-xl font-medium transition-all cursor-pointer ${
                      activeTab === m.id
                        ? "bg-lime text-ink font-semibold"
                        : "text-bone/70 hover:bg-bone/5 hover:text-bone"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    {m.label}
                  </button>
                );
              })}
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 text-sm rounded-xl font-medium text-coral hover:bg-coral/10 hover:text-coral transition-colors cursor-pointer mt-2 border-t border-bone/5 pt-3.5"
              >
                <LogOut className="h-4.5 w-4.5" />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* Main Panel Content */}
          <section className="rounded-2xl border border-bone/10 bg-ink-soft/40 p-6 md:p-8 backdrop-blur-md min-h-[500px]">
            {/* 1. Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="font-display text-2xl font-bold">Account Dashboard</h3>
                  <p className="text-sm text-bone/60 mt-1">Status details of your recently active orders.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="rounded-xl border border-bone/5 bg-ink/40 p-5">
                    <span className="mono-tag text-bone/45 text-[0.65rem]">Total Tracked</span>
                    <p className="mt-2 font-display text-4xl font-bold">{totalShipmentsCount}</p>
                    <span className="mt-1.5 block text-xs text-lime">Shipment registry items</span>
                  </div>
                  <div className="rounded-xl border border-bone/5 bg-ink/40 p-5">
                    <span className="mono-tag text-bone/45 text-[0.65rem]">In Transit / Dispatched</span>
                    <p className="mt-2 font-display text-4xl font-bold text-lime">{activeShipmentsCount}</p>
                    <span className="mt-1.5 block text-xs text-lime/70">Moving packages</span>
                  </div>
                  <div className="rounded-xl border border-bone/5 bg-ink/40 p-5">
                    <span className="mono-tag text-bone/45 text-[0.65rem]">Delivered</span>
                    <p className="mt-2 font-display text-4xl font-bold text-sky-400">{deliveredShipmentsCount}</p>
                    <span className="mt-1.5 block text-xs text-sky-400/70">Completed shipments</span>
                  </div>
                </div>

                {/* Recent Activity Table */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-lg font-bold">Recent Shipping Activity</h4>
                    <button
                      onClick={downloadStatement}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-lime uppercase hover:underline"
                    >
                      <FileDown className="h-4 w-4" /> Download Statement PDF
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-bone/10 bg-ink/30">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-bone/10 bg-ink-soft/40">
                          <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Tracking No</th>
                          <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Status</th>
                          <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Date</th>
                          <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bone/5 text-sm">
                        {userShippingHistory.slice(0, 3).map((item) => (
                          <tr key={item.trackingNumber} className="hover:bg-bone/[0.02] transition-colors">
                            <td className="p-4 font-mono font-bold text-bone">{item.trackingNumber}</td>
                            <td className="p-4">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                  item.status === "Delivered"
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : item.status === "Processing"
                                    ? "bg-amber-500/10 text-amber-400"
                                    : "bg-lime/10 text-lime"
                                }`}
                              >
                                {item.status === "Delivered" && <CheckCircle className="h-3 w-3" />}
                                {item.status === "Processing" && <Clock className="h-3 w-3" />}
                                {item.status !== "Delivered" && item.status !== "Processing" && <Truck className="h-3 w-3" />}
                                {item.status}
                              </span>
                            </td>
                            <td className="p-4 text-bone/60">{item.date}</td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => handleTrackAgain(item.trackingNumber)}
                                className="text-xs font-bold text-lime hover:underline cursor-pointer"
                              >
                                Track Now
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* 2. History Tab */}
            {activeTab === "history" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold">Shipping History Registry</h3>
                    <p className="text-sm text-bone/60 mt-1">Full archive of all tracked items and statuses.</p>
                  </div>
                  <Button
                    onClick={downloadStatement}
                    variant="outline"
                    className="inline-flex items-center gap-2 border-lime/30 text-lime bg-lime/5 hover:bg-lime hover:text-ink transition-all self-start"
                  >
                    <FileText className="h-4 w-4" /> Export Report (PDF)
                  </Button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-bone/10 bg-ink/30">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-bone/10 bg-ink-soft/40">
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Tracking Number</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Date</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Sender</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Receiver</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Status</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50">Est. Delivery</th>
                        <th className="p-4 text-xs font-semibold uppercase tracking-wider text-bone/50 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-bone/5 text-sm">
                      {userShippingHistory.map((item) => (
                        <tr key={item.trackingNumber} className="hover:bg-bone/[0.02] transition-colors">
                          <td className="p-4 font-mono font-bold text-bone">{item.trackingNumber}</td>
                          <td className="p-4 text-bone/60 whitespace-nowrap">{item.date}</td>
                          <td className="p-4 text-bone/85 max-w-[150px] truncate">{item.sender.split(",")[0]}</td>
                          <td className="p-4 text-bone/85 max-w-[150px] truncate">{item.receiver.split(",")[0]}</td>
                          <td className="p-4">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                                item.status === "Delivered"
                                  ? "bg-emerald-500/10 text-emerald-400"
                                  : item.status === "Processing"
                                  ? "bg-amber-500/10 text-amber-400"
                                  : "bg-lime/10 text-lime"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="p-4 text-bone/60 whitespace-nowrap">{item.estimatedDelivery}</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleTrackAgain(item.trackingNumber)}
                              className="text-xs font-bold text-lime hover:underline cursor-pointer"
                            >
                              Track Again
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. Edit Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-display text-2xl font-bold">Edit Profile Details</h3>
                  <p className="text-sm text-bone/60 mt-1">Configure your default contact information.</p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-5 max-w-xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="editFirstName" className="mono-tag text-[0.65rem] block text-bone/50">
                        First Name
                      </label>
                      <input
                        id="editFirstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 px-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="editLastName" className="mono-tag text-[0.65rem] block text-bone/50">
                        Last Name
                      </label>
                      <input
                        id="editLastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 px-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="editEmail" className="mono-tag text-[0.65rem] block text-bone/50">
                      Email Address (Permanent)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/35" />
                      <input
                        id="editEmail"
                        type="email"
                        value={user.email}
                        disabled
                        className="w-full rounded-xl border border-bone/10 bg-ink/20 py-3 pl-11 pr-4 font-sans text-sm text-bone/45 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="editPhone" className="mono-tag text-[0.65rem] block text-bone/50">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/35" />
                      <input
                        id="editPhone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03001234567"
                        className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-11 pr-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="editAddress" className="mono-tag text-[0.65rem] block text-bone/50">
                      Default Delivery Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 h-4 w-4 text-bone/35" />
                      <textarea
                        id="editAddress"
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter full billing/shipping address details"
                        className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-11 pr-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors resize-none"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="rounded-xl bg-lime hover:bg-lime/90 text-ink px-6 py-5 font-semibold transition-transform duration-200 active:scale-[0.98]"
                  >
                    Save Profile Changes
                  </Button>
                </form>
              </div>
            )}

            {/* 4. Change Password Tab */}
            {activeTab === "security" && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-display text-2xl font-bold">Account Security</h3>
                  <p className="text-sm text-bone/60 mt-1">Modify your authentication password settings.</p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-5 max-w-xl">
                  <div className="space-y-1.5">
                    <label htmlFor="currentPassword" className="mono-tag text-[0.65rem] block text-bone/50">
                      Current Password
                    </label>
                    <input
                      id="currentPassword"
                      type="password"
                      placeholder="••••••••"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 px-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="newPassword" className="mono-tag text-[0.65rem] block text-bone/50">
                      New Password
                    </label>
                    <input
                      id="newPassword"
                      type="password"
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 px-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="confirmNewPassword" className="mono-tag text-[0.65rem] block text-bone/50">
                      Confirm New Password
                    </label>
                    <input
                      id="confirmNewPassword"
                      type="password"
                      placeholder="••••••••"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 px-4 font-sans text-sm text-bone focus:border-lime focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="rounded-xl bg-lime hover:bg-lime/90 text-ink px-6 py-5 font-semibold transition-transform duration-200 active:scale-[0.98]"
                  >
                    Change Password
                  </Button>
                </form>
              </div>
            )}

            {/* 5. Notification Preferences Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-display text-2xl font-bold">Notification Alert Channels</h3>
                  <p className="text-sm text-bone/60 mt-1">Configure where updates about shipment movements are sent.</p>
                </div>

                <form onSubmit={handleSaveNotifications} className="space-y-5 max-w-xl">
                  <div className="space-y-4 rounded-xl border border-bone/10 bg-ink/30 p-5">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={emailNotif}
                        onChange={(e) => setEmailNotif(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
                      />
                      <div>
                        <span className="text-sm font-semibold text-bone">Email Notifications</span>
                        <p className="text-xs text-bone/50 mt-0.5">Receive milestone summaries and ETA changes to your email address.</p>
                      </div>
                    </label>

                    <div className="h-px bg-bone/10" />

                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={smsNotif}
                        onChange={(e) => setSmsNotif(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
                      />
                      <div>
                        <span className="text-sm font-semibold text-bone">SMS Notifications</span>
                        <p className="text-xs text-bone/50 mt-0.5">Receive instant SMS alerts when packages are out for delivery.</p>
                      </div>
                    </label>

                    <div className="h-px bg-bone/10" />

                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={pushNotif}
                        onChange={(e) => setPushNotif(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
                      />
                      <div>
                        <span className="text-sm font-semibold text-bone">Browser Push Alerts</span>
                        <p className="text-xs text-bone/50 mt-0.5">Enable real-time overlay notifications inside your active web browser.</p>
                      </div>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="rounded-xl bg-lime hover:bg-lime/90 text-ink px-6 py-5 font-semibold transition-transform duration-200 active:scale-[0.98]"
                  >
                    Save Preferences
                  </Button>
                </form>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
