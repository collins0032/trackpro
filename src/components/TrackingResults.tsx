import { useState, useEffect } from "react";
import { toast } from "sonner";
import { 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Calendar, 
  RefreshCw, 
  Share2, 
  Printer, 
  ArrowLeft 
} from "lucide-react";

export const trackingDatabase: Record<string, any> = {
  "TRK123456789": {
    trackingNumber: "TRK123456789",
    sender: "ABC Electronics Store, Karachi",
    receiver: "Ahmed Khan, Lahore",
    weight: "2.5 kg",
    serviceType: "Express Delivery",
    destination: "Lahore, Punjab",
    origin: "Karachi, Sindh",
    estimatedDelivery: "2 days",
    currentStatus: "In Transit",
    statusEmoji: "🚚",
    progressPercentage: 65,
    timeline: [
      {
        status: "Order Placed",
        location: "Karachi, Sindh",
        time: "2025-12-18 09:30 AM",
        completed: true,
        current: false
      },
      {
        status: "Picked Up",
        location: "Karachi Warehouse",
        time: "2025-12-18 02:45 PM",
        completed: true,
        current: false
      },
      {
        status: "In Transit",
        location: "On Highway to Lahore",
        time: "2025-12-19 06:15 AM",
        completed: true,
        current: true
      },
      {
        status: "In Local Delivery",
        location: "Lahore Distribution Center",
        time: "Expected by 2025-12-20 08:00 AM",
        completed: false,
        current: false
      },
      {
        status: "Delivered",
        location: "Ahmed Khan, Lahore",
        time: "Expected by 2025-12-20 06:00 PM",
        completed: false,
        current: false
      }
    ]
  },
  "TRK987654321": {
    trackingNumber: "TRK987654321",
    sender: "Fashion Hub, Islamabad",
    receiver: "Fatima Ahmed, Rawalpindi",
    weight: "1.2 kg",
    serviceType: "Standard Delivery",
    destination: "Rawalpindi, Punjab",
    origin: "Islamabad, Islamabad Capital Territory",
    estimatedDelivery: "3 days",
    currentStatus: "Dispatched",
    statusEmoji: "📦",
    progressPercentage: 30,
    timeline: [
      {
        status: "Order Placed",
        location: "Islamabad, Islamabad Capital Territory",
        time: "2025-12-19 11:20 AM",
        completed: true,
        current: false
      },
      {
        status: "Dispatched",
        location: "Islamabad Warehouse",
        time: "2025-12-19 04:30 PM",
        completed: true,
        current: true
      },
      {
        status: "In Transit",
        location: "On Way to Rawalpindi",
        time: "Expected by 2025-12-20 09:00 AM",
        completed: false,
        current: false
      },
      {
        status: "Out for Delivery",
        location: "Rawalpindi Local Hub",
        time: "Expected by 2025-12-20 03:00 PM",
        completed: false,
        current: false
      },
      {
        status: "Delivered",
        location: "Fatima Ahmed, Rawalpindi",
        time: "Expected by 2025-12-21 08:00 PM",
        completed: false,
        current: false
      }
    ]
  },
  "TRK555555555": {
    trackingNumber: "TRK555555555",
    sender: "Tech Store, Multan",
    receiver: "Hassan Raza, Faisalabad",
    weight: "3.8 kg",
    serviceType: "Standard Delivery",
    destination: "Faisalabad, Punjab",
    origin: "Multan, Punjab",
    estimatedDelivery: "4 days",
    currentStatus: "Out for Delivery",
    statusEmoji: "🚚",
    progressPercentage: 85,
    timeline: [
      {
        status: "Order Placed",
        location: "Multan, Punjab",
        time: "2025-12-17 10:15 AM",
        completed: true,
        current: false
      },
      {
        status: "Picked Up",
        location: "Multan Warehouse",
        time: "2025-12-17 05:00 PM",
        completed: true,
        current: false
      },
      {
        status: "In Transit",
        location: "Highway Route",
        time: "2025-12-18 07:30 AM",
        completed: true,
        current: false
      },
      {
        status: "Reached City",
        location: "Faisalabad Distribution Center",
        time: "2025-12-19 01:45 PM",
        completed: true,
        current: false
      },
      {
        status: "Out for Delivery",
        location: "Faisalabad Local Hub",
        time: "2025-12-20 08:00 AM",
        completed: true,
        current: true
      },
      {
        status: "Delivered",
        location: "Hassan Raza, Faisalabad",
        time: "Expected by 2025-12-20 05:00 PM",
        completed: false,
        current: false
      }
    ]
  }
};

interface TrackingResultsProps {
  trackingNumber: string;
  onReset: () => void;
}

