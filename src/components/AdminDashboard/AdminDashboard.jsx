
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaParking,
  FaCalendarCheck,
  FaUsers,
  FaWallet,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaEyeSlash,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaChartLine,
  FaThLarge,
  FaCreditCard,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import "./AdminDashboard.css";
import "./AdminSidebar.css";

// Backend API URL
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// ================= ADMIN SIDEBAR MENU =================

const menuItems = [
  { id: "overview", label: "Overview", icon: FaThLarge },
  { id: "parking", label: "Manage Parking", icon: FaParking },
  { id: "bookings", label: "Manage Bookings", icon: FaCalendarCheck },
  { id: "users", label: "Manage Users", icon: FaUsers },
  { id: "payments", label: "Payments & Revenue", icon: FaCreditCard },
  { id: "reports", label: "Reports & Analytics", icon: FaChartLine },
  { id: "settings", label: "Settings", icon: FaCog },
];

const emptyForm = {
  name: "",
  address: "",
  city: "",
  price: "",
  type: "Indoor",
  total: "",
  available: "",
  image: "",
  description: "",
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("overview");

  const [listings, setListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [listingsError, setListingsError] = useState("");

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [bookingsError, setBookingsError] = useState("");

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");

  const [savingParking, setSavingParking] = useState(false);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [filterStatus, setFilterStatus] = useState("All");

  // ================= AUTH HEADERS =================

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("smartpark_token") || ""}`,
  });

  // ================= NORMALIZE DATA =================

  const normalizeParking = (parking) => ({
    ...parking,
    id: parking._id,
  });

  const normalizeBooking = (booking) => ({
    ...booking,
    id: booking.bookingId || booking._id,
    customer: booking.user?.name || "Unknown User",
    parkingId: booking.parking?._id || booking.parking,
    parkingName: booking.parking?.name || "Unknown Parking",
    date: booking.bookingDate
      ? new Date(booking.bookingDate).toISOString().split("T")[0]
      : "",
    amount: Number(booking.amount || 0),
    status: booking.status || "Upcoming",
    paymentStatus: booking.paymentStatus || "Pending",
  });

  const normalizeUser = (user) => ({
    ...user,
    id: user._id,
    status: "Active",
  });

  // ================= FETCH PARKINGS =================

  const fetchAdminParkings = async () => {
    setListingsLoading(true);
    setListingsError("");

    try {
      const response = await fetch(`${API_URL}/api/parking/admin`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load parking listings."
        );
      }

      setListings((data.parkings || []).map(normalizeParking));
    } catch (error) {
      setListingsError(error.message);
    } finally {
      setListingsLoading(false);
    }
  };

  // ================= FETCH BOOKINGS =================

  const fetchBookings = async () => {
    setBookingsLoading(true);
    setBookingsError("");

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookings.");
      }

      setBookings((data.bookings || []).map(normalizeBooking));
    } catch (error) {
      setBookingsError(error.message);
    } finally {
      setBookingsLoading(false);
    }
  };

  // ================= FETCH USERS =================

  const fetchUsers = async () => {
    setUsersLoading(true);
    setUsersError("");

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load users.");
      }

      setUsers((data.users || []).map(normalizeUser));
    } catch (error) {
      setUsersError(error.message);
    } finally {
      setUsersLoading(false);
    }
  };

  // ================= INITIAL DATA =================

  useEffect(() => {
    fetchAdminParkings();
    fetchBookings();
    fetchUsers();
  }, []);

  // ================= DERIVED DATA =================

  const publishedListings = listings.filter(
    (item) => item.published
  );

  const completedBookings = bookings.filter(
    (item) => item.status === "Completed"
  );

  // This is booking amount, NOT verified payment revenue.
  const completedBookingAmount = completedBookings.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const getParkingName = (id) =>
    listings.find((item) => item.id === id)?.name ||
    "Unknown Parking";

  const filteredListings = useMemo(() => {
    const query = search.toLowerCase();

    return listings.filter((item) => {
      const matchesSearch =
        (item.name || "").toLowerCase().includes(query) ||
        (item.address || "").toLowerCase().includes(query) ||
        (item.city || "").toLowerCase().includes(query);

      const matchesStatus =
        filterStatus === "All" ||
        (filterStatus === "Published" && item.published) ||
        (filterStatus === "Unpublished" && !item.published);

      return matchesSearch && matchesStatus;
    });
  }, [listings, search, filterStatus]);

  const pageTitles = {
    overview: "Admin Overview",
    parking: "Manage Parking",
    bookings: "Manage Bookings",
    users: "Manage Users",
    payments: "Payments & Revenue",
    reports: "Reports & Analytics",
    settings: "Admin Settings",
  };

  // ================= PARKING FORM =================

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setActivePage("parking");
  };

  const openEditForm = (parking) => {
    setEditingId(parking.id);

    setForm({
      name: parking.name || "",
      address: parking.address || "",
      city: parking.city || "",
      price: parking.price ?? "",
      type: parking.type || "Indoor",
      total: parking.total ?? "",
      available: parking.available ?? "",
      image: parking.image || "",
      description: parking.description || "",
    });

    setShowForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ================= SAVE PARKING =================

  const handleSaveParking = async (e) => {
    e.preventDefault();

    const total = Number(form.total);
    const available = Number(form.available);
    const price = Number(form.price);

    if (
      !form.name.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.image.trim() ||
      !Number.isFinite(price) ||
      price < 1 ||
      !Number.isInteger(total) ||
      total < 1 ||
      !Number.isInteger(available) ||
      available < 0 ||
      available > total
    ) {
      alert("Please enter valid parking details.");
      return;
    }

    const payload = {
      ...form,
      price,
      total,
      available,
      features: [form.type, "Security"],
    };

    setSavingParking(true);
    setListingsError("");

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${API_URL}/api/parking/${editingId}`
          : `${API_URL}/api/parking`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to save parking listing."
        );
      }

      await fetchAdminParkings();

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);

      alert(data.message || "Parking listing saved successfully.");
    } catch (error) {
      setListingsError(error.message);
      alert(error.message);
    } finally {
      setSavingParking(false);
    }
  };

  // ================= PUBLISH PARKING =================

  const togglePublish = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}/api/parking/${id}/publish`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update listing visibility."
        );
      }

      await fetchAdminParkings();
    } catch (error) {
      alert(error.message);
    }
  };

  // ================= DELETE PARKING =================

  const deleteParking = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this parking listing?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/api/parking/${id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete parking listing."
        );
      }

      await fetchAdminParkings();

      alert(data.message || "Parking listing deleted successfully.");
    } catch (error) {
      alert(error.message);
    }
  };

  // ================= OVERVIEW =================

  const renderOverview = () => (
    <>
      <div className="admin-welcome">
        <div>
          <span className="admin-eyebrow">SMARTPARK MANAGEMENT</span>
          <h1>Welcome back, Admin! 👋</h1>
          <p>Here's an overview of your parking platform.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={openAddForm}
        >
          <FaPlus /> Add Parking
        </button>
      </div>

      <div className="admin-stats-grid">
        <StatCard
          icon={<FaParking />}
          value={listings.length}
          label="Total Listings"
          note={`${publishedListings.length} currently published`}
          color="blue"
        />

        <StatCard
          icon={<FaCalendarCheck />}
          value={bookings.length}
          label="Total Bookings"
          note={bookingsLoading ? "Loading..." : "Real booking records"}
          color="green"
        />

        <StatCard
          icon={<FaUsers />}
          value={users.length}
          label="Registered Users"
          note={usersLoading ? "Loading..." : "Real registered accounts"}
          color="purple"
        />

        <StatCard
          icon={<FaWallet />}
          value={`₹${completedBookingAmount}`}
          label="Completed Booking Amount"
          note="Not verified payment revenue"
          color="orange"
        />
      </div>

      <div className="admin-overview-grid">
        <section className="admin-content-card">
          <div className="admin-card-heading">
            <div>
              <h2>Recent Bookings</h2>
              <p>Latest customer booking activity.</p>
            </div>

            <button
              className="admin-link-button"
              onClick={() => setActivePage("bookings")}
            >
              View All
            </button>
          </div>

          {bookingsLoading && (
            <p className="admin-demo-note">Loading bookings...</p>
          )}

          {bookingsError && (
            <p className="admin-demo-note" role="alert">
              {bookingsError}
            </p>
          )}

          {!bookingsLoading && !bookingsError && (
            <div className="admin-simple-list">
              {bookings.slice(0, 4).map((booking) => (
                <div className="admin-booking-item" key={booking.id}>
                  <div className="admin-booking-icon">
                    <FaCalendarCheck />
                  </div>

                  <div className="admin-booking-info">
                    <strong>{booking.customer}</strong>
                    <span>{booking.parkingName}</span>
                  </div>

                  <div className="admin-booking-amount">
                    <strong>₹{booking.amount}</strong>
                    <StatusBadge status={booking.status} />
                  </div>
                </div>
              ))}

              {bookings.length === 0 && (
                <p className="admin-demo-note">
                  No bookings found.
                </p>
              )}
            </div>
          )}
        </section>

        <section className="admin-content-card">
          <div className="admin-card-heading">
            <div>
              <h2>Listing Overview</h2>
              <p>Current parking listing status.</p>
            </div>
          </div>

          <div className="admin-listing-overview">
            <div>
              <span>Published</span>
              <strong>{publishedListings.length}</strong>
            </div>

            <div className="admin-progress-track">
              <span
                style={{
                  width: `${
                    listings.length
                      ? (publishedListings.length / listings.length) * 100
                      : 0
                  }%`,
                }}
              />
            </div>

            <div>
              <span>Unpublished</span>
              <strong>
                {listings.length - publishedListings.length}
              </strong>
            </div>
          </div>

          <button
            className="admin-outline-button"
            onClick={() => setActivePage("parking")}
          >
            Manage Listings
          </button>
        </section>
      </div>

      <section className="admin-content-card">
        <div className="admin-card-heading">
          <div>
            <h2>Parking Listings</h2>
            <p>Recently added parking spaces.</p>
          </div>

          <button
            className="admin-link-button"
            onClick={() => setActivePage("parking")}
          >
            View All
          </button>
        </div>

        {listingsError && (
          <p className="admin-demo-note" role="alert">
            {listingsError}
          </p>
        )}

        {listingsLoading && (
          <p className="admin-demo-note">
            Loading parking listings...
          </p>
        )}

        <ParkingTable
          listings={listings.slice(0, 5)}
          onEdit={openEditForm}
          onDelete={deleteParking}
          onTogglePublish={togglePublish}
        />
      </section>
    </>
  );

  // ================= PARKING PAGE =================

  const renderParking = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading admin-parking-heading">
        <div>
          <h2>All Parking Listings</h2>
          <p>Add, edit, publish or remove parking spaces.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={openAddForm}
        >
          <FaPlus /> Add New Parking
        </button>
      </div>

      {showForm && (
        <form
          className="admin-parking-form"
          onSubmit={handleSaveParking}
        >
          <div className="admin-form-heading">
            <h3>
              {editingId !== null ? "Edit Parking" : "Add New Parking"}
            </h3>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="admin-close-form"
            >
              ✕
            </button>
          </div>

          <div className="admin-form-grid">
            <div>
              <label>Parking Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="e.g. City Mall Parking"
                required
              />
            </div>

            <div>
              <label>Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleFormChange}
                placeholder="Full parking address"
                required
              />
            </div>

            <div>
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleFormChange}
                placeholder="City"
                required
              />
            </div>

            <div>
              <label>Price Per Hour (₹)</label>
              <input
                type="number"
                min="1"
                name="price"
                value={form.price}
                onChange={handleFormChange}
                placeholder="30"
                required
              />
            </div>

            <div>
              <label>Parking Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleFormChange}
              >
                <option>Indoor</option>
                <option>Covered</option>
                <option>Outdoor</option>
              </select>
            </div>

            <div>
              <label>Total Slots</label>
              <input
                type="number"
                min="1"
                name="total"
                value={form.total}
                onChange={handleFormChange}
                placeholder="100"
                required
              />
            </div>

            <div>
              <label>Available Slots</label>
              <input
                type="number"
                min="0"
                name="available"
                value={form.available}
                onChange={handleFormChange}
                placeholder="80"
                required
              />
            </div>

            <div>
              <label>Image URL</label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleFormChange}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="admin-form-full">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleFormChange}
                placeholder="Describe this parking facility..."
                rows="3"
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-primary-button"
              disabled={savingParking}
            >
              {savingParking
                ? "Saving..."
                : editingId !== null
                  ? "Save Changes"
                  : "Add Parking"}
            </button>
          </div>
        </form>
      )}

      {listingsError && (
        <p className="admin-demo-note" role="alert">
          {listingsError}
        </p>
      )}

      {listingsLoading && (
        <p className="admin-demo-note">
          Loading parking listings...
        </p>
      )}

      <div className="admin-table-toolbar">
        <div className="admin-search-box">
          <FaSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parking name, address or city..."
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="admin-filter-select"
        >
          <option>All</option>
          <option>Published</option>
          <option>Unpublished</option>
        </select>
      </div>

      <ParkingTable
        listings={filteredListings}
        onEdit={openEditForm}
        onDelete={deleteParking}
        onTogglePublish={togglePublish}
      />
    </section>
  );

  // ================= BOOKINGS PAGE =================

  const renderBookings = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>All Bookings</h2>
          <p>Review customer parking reservations.</p>
        </div>
      </div>

      {bookingsLoading && (
        <p className="admin-demo-note">Loading bookings...</p>
      )}

      {bookingsError && (
        <p className="admin-demo-note" role="alert">
          {bookingsError}
        </p>
      )}

      {!bookingsLoading && !bookingsError && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Parking Location</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="admin-id-cell">{booking.id}</td>
                  <td>{booking.customer}</td>
                  <td>{booking.parkingName}</td>
                  <td>{booking.date ? formatDate(booking.date) : "—"}</td>
                  <td>₹{booking.amount}</td>
                  <td>
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {bookings.length === 0 && (
            <div className="admin-empty-state">
              <FaCalendarCheck />
              <p>No bookings found.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );

  // ================= USERS PAGE =================

  const renderUsers = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Registered Users</h2>
          <p>Customer accounts registered on SmartPark.</p>
        </div>
      </div>

      {usersLoading && (
        <p className="admin-demo-note">Loading users...</p>
      )}

      {usersError && (
        <p className="admin-demo-note" role="alert">
          {usersError}
        </p>
      )}

      {!usersLoading && !usersError && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Account Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    USR{String(user.id).slice(-6).toUpperCase()}
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <StatusBadge status={user.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <div className="admin-empty-state">
              <FaUsers />
              <p>No registered users found.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );

  // ================= PAYMENTS PAGE =================

  const renderPayments = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Payments & Revenue</h2>
          <p>Payment gateway integration is not configured yet.</p>
        </div>
      </div>

      <div className="admin-revenue-highlight">
        <div className="admin-revenue-icon">
          <FaWallet />
        </div>

        <span>Completed Booking Amount</span>
        <strong>₹{completedBookingAmount}</strong>

        <small>
          {completedBookings.length} completed bookings.
          This is not verified payment revenue.
        </small>
      </div>
    </section>
  );

  // ================= REPORTS PAGE =================

  const renderReports = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Reports & Analytics</h2>
          <p>Summary of current SmartPark database records.</p>
        </div>
      </div>

      <div className="admin-report-grid">
        <div>
          <FaParking />
          <span>Total Listings</span>
          <strong>{listings.length}</strong>
        </div>

        <div>
          <FaCheckCircle />
          <span>Published Listings</span>
          <strong>{publishedListings.length}</strong>
        </div>

        <div>
          <FaCalendarCheck />
          <span>Bookings</span>
          <strong>{bookings.length}</strong>
        </div>

        <div>
          <FaUsers />
          <span>Registered Users</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <p className="admin-demo-note">
        Advanced charts and date-based reports are not implemented yet.
      </p>
    </section>
  );

  // ================= SETTINGS PAGE =================

  const renderSettings = () => (
    <section className="admin-content-card">
      <div className="admin-card-heading">
        <div>
          <h2>Admin Settings</h2>
          <p>Manage platform administration preferences.</p>
        </div>
      </div>

      {[
        "Admin Profile",
        "Password & Security",
        "Platform Preferences",
      ].map((item) => (
        <div className="admin-setting-row" key={item}>
          <div>
            <strong>{item}</strong>
            <p>
              Configuration will be available after backend integration.
            </p>
          </div>

          <span>Coming soon</span>
        </div>
      ))}
    </section>
  );

  const pageContent = {
    overview: renderOverview,
    parking: renderParking,
    bookings: renderBookings,
    users: renderUsers,
    payments: renderPayments,
    reports: renderReports,
    settings: renderSettings,
  };

  // ================= MAIN LAYOUT =================

  return (
    <div className="admin-layout">

      {/* ADMIN SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <FaParking />
          </div>

          <span>
            Smart<span>Park</span>
          </span>
        </div>

        <div className="admin-panel-label">ADMIN PANEL</div>

        <nav className="admin-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-help-card">
            <strong>Admin Support</strong>
            <p>Need help managing SmartPark?</p>
            <a href="mailto:support@smartpark.example">
              Contact Support
            </a>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={() => {
              localStorage.removeItem("smartpark_token");
              localStorage.removeItem("smartpark_user");
              navigate("/", { replace: true });
            }}
          >
            <FaSignOutAlt />
            <span>Back to Home</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>SMARTPARK /</span>
            <strong>{pageTitles[activePage]}</strong>
          </div>

          <div className="admin-topbar-right">
            <button
              className="admin-notification-button"
              title="Notifications"
            >
              <FaBell />
              <i />
            </button>

            <div className="admin-user-mini">
              <div className="admin-user-avatar">AD</div>

              <div>
                <strong>Administrator</strong>
                <span>Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="admin-page-content">
          {pageContent[activePage]()}
        </div>

        <footer className="admin-footer">
          © 2026 SmartPark Admin Panel. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

// ================= STAT CARD =================

function StatCard({ icon, value, label, note, color }) {
  return (
    <article className="admin-stat-card">
      <div className={`admin-stat-icon ${color}`}>{icon}</div>
      <strong className="admin-stat-value">{value}</strong>
      <h3>{label}</h3>
      <p>{note}</p>
    </article>
  );
}

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const className = String(status || "Unknown")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span className={`admin-status-badge ${className}`}>
      {status === "Upcoming" && <FaClock />}
      {status === "Completed" && <FaCheckCircle />}
      {status === "Cancelled" && <FaTimesCircle />}
      {status === "Active" && <FaCheckCircle />}
      {status || "Unknown"}
    </span>
  );
}

// ================= PARKING TABLE =================

function ParkingTable({
  listings,
  onEdit,
  onDelete,
  onTogglePublish,
}) {
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Parking Space</th>
            <th>Location</th>
            <th>Price / Hour</th>
            <th>Slots</th>
            <th>Visibility</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {listings.map((parking) => (
            <tr key={parking.id}>
              <td>
                <div className="admin-parking-cell">
                  <img src={parking.image} alt={parking.name} />

                  <div>
                    <strong>{parking.name}</strong>
                    <span>{parking.type}</span>
                  </div>
                </div>
              </td>

              <td>{parking.address}</td>
              <td>₹{parking.price}</td>
              <td>
                {parking.available}/{parking.total}
              </td>

              <td>
                <span
                  className={`admin-status-badge ${
                    parking.published ? "published" : "unpublished"
                  }`}
                >
                  {parking.published ? "Published" : "Unpublished"}
                </span>
              </td>

              <td>
                <div className="admin-row-actions">
                  <button
                    title="Edit"
                    onClick={() => onEdit(parking)}
                    className="edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    title={parking.published ? "Unpublish" : "Publish"}
                    onClick={() => onTogglePublish(parking.id)}
                    className="visibility"
                  >
                    {parking.published ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>

                  <button
                    title="Delete"
                    onClick={() => onDelete(parking.id)}
                    className="delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {listings.length === 0 && (
        <div className="admin-empty-state">
          <FaParking />
          <p>No parking listings found.</p>
        </div>
      )}
    </div>
  );
}

// ================= DATE FORMAT =================

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default AdminDashboard;
