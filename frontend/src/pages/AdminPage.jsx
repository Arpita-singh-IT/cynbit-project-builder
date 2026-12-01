import { useCallback, useEffect, useState } from 'react';
import {
  Search,
  RefreshCw,
  Eye,
  Trash2,
  LogOut,
  Inbox,
  Clock,
  CheckCircle2,
  FolderKanban,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  adminAuthApi,
  enquiryApi,
  getAdminToken,
  setAdminToken,
} from '../services/api';
import {
  ENQUIRY_STATUSES,
  PROJECT_CATEGORIES,
  STATUS_BADGE_STYLES,
} from '../constants/builderOptions';
import AdminLogin from '../components/admin/AdminLogin';
import EnquiryDetailModal from '../components/admin/EnquiryDetailModal';
import DeleteConfirmModal from '../components/admin/DeleteConfirmModal';

export default function AdminPage() {
  const [admin, setAdmin] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [enquiries, setEnquiries] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    underReview: 0,
    completed: 0,
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchEnquiries = useCallback(async () => {
    setLoadingList(true);
    setListError('');
    try {
      const response = await enquiryApi.list({
        status: statusFilter,
        category: categoryFilter,
        search: searchTerm,
      });
      setEnquiries(response.data || []);
      setStats(
        response.stats || {
          total: 0,
          new: 0,
          underReview: 0,
          completed: 0,
        }
      );
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setAdmin(null);
      } else {
        setListError(err.message || 'Failed to load enquiries.');
      }
    } finally {
      setLoadingList(false);
    }
  }, [statusFilter, categoryFilter, searchTerm]);

  useEffect(() => {
    let active = true;
    const token = getAdminToken();
    if (!token) {
      setCheckingSession(false);
      return;
    }

    adminAuthApi
      .verify()
      .then((res) => {
        if (active) {
          setAdmin(res.data.admin);
        }
      })
      .catch(() => {
        setAdminToken('');
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (admin) {
      fetchEnquiries();
    }
  }, [admin, fetchEnquiries]);

  const handleLogout = () => {
    setAdminToken('');
    setAdmin(null);
    setEnquiries([]);
    setSelectedEnquiry(null);
  };

  const handleViewDetails = async (id) => {
    try {
      const res = await enquiryApi.getById(id);
      setSelectedEnquiry(res.data);
    } catch (err) {
      setListError(err.message || 'Could not load enquiry details.');
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    setListError('');
    try {
      const res = await enquiryApi.updateStatus(id, nextStatus);
      const updated = res.data;
      setEnquiries((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
      if (selectedEnquiry && selectedEnquiry._id === id) {
        setSelectedEnquiry(updated);
      }
      await fetchEnquiries();
    } catch (err) {
      setListError(err.message || 'Could not update enquiry status.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    setListError('');
    try {
      await enquiryApi.remove(deleteTarget._id);
      if (selectedEnquiry && selectedEnquiry._id === deleteTarget._id) {
        setSelectedEnquiry(null);
      }
      setDeleteTarget(null);
      await fetchEnquiries();
    } catch (err) {
      setListError(err.message || 'Could not delete enquiry.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 text-sm font-bold text-on-surface-variant">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!admin) {
    return <AdminLogin onSuccess={(loggedInAdmin) => setAdmin(loggedInAdmin)} />;
  }

  const kpis = [
    {
      label: 'Total Enquiries',
      value: stats.total,
      icon: FolderKanban,
      accent: 'bg-surface-container text-on-surface',
    },
    {
      label: 'New Enquiries',
      value: stats.new,
      icon: Inbox,
      accent: 'bg-secondary-fixed text-secondary',
    },
    {
      label: 'Under Review',
      value: stats.underReview,
      icon: Clock,
      accent: 'bg-tertiary-fixed text-tertiary',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      accent: 'bg-primary-fixed text-on-primary-fixed',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-1">
            Cynbit Operations
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">
            Project Discovery Dashboard
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Signed in as <span className="font-bold">{admin.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchEnquiries}
            disabled={loadingList}
            className="inline-flex items-center gap-2 bg-surface-lowest border border-outline-variant/40 hover:border-primary text-on-surface text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`}
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 bg-surface-container hover:bg-surface-highest text-on-surface text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="cynbit-card p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-outline">
                  {kpi.label}
                </span>
                <span
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center ${kpi.accent}`}
                >
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <p className="font-headline font-extrabold text-3xl text-on-surface">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="cynbit-card p-4 sm:p-5 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-outline absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by client name, project name, email, or company..."
            aria-label="Search enquiries"
            className="cynbit-input pl-11"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-surface-low border border-transparent focus:border-primary rounded-full px-4 py-3 text-xs font-bold text-on-surface focus:outline-none"
          >
            <option value="All">All Categories</option>
            {PROJECT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-surface-low border border-transparent focus:border-primary rounded-full px-4 py-3 text-xs font-bold text-on-surface focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {ENQUIRY_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {listError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-error/10 border border-error/25 text-error rounded-2xl p-4 text-sm font-semibold"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{listError}</span>
        </div>
      )}

      {/* Enquiries Table */}
      <div className="cynbit-card overflow-hidden">
        {loadingList && enquiries.length === 0 ? (
          <div className="p-12 text-center text-sm text-on-surface-variant flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            Loading project enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="font-headline font-bold text-lg text-on-surface">
              No enquiries match your current filters
            </p>
            <p className="text-sm text-on-surface-variant">
              Try clearing your search or submit a new project via the Project
              Builder.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-low border-b border-outline-variant/25 text-[10px] font-extrabold uppercase tracking-[0.18em] text-outline">
                  <th className="py-4 px-5">Client Name</th>
                  <th className="py-4 px-5">Project Name</th>
                  <th className="py-4 px-5">Category</th>
                  <th className="py-4 px-5">Budget</th>
                  <th className="py-4 px-5">Submission Date</th>
                  <th className="py-4 px-5">Current Status</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-sm">
                {enquiries.map((item) => {
                  const dateLabel = new Date(item.createdAt).toLocaleDateString(
                    'en-IN',
                    {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    }
                  );
                  const isRowUpdating = updatingId === item._id;

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-surface-low/60 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <p className="font-bold text-on-surface">
                          {item.clientName}
                        </p>
                        <p className="text-xs text-outline">
                          {item.companyName || item.email}
                        </p>
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-on-surface">
                          {item.projectName}
                        </p>
                        <p className="text-xs text-outline">{item.timeline}</p>
                      </td>
                      <td className="py-4 px-5">
                        <span className="inline-block bg-surface-container text-on-surface-variant text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                          {item.projectCategory}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-semibold text-on-surface whitespace-nowrap">
                        {item.budget}
                      </td>
                      <td className="py-4 px-5 text-xs font-medium text-on-surface-variant whitespace-nowrap">
                        {dateLabel}
                      </td>
                      <td className="py-4 px-5">
                        <select
                          aria-label={`Status for ${item.projectName}`}
                          value={item.status}
                          disabled={isRowUpdating}
                          onChange={(e) =>
                            handleStatusChange(item._id, e.target.value)
                          }
                          className={`text-xs font-bold px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none ${
                            STATUS_BADGE_STYLES[item.status] ||
                            'bg-surface-container text-on-surface'
                          }`}
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white text-on-surface"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleViewDetails(item._id)}
                            title="View enquiry details"
                            aria-label={`View ${item.projectName}`}
                            className="p-2 rounded-full bg-surface-low hover:bg-primary-fixed/50 text-primary transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            title="Delete enquiry"
                            aria-label={`Delete ${item.projectName}`}
                            className="p-2 rounded-full bg-surface-low hover:bg-error/15 text-error transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        onStatusChange={handleStatusChange}
        onDeleteRequest={(item) => setDeleteTarget(item)}
        isUpdating={Boolean(selectedEnquiry && updatingId === selectedEnquiry._id)}
      />

      <DeleteConfirmModal
        enquiry={deleteTarget}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