export function TrackingResults({ trackingNumber, onReset }: TrackingResultsProps) {
  const data = trackingDatabase[trackingNumber];
  const [smsNotif, setSmsNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setLastUpdated(new Date().toLocaleString());
  }, [trackingNumber]);

  if (!data) return null;

  const handleSaveNotifications = () => {
    const channels = [];
    if (smsNotif) channels.push("SMS");
    if (emailNotif) channels.push("Email");
    if (pushNotif) channels.push("Push Alerts");

    if (channels.length === 0) {
      toast.error("Please select at least one notification option");
      return;
    }
    toast.success(`Notification preferences saved!\nUpdates will be sent via: ${channels.join(", ")}`);
  };

  const handleExportCSV = () => {
    const csvContent = `
Tracking Number, ${data.trackingNumber}
Status, ${data.currentStatus}
Sender, ${data.sender}
Receiver, ${data.receiver}
Weight, ${data.weight}
Service Type, ${data.serviceType}
Destination, ${data.destination}
Estimated Delivery, ${data.estimatedDelivery}
    `;

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tracking-${data.trackingNumber}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("✓ Exported tracking registry to CSV!");
  };

  const handlePrint = () => {
    const printWindow = window.open("", "", "height=600,width=800");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Tracking Report - ${data.trackingNumber}</title>
          <style>
            body { font-family: -apple-system, sans-serif; padding: 30px; background-color: #ffffff; color: #111111; }
            h1 { color: #000000; font-size: 24px; border-bottom: 2px solid #C9FF3D; padding-bottom: 8px; }
            .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0; }
            .detail { margin: 8px 0; }
            .label { font-weight: bold; color: #555555; font-size: 12px; text-transform: uppercase; }
            .value { font-size: 15px; margin-top: 3px; font-weight: 600; }
            .timeline { margin-top: 30px; }
            .timeline-item { padding: 12px; border-left: 2px solid #111; margin-left: 10px; position: relative; }
            .timeline-dot { width: 10px; height: 10px; border-radius: 50%; background: #C9FF3D; border: 2px solid #111; position: absolute; left: -7px; top: 16px; }
            .timeline-status { font-weight: bold; }
            .timeline-details { font-size: 13px; color: #555; margin-top: 2px; }
          </style>
        </head>
        <body>
          <h1>TrackPro — Shipment Manifest</h1>
          <div class="detail-grid">
            <div class="detail"><div class="label">Tracking Number</div><div class="value">${data.trackingNumber}</div></div>
            <div class="detail"><div class="label">Current Status</div><div class="value">${data.currentStatus}</div></div>
            <div class="detail"><div class="label">Sender</div><div class="value">${data.sender}</div></div>
            <div class="detail"><div class="label">Receiver</div><div class="value">${data.receiver}</div></div>
            <div class="detail"><div class="label">Package Weight</div><div class="value">${data.weight}</div></div>
            <div class="detail"><div class="label">Service Class</div><div class="value">${data.serviceType}</div></div>
            <div class="detail"><div class="label">Origin</div><div class="value">${data.origin}</div></div>
            <div class="detail"><div class="label">Destination</div><div class="value">${data.destination}</div></div>
          </div>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />
          <h2>Tracking History Timeline</h2>
          <div class="timeline">
            ${data.timeline.map((item: any) => `
              <div class="timeline-item">
                <div class="timeline-dot" style="${item.completed ? "background: #C9FF3D;" : "background: #ccc;"}"></div>
                <div class="timeline-status">${item.status}</div>
                <div class="timeline-details">📍 Location: ${item.location} | Time: ${item.time}</div>
              </div>
            `).join("")}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const currentLoc = data.timeline[data.timeline.length - 2]?.location || data.origin;

  return (
    <section id="results" className="scroll-mt-32 max-w-4xl mx-auto mt-12 bg-ink-soft/40 border border-bone/10 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-bone/15 pb-6">
        <div>
          <span className="mono-tag text-lime text-[0.65rem] font-mono">§ Shipment Manifest Details</span>
          <h3 className="font-display text-2xl font-bold mt-1 text-bone">Package #{trackingNumber}</h3>
          <p className="text-sm text-bone/60 mt-0.5">Live status feed and milestone tracking</p>
        </div>

        {/* Badge & Print Controls */}
        <div className="flex items-center gap-3 self-start md:self-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/10 px-4 py-1.5 text-xs font-semibold text-lime border border-lime/20">
            <span className="text-sm">{data.statusEmoji}</span> {data.currentStatus}
          </span>
          <button 
            onClick={handlePrint}
            className="p-2.5 rounded-full bg-ink/50 border border-bone/10 text-bone/70 hover:text-bone hover:border-lime transition-all cursor-pointer"
            title="Print Manifest"
          >
            <Printer className="h-4.5 w-4.5" />
          </button>
          <button 
            onClick={handleExportCSV}
            className="p-2.5 rounded-full bg-ink/50 border border-bone/10 text-bone/70 hover:text-bone hover:border-lime transition-all cursor-pointer"
            title="Export CSV"
          >
            <Share2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[
          { label: "Current Location", val: currentLoc, icon: MapPin },
          { label: "Delivery Status", val: data.currentStatus, icon: Truck },
          { label: "Estimated Transit", val: data.estimatedDelivery, icon: Calendar },
          { label: "Last Refreshed", val: lastUpdated, icon: Clock },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-xl border border-bone/5 bg-ink/40 p-4">
              <span className="mono-tag text-bone/40 text-[0.62rem] block">{c.label}</span>
              <p className="mt-2 text-sm font-semibold text-bone flex items-center gap-1.5 truncate">
                <Icon className="h-3.5 w-3.5 text-lime shrink-0" />
                {c.val}
              </p>
            </div>
          );
        })}
      </div>

      {/* Manifest Specification Details */}
      <div className="mt-8 rounded-xl border border-bone/5 bg-ink/30 p-5 md:p-6">
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-bone/50 mb-4">Package Specifications</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 text-sm">
          {[
            { k: "Tracking Reference", v: data.trackingNumber },
            { k: "Authorized Sender", v: data.sender },
            { k: "Registered Recipient", v: data.receiver },
            { k: "Consignment Weight", v: data.weight },
            { k: "Service Logistics Class", v: data.serviceType },
            { k: "Final Destination", v: data.destination }
          ].map((d) => (
            <div key={d.k} className="space-y-1">
              <span className="block text-xs text-bone/40 font-medium">{d.k}</span>
              <span className="block font-semibold text-bone truncate">{d.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Tracking */}
      <div className="mt-8">
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-bone/50 mb-6">Logistics Progress Timeline</h4>
        <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-bone/10">
          {data.timeline.map((item: any, idx: number) => (
            <div key={item.status} className="relative flex gap-4">
              {/* Dot */}
              <span 
                className={`absolute -left-[20px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all ${
                  item.completed 
                    ? "bg-lime border-lime scale-100" 
                    : item.current 
                    ? "bg-ink border-lime animate-pulse scale-120" 
                    : "bg-ink border-bone/30 scale-90"
                }`}
              >
                {item.completed && <span className="h-1.5 w-1.5 bg-ink rounded-full" />}
                {item.current && <span className="h-1.5 w-1.5 bg-lime rounded-full" />}
              </span>

              {/* Detail */}
              <div className="flex-1">
                <span className={`text-sm font-bold ${item.completed ? "text-bone" : item.current ? "text-lime" : "text-bone/40"}`}>
                  {item.status}
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-bone/50 gap-1 mt-1">
                  <span className="flex items-center gap-1">📍 {item.location}</span>
                  <span className="flex items-center gap-1">🕐 {item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Journey Progress Map Line */}
      <div className="mt-8 border-t border-bone/10 pt-6">
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-bone/50 mb-4">Journey Progress</h4>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-left font-semibold truncate max-w-[120px]">
            <span className="block text-[0.6rem] text-bone/40 font-sans uppercase">From</span>
            {data.origin.split(",")[0]}
          </div>
          
          <div className="flex-1 relative h-2 rounded-full bg-bone/10 overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-lime transition-all duration-700" 
              style={{ width: `${data.progressPercentage}%` }}
            />
          </div>
          
          <div className="text-right font-semibold truncate max-w-[120px]">
            <span className="block text-[0.6rem] text-bone/40 font-sans uppercase">To</span>
            {data.destination.split(",")[0]}
          </div>
        </div>
      </div>

      {/* Notification Section */}
      <div className="mt-8 border-t border-bone/10 pt-6">
        <h4 className="font-display text-sm font-bold uppercase tracking-wider text-bone/50 mb-4">Live Notification Feed Channel</h4>
        <div className="flex flex-wrap items-center justify-between gap-4 bg-ink/30 border border-bone/5 rounded-xl p-4">
          <div className="flex flex-wrap gap-4 text-xs md:text-sm">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={smsNotif}
                onChange={(e) => setSmsNotif(e.target.checked)}
                className="h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
              />
              SMS Notification
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
                className="h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
              />
              Email Notification
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={pushNotif}
                onChange={(e) => setPushNotif(e.target.checked)}
                className="h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
              />
              Push Notification
            </label>
          </div>
          
          <button 
            onClick={handleSaveNotifications}
            className="rounded-full bg-lime text-ink px-4 py-2 text-xs font-semibold uppercase hover:bg-lime/90 transition-colors duration-200 cursor-pointer"
          >
            Save preferences
          </button>
        </div>
      </div>

      {/* Footer Back Button */}
      <div className="mt-8 flex justify-center border-t border-bone/10 pt-6">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-lime hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Track another parcel
        </button>
      </div>
    </section>
  );
}
