import React, { useState, useEffect, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import StatsCards from './components/StatsCards';
import EmployeeTable from './components/EmployeeTable';
import EmployeeForm from './components/EmployeeForm';
import DeleteModal from './components/DeleteModal';
import { fetchEmployees, fetchStats, createEmployee, updateEmployee, deleteEmployee } from './api/employees';

const DEPARTMENTS = ['All', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Other'];

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');

  const loadData = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (department !== 'All') params.department = department;
      if (status !== 'All') params.status = status;

      const [empRes, statRes] = await Promise.all([fetchEmployees(params), fetchStats()]);
      setEmployees(empRes.data.data);
      setStats(statRes.data.data);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [search, department, status]);

  useEffect(() => {
    const timer = setTimeout(loadData, 300);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleAdd = () => { setEditEmployee(null); setShowForm(true); };
  const handleEdit = (emp) => { setEditEmployee(emp); setShowForm(true); };
  const handleDeleteTarget = (emp) => setDeleteTarget(emp);

  const handleFormSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (editEmployee) {
        await updateEmployee(editEmployee._id, data);
        toast.success('Employee updated!');
      } else {
        await createEmployee(data);
        toast.success('Employee added!');
      }
      setShowForm(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setFormLoading(true);
    try {
      await deleteEmployee(deleteTarget._id);
      toast.success('Employee deleted');
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      toast.error('Failed to delete');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toaster position="top-right" toastOptions={{
        style: { background: 'var(--surface2)', color: 'var(--text)', border: '1px solid var(--border)' }
      }} />

      {/* Header */}
      <header style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #6c63ff, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
          }}>👔</div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>EmpTrack</h1>
          <span style={{ color: 'var(--text2)', fontSize: 13 }}>Employee Management System</span>
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          ＋ Add Employee
        </button>
      </header>

      {/* Main Content */}
      <main style={{ padding: '32px', maxWidth: 1300, margin: '0 auto' }}>
        <StatsCards stats={stats} />

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            placeholder="🔍 Search by name, email, role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 280 }}
          />
          <select value={department} onChange={(e) => setDepartment(e.target.value)} style={{ width: 160 }}>
            {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: 130 }}>
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          {(search || department !== 'All' || status !== 'All') && (
            <button className="btn btn-secondary btn-sm" onClick={() => { setSearch(''); setDepartment('All'); setStatus('All'); }}>
              ✕ Clear
            </button>
          )}
          <span style={{ marginLeft: 'auto', color: 'var(--text2)', fontSize: 14 }}>
            {employees.length} employee{employees.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="spinner" />
        ) : (
          <EmployeeTable employees={employees} onEdit={handleEdit} onDelete={handleDeleteTarget} />
        )}
      </main>

      {showForm && (
        <EmployeeForm
          employee={editEmployee}
          onSubmit={handleFormSubmit}
          onClose={() => setShowForm(false)}
          loading={formLoading}
        />
      )}

      {deleteTarget && (
        <DeleteModal
          employee={deleteTarget}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
          loading={formLoading}
        />
      )}
    </div>
  );
}
