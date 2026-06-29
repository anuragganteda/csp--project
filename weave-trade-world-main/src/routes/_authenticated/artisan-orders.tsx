import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useAuth } from "@/lib/auth";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Package,
  Users,
  MapPin,
  Star,
  Calendar,
  ArrowRight,
  Check,
  X,
  Plus,
  AlertTriangle,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/artisan-orders")({
  head: () => ({ meta: [{ title: "Artisan Orders — KalaKart" }] }),
  component: ArtisanOrdersPage,
});

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface ArtisanOrder {
  id: string;
  customerName: string;
  customerAddress: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "processing" | "completed";
  createdAt: string;
  deadline: string;
  isLargeOrder: boolean;
  collaborations?: Collaboration[];
}

interface Collaboration {
  artisanId: string;
  artisanName: string;
  artisanShop: string;
  location: string;
  specialty: string;
  rating: number;
  assignedQuantity: number;
  status: "pending" | "accepted" | "declined" | "completed";
}

interface SuggestedArtisan {
  id: string;
  name: string;
  shop: string;
  location: string;
  specialty: string;
  rating: number;
  capacity: number;
  availability: "immediate" | "within-3-days" | "within-week";
  distance: string;
}

const MOCK_ARTISAN_ORDERS: ArtisanOrder[] = [
  {
    id: "ORD-001",
    customerName: "Priya Sharma",
    customerAddress: "Hyderabad, Telangana",
    items: [
      {
        id: "1",
        name: "Pochampally Silk Saree",
        quantity: 50,
        price: 2500,
        image: "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=200",
      },
    ],
    total: 125000,
    status: "pending",
    createdAt: "2026-06-28",
    deadline: "2026-07-15",
    isLargeOrder: true,
  },
  {
    id: "ORD-002",
    customerName: "Rajesh Kumar",
    customerAddress: "Vijayawada, Andhra Pradesh",
    items: [
      {
        id: "2",
        name: "Terracotta Pot Set",
        quantity: 5,
        price: 800,
        image: "https://images.unsplash.com/photo-1576016770956-debb63d900bb?w=200",
      },
    ],
    total: 4000,
    status: "processing",
    createdAt: "2026-06-25",
    deadline: "2026-07-05",
    isLargeOrder: false,
  },
  {
    id: "ORD-003",
    customerName: "Anjali Devi",
    customerAddress: "Chennai, Tamil Nadu",
    items: [
      {
        id: "3",
        name: "Brass Idol Set",
        quantity: 30,
        price: 1500,
        image: "https://images.unsplash.com/photo-1601662528567-526cd06f6582?w=200",
      },
    ],
    total: 45000,
    status: "pending",
    createdAt: "2026-06-27",
    deadline: "2026-07-10",
    isLargeOrder: true,
    collaborations: [
      {
        artisanId: "ART-001",
        artisanName: "Venkatesh Achary",
        artisanShop: "Pembarthi Brass Works",
        location: "Jangaon, Telangana",
        specialty: "Brass Metalwork",
        rating: 4.8,
        assignedQuantity: 15,
        status: "accepted",
      },
    ],
  },
];

const SUGGESTED_ARTISANS: SuggestedArtisan[] = [
  {
    id: "ART-001",
    name: "Venkatesh Achary",
    shop: "Pembarthi Brass Works",
    location: "Jangaon, Telangana",
    specialty: "Brass Metalwork",
    rating: 4.8,
    capacity: 25,
    availability: "immediate",
    distance: "45 km",
  },
  {
    id: "ART-002",
    name: "Saraswathi Devang",
    shop: "Pochampally Handloom Weaves",
    location: "Yadadri Bhuvanagiri, Telangana",
    specialty: "Silk Weaving",
    rating: 4.9,
    capacity: 40,
    availability: "within-3-days",
    distance: "30 km",
  },
  {
    id: "ART-003",
    name: "Murugan Chari",
    shop: "Sri Rama Wood Carvings",
    location: "Guntur, Andhra Pradesh",
    specialty: "Wood Carving",
    rating: 4.7,
    capacity: 20,
    availability: "immediate",
    distance: "120 km",
  },
  {
    id: "ART-004",
    name: "Kalyani Apparao",
    shop: "Prakasam Dhurrie Weavers",
    location: "Prakasam, Andhra Pradesh",
    specialty: "Cotton Weaving",
    rating: 4.6,
    capacity: 35,
    availability: "within-week",
    distance: "85 km",
  },
];

