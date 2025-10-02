import React from "react";
import { Modal, Button } from "react-bootstrap";

const WelcomeBackModal = ({ show, candidateName, onResume, onStartNew, onClose }) => {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Welcome Back!</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>We found an unfinished interview for <strong>{candidateName}</strong>.</p>
        <p>Do you want to resume where you left off or start a new interview?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onStartNew}>
          Start New
        </Button>
        <Button variant="primary" onClick={onResume}>
          Resume
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default WelcomeBackModal;
