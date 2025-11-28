import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/NavBar';
import api from '../services/api';

const Catalog = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        setLoading(true);
        const params = {};
        if (searchQuery) {
          params.search = searchQuery;
        }
        const response = await api.get('/opportunities', { params });
        setOpportunities(response.data.opportunities || response.data);
      } catch (err) {
        console.error('Failed to fetch opportunities:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, [searchQuery]);

  return (
    <>
      <Navbar />

      <div className="min-vh-100 bg-light pt-4">
        <div className="container py-4">
          <Link
            to="/"
            className="btn btn-link text-danger p-0 text-decoration-none d-flex align-items-center gap-1"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <h1 className="h3 fw-bold text-dark mt-4 mb-4">Opportunity Catalog</h1>

          {loading ? (
            <div className="text-center py-5">
              <p className="text-muted">Loading opportunities...</p>
            </div>
          ) : opportunities.length > 0 ? (
            <div className="row g-4">
              {opportunities.map((opp) => (
                <div key={opp._id} className="col-md-6">
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title fw-bold">{opp.title}</h5>
                        <span className={`badge bg-${opp.type === 'research' ? 'info' : opp.type === 'internship' ? 'warning' : 'success'}`}>
                          {opp.type}
                        </span>
                      </div>
                      <p className="card-text text-muted small mb-2">{opp.location}</p>
                      {opp.salary && (
                        <p className="card-text small mb-2">
                          <strong>${opp.salary}</strong> {opp.salaryType}
                        </p>
                      )}
                      <p className="card-text small mb-3">{opp.description?.substring(0, 100)}...</p>
                      <div className="d-flex gap-2">
                        <Link
                          to={`/opportunities/${opp._id}`}
                          className="btn btn-sm btn-danger"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="alert alert-info" role="alert">
              No opportunities found. Try adjusting your search.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Catalog;