function ArtisanOrdersPage() {
  const { t } = useLocale();
  const { user } = useAuth();
  const [orders, setOrders] = useState<ArtisanOrder[]>(MOCK_ARTISAN_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<ArtisanOrder | null>(null);
  const [collaborateModalOpen, setCollaborateModalOpen] = useState(false);
  const [selectedArtisans, setSelectedArtisans] = useState<Set<string>>(new Set());
  const [quantityAssignments, setQuantityAssignments] = useState<Record<string, number>>({});

  const handleOpenCollaborate = (order: ArtisanOrder) => {
    setSelectedOrder(order);
    setSelectedArtisans(new Set());
    setQuantityAssignments({});
    setCollaborateModalOpen(true);
  };

  const handleToggleArtisan = (artisanId: string) => {
    const newSelected = new Set(selectedArtisans);
    if (newSelected.has(artisanId)) {
      newSelected.delete(artisanId);
      delete quantityAssignments[artisanId];
    } else {
      newSelected.add(artisanId);
    }
    setSelectedArtisans(newSelected);
    setQuantityAssignments({ ...quantityAssignments });
  };

  const handleQuantityChange = (artisanId: string, quantity: number) => {
    setQuantityAssignments({ ...quantityAssignments, [artisanId]: quantity });
  };

  const handleSendCollaborationRequest = () => {
    if (!selectedOrder) return;

    const newCollaborations = Array.from(selectedArtisans).map((artisanId) => ({
      artisanId,
      artisanName: SUGGESTED_ARTISANS.find((a) => a.id === artisanId)?.name || "",
      artisanShop: SUGGESTED_ARTISANS.find((a) => a.id === artisanId)?.shop || "",
      location: SUGGESTED_ARTISANS.find((a) => a.id === artisanId)?.location || "",
      specialty: SUGGESTED_ARTISANS.find((a) => a.id === artisanId)?.specialty || "",
      rating: SUGGESTED_ARTISANS.find((a) => a.id === artisanId)?.rating || 0,
      assignedQuantity: quantityAssignments[artisanId] || 0,
      status: "pending" as const,
    }));

    const updatedOrders = orders.map((order) =>
      order.id === selectedOrder.id
        ? { ...order, collaborations: [...(order.collaborations || []), ...newCollaborations] }
        : order
    );

    setOrders(updatedOrders);
    setCollaborateModalOpen(false);
    setSelectedOrder(null);
    toast.success(`Collaboration requests sent to ${selectedArtisans.size} artisans`);
  };

  const getAvailabilityBadge = (availability: string) => {
    const badges = {
      immediate: "bg-emerald-100 text-emerald-700",
      "within-3-days": "bg-amber-100 text-amber-700",
      "within-week": "bg-orange-100 text-orange-700",
    };
    const labels = {
      immediate: "Immediate",
      "within-3-days": "Within 3 Days",
      "within-week": "Within Week",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${badges[availability as keyof typeof badges]}`}>
        {labels[availability as keyof typeof labels]}
      </span>
    );
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: "bg-amber-100 text-amber-700",
      processing: "bg-blue-100 text-blue-700",
      completed: "bg-emerald-100 text-emerald-700",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${badges[status as keyof typeof badges]}`}>
        {status}
      </span>
    );
  };

  const getCollaborationStatusBadge = (status: string) => {
    const badges = {
      pending: "bg-amber-100 text-amber-700",
      accepted: "bg-emerald-100 text-emerald-700",
      declined: "bg-red-100 text-red-700",
      completed: "bg-blue-100 text-blue-700",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${badges[status as keyof typeof badges]}`}>
        {status}
      </span>
    );
  };

  return (
    <SiteLayout>
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold md:text-4xl">Artisan Orders</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your orders and collaborate with other artisans for large orders
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl bg-card p-12 text-center shadow-card">
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-semibold">No orders yet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Orders from customers will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl bg-card border border-border/40 shadow-card overflow-hidden">
                {/* Order Header */}
                <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-5 border-b border-border/40">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{order.id}</span>
                        {order.isLargeOrder && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta text-[10px] font-semibold">
                            <AlertTriangle className="h-3 w-3" /> Large Order
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold mt-1">{order.customerName}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" /> {order.customerAddress}
                      </p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(order.status)}
                      <p className="font-display text-xl font-bold mt-2">₹{order.total.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5 border-b border-border/40">
                  <h4 className="font-semibold text-sm mb-3">Order Items</h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 bg-muted/30 rounded-lg p-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-display font-bold">₹{item.price.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Timeline */}
                <div className="p-5 border-b border-border/40">
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Order Date</p>
                      <p className="font-semibold flex items-center gap-1">
                        <Calendar className="h-4 w-4" /> {order.createdAt}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Deadline</p>
                      <p className="font-semibold text-terracotta">{order.deadline}</p>
                    </div>
                  </div>
                </div>

                {/* Collaborations Section */}
                {order.isLargeOrder && (
                  <div className="p-5 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Users className="h-4 w-4 text-emerald-600" /> Community Collaboration
                      </h4>
                      {order.collaborations && order.collaborations.length > 0 ? (
                        <span className="text-sm text-muted-foreground">
                          {order.collaborations.length} collaborator(s)
                        </span>
                      ) : (
                        <Button
                          onClick={() => handleOpenCollaborate(order)}
                          className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm"
                        >
                          <Plus className="h-4 w-4 mr-1" /> Find Collaborators
                        </Button>
                      )}
                    </div>

                    {order.collaborations && order.collaborations.length > 0 ? (
                      <div className="space-y-3">
                        {order.collaborations.map((collab) => (
                          <div key={collab.artisanId} className="bg-white dark:bg-card rounded-lg p-3 border border-border/40">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold">{collab.artisanName}</p>
                                  <div className="flex items-center gap-0.5 text-amber-500">
                                    <Star className="h-3 w-3 fill-current" />
                                    <span className="text-xs">{collab.rating}</span>
                                  </div>
                                  {getCollaborationStatusBadge(collab.status)}
                                </div>
                                <p className="text-sm text-muted-foreground">{collab.artisanShop}</p>
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <MapPin className="h-3 w-3" /> {collab.location}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-display font-bold text-lg">{collab.assignedQuantity}</p>
                                <p className="text-xs text-muted-foreground">units assigned</p>
                              </div>
                            </div>
                          </div>
                        ))}
                        <Button
                          onClick={() => handleOpenCollaborate(order)}
                          variant="outline"
                          className="w-full rounded-full"
                        >
                          <Plus className="h-4 w-4 mr-1" /> Add More Collaborators
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-4 bg-white dark:bg-card rounded-lg border border-dashed border-border/60">
                        <p className="text-sm text-muted-foreground">
                          No collaborators yet. Find artisans to help complete this large order.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Collaboration Modal */}
        {collaborateModalOpen && selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl animate-in zoom-in-95 duration-200 border">
              <div className="sticky top-0 bg-card border-b border-border/40 p-5 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold">Find Collaborators</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Order {selectedOrder.id} • Total needed: {selectedOrder.items.reduce((sum, item) => sum + item.quantity, 0)} units
                    </p>
                  </div>
                  <button
                    onClick={() => setCollaborateModalOpen(false)}
                    className="rounded-full bg-muted p-1.5 text-muted-foreground hover:bg-muted/80 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-5">
                <div className="grid gap-4 md:grid-cols-2">
                  {SUGGESTED_ARTISANS.map((artisan) => (
                    <div
                      key={artisan.id}
                      className={`rounded-xl border p-4 transition-all cursor-pointer ${
                        selectedArtisans.has(artisan.id)
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border/40 bg-card hover:border-primary/50"
                      }`}
                      onClick={() => handleToggleArtisan(artisan.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{artisan.name}</p>
                            <div className="flex items-center gap-0.5 text-amber-500">
                              <Star className="h-3 w-3 fill-current" />
                              <span className="text-xs">{artisan.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{artisan.shop}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                            <MapPin className="h-3 w-3" /> {artisan.location} • {artisan.distance}
                          </p>
                        </div>
                        {selectedArtisans.has(artisan.id) && (
                          <div className="rounded-full bg-primary p-1">
                            <Check className="h-4 w-4 text-primary-foreground" />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold">
                          {artisan.specialty}
                        </span>
                        {getAvailabilityBadge(artisan.availability)}
                        <span className="text-xs text-muted-foreground">Capacity: {artisan.capacity}</span>
                      </div>

                      {selectedArtisans.has(artisan.id) && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                          <label className="text-xs font-semibold mb-1 block">Assign Quantity:</label>
                          <input
                            type="number"
                            min="1"
                            max={artisan.capacity}
                            value={quantityAssignments[artisan.id] || ""}
                            onChange={(e) => handleQuantityChange(artisan.id, parseInt(e.target.value) || 0)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                            placeholder={`Max ${artisan.capacity}`}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="sticky bottom-0 bg-card border-t border-border/40 p-5 z-10">
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <p className="text-muted-foreground">
                      Selected: {selectedArtisans.size} artisans
                    </p>
                    <p className="font-semibold">
                      Assigned: {Object.values(quantityAssignments).reduce((sum, qty) => sum + qty, 0)} / {selectedOrder.items.reduce((sum, item) => sum + item.quantity, 0)} units
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setCollaborateModalOpen(false)}
                      className="rounded-full"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSendCollaborationRequest}
                      disabled={selectedArtisans.size === 0}
                      className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      <Users className="h-4 w-4 mr-1" /> Send Requests
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
