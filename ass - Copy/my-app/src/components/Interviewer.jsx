// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { Table, Modal, Button } from "react-bootstrap";

// function Interviewer() {
//   const candidates = useSelector((state) => state.candidates.list);
//   const [selectedCandidate, setSelectedCandidate] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const openCandidate = (candidate) => {
//     setSelectedCandidate(candidate);
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedCandidate(null);
//   };

//   // Sort candidates by score descending
//   const sortedCandidates = [...candidates].sort((a, b) => (b.score || 0) - (a.score || 0));

//   return (
//     <div className="p-3">
//       <h3>Interviewer Dashboard</h3>
//       <Table striped bordered hover responsive>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Score</th>
//             <th>Status</th>
//             <th>Summary</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sortedCandidates.map((c) => (
//             <tr key={c.id}>
//               <td>{c.name}</td>
//               <td>{c.email}</td>
//               <td>{c.phone}</td>
//               <td>{c.score || 0}</td>
//               <td>{c.status}</td>
//               <td>{c.summary || "-"}</td>
//               <td>
//                 <Button size="sm" onClick={() => openCandidate(c)}>
//                   View Chat
//                 </Button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>

//       {/* Candidate Chat Modal */}
//       <Modal show={showModal} onHide={closeModal} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>Candidate Chat</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedCandidate ? (
//             <>
//               <p>
//                 <strong>Name:</strong> {selectedCandidate.name} <br />
//                 <strong>Email:</strong> {selectedCandidate.email} <br />
//                 <strong>Phone:</strong> {selectedCandidate.phone} <br />
//                 <strong>Score:</strong> {selectedCandidate.score || 0} <br />
//                 <strong>Summary:</strong> {selectedCandidate.summary || "-"}
//               </p>
//               <hr />
//               <h5>Chat History:</h5>
//               {selectedCandidate.chat && selectedCandidate.chat.length > 0 ? (
//                 selectedCandidate.chat.map((item, idx) => (
//                   <div key={idx} className="mb-2">
//                     <p><strong>Q:</strong> {item.question}</p>
//                     <p><strong>A:</strong> {item.answer}</p>
//                     <p><strong>Correct:</strong> {item.correct ? "Yes" : "No"}</p>
//                     <hr />
//                   </div>
//                 ))
//               ) : (
//                 <p>No chat available</p>
//               )}
//             </>
//           ) : null}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button onClick={closeModal}>Close</Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }

// export default Interviewer;

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Table, Modal, Button, Form, Row, Col } from "react-bootstrap";

function Interviewer() {
  const candidates = useSelector((state) => state.candidates.list);

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Search / Sort / Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("score"); // default sort by score
  const [statusFilter, setStatusFilter] = useState("all");

  const openCandidate = (candidate) => {
    setSelectedCandidate(candidate);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCandidate(null);
  };

  // 🔍 Filter by search + status
  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ↕ Sort candidates
  const sortedCandidates = [...filteredCandidates].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "status") return a.status.localeCompare(b.status);
    if (sortBy === "score") return (b.score || 0) - (a.score || 0);
    return 0;
  });

  return (
    <div className="p-3">
      <h3>Interviewer Dashboard</h3>

      {/* Controls */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="score">Sort by Score</option>
            <option value="name">Sort by Name</option>
            <option value="status">Sort by Status</option>
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Candidate Table */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Score</th>
            <th>Status</th>
            <th>Summary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedCandidates.length > 0 ? (
            sortedCandidates.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.score || 0}</td>
                <td>{c.status}</td>
                <td>{c.summary || "-"}</td>
                <td>
                  <Button size="sm" onClick={() => openCandidate(c)}>
                    View Chat
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No candidates found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Candidate Chat Modal */}
      <Modal show={showModal} onHide={closeModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Candidate Chat</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedCandidate ? (
            <>
              <p>
                <strong>Name:</strong> {selectedCandidate.name} <br />
                <strong>Email:</strong> {selectedCandidate.email} <br />
                <strong>Phone:</strong> {selectedCandidate.phone} <br />
                <strong>Score:</strong> {selectedCandidate.score || 0} <br />
                <strong>Summary:</strong> {selectedCandidate.summary || "-"}
              </p>
              <hr />
              <h5>Chat History:</h5>
              {selectedCandidate.chat && selectedCandidate.chat.length > 0 ? (
                selectedCandidate.chat.map((item, idx) => (
                  <div key={idx} className="mb-2">
                    <p>
                      <strong>Q:</strong> {item.question}
                    </p>
                    <p>
                      <strong>A:</strong> {item.answer}
                    </p>
                    <p>
                      <strong>Correct:</strong>{" "}
                      {item.correct ? "Yes" : "No"}
                    </p>
                    <hr />
                  </div>
                ))
              ) : (
                <p>No chat available</p>
              )}
            </>
          ) : null}
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={closeModal}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Interviewer;
