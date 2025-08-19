import React, { useState } from "react";
import { Badge } from "react-bootstrap";
import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("trips");
  const [currentPage, setCurrentPage] = useState(1);

  const tripsPerPage = 5;

  const trips = Array.from({ length: 20 }, (_, i) => {
    const statuses = ["Planned", "Ongoing", "Completed", "Cancelled"];
    const status = statuses[i % statuses.length];
    
    return {
      id: i + 1,
      title: `Trip to ${["Himalayas", "Sahara Desert", "Amazon Rainforest", "Great Barrier Reef"][i % 4]} - Day ${i + 1}`,
      status: status,
      startDate: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString(),
      distance: Math.floor(Math.random() * 5000) + 100
    };
  });

  const totalPages = Math.ceil(trips.length / tripsPerPage);
  const currentTrips = trips.slice(
    (currentPage - 1) * tripsPerPage,
    currentPage * tripsPerPage
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const getBadgeVariant = (status) => {
    switch (status) {
      case "Planned": return "info";
      case "Ongoing": return "warning";
      case "Completed": return "success";
      case "Cancelled": return "danger";
      default: return "secondary";
    }
  };

  const generatePageNumbers = () => {
    const pageNumbers = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  return (
    <div className="travel-dashboard">
      <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "☰" : "×"}
        </button>
        
        {!collapsed && <div className="sidebar-title">Travel Hub</div>}
        
        <ul>
          <li 
            onClick={() => setActivePage("trips")}
            className={activePage === "trips" ? "active" : ""}
          >
            <span className="nav-icon">🌍</span>
            {!collapsed && <span>Trips</span>}
          </li>
          <li 
            onClick={() => setActivePage("destinations")}
            className={activePage === "destinations" ? "active" : ""}
          >
            <span className="nav-icon">🏞️</span>
            {!collapsed && <span>Destinations</span>}
          </li>
        </ul>
      </div>

      <div className="main-content">
        {activePage === "trips" && (
          <div className="trips-section">
            <h1 className="page-title">My Trips</h1>
            <div className="trip-card">
              <div className="trip-header">
                <div className="trip-pic-container">
                  <img
                    src="https://images.unsplash.com/photo-kZat9Gzg5Uk?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"
                    alt="Oia village, Santorini"
                    className="trip-pic"
                  />
                  <div className="active-indicator"></div>
                </div>
              </div>
              
              <div className="trip-info">
                <div className="info-grid">
                  <div className="info-item">
                    <label>Traveler</label>
                    <p>Sanjida Amin Erin</p>
                  </div>
                  
                  <div className="info-item">
                    <label>Email</label>
                    <p>sanjida16@travel.com</p>
                  </div>
                  
                  <div className="info-item">
                    <label>Joined</label>
                    <p>July 10, 2025</p>
                  </div>
                  
                  <div className="info-item">
                    <label>Status</label>
                    <Badge bg="success" pill>✓ Active Explorer</Badge>
                  </div>
                </div>

                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">{trips.length}</div>
                    <div className="stat-label">Total Trips</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{trips.filter(t => t.status === 'Completed').length}</div>
                    <div className="stat-label">Completed</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{trips.filter(t => t.status === 'Ongoing').length}</div>
                    <div className="stat-label">Ongoing</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === "destinations" && (
          <div className="destinations-section">
            <div className="destinations-header">
              <h1 className="page-title">My Destinations</h1>
              <button className="btn btn-primary">
                + New Destination
              </button>
            </div>

            <div className="destinations-container">
              <div className="destinations-list">
                {currentTrips.map((trip) => (
                  <div key={trip.id} className="destination-item">
                    <div className="destination-content">
                      <h3 className="destination-title">{trip.title}</h3>
                      <div className="destination-meta">
                        <span>Start: {trip.startDate}</span>
                        <span>Distance: {trip.distance} km</span>
                      </div>
                    </div>
                    <div className="destination-actions">
                      <Badge
                        bg={getBadgeVariant(trip.status)}
                        pill
                      >
                        {trip.status}
                      </Badge>
                      <div className="action-buttons">
                        <button className="btn-icon edit-btn" title="Edit">✏️</button>
                        <button className="btn-icon delete-btn" title="Delete">🗑️</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pagination-container">
                <div className="pagination-info">
                  Showing {((currentPage - 1) * tripsPerPage) + 1} to {Math.min(currentPage * tripsPerPage, trips.length)} of {trips.length} trips
                </div>
                
                <div className="pagination-controls">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`}
                  >
                    Previous
                  </button>
                  
                  {generatePageNumbers().map((pageNum, idx) => (
                    <button
                      key={idx}
                      onClick={() => typeof pageNum === 'number' ? handlePageChange(pageNum) : null}
                      disabled={pageNum === '...'}
                      className={`pagination-btn ${
                        pageNum === currentPage ? 'active' : ''
                      } ${pageNum === '...' ? 'disabled' : ''}`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;