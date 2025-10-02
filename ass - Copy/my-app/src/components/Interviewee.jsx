import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCandidate, updateCandidate } from "../redux/candidateSlice";
import { Button, Form } from "react-bootstrap";
import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";
import { questions, getTimerForLevel } from "../utils/generateQuestions";
import WelcomeBackModal from "./WelcomBackModal";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

function Interviewee() {
  const candidates = useSelector((state) => state.candidates.list);
  const dispatch = useDispatch();

  // State
  const [file, setFile] = useState(null);
  const [currentCandidate, setCurrentCandidate] = useState(null);
  const [fieldValue, setFieldValue] = useState("");
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [timer, setTimer] = useState(0);
  const [readyToStart, setReadyToStart] = useState(false);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [score, setScore] = useState(0);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  // Restore candidate on page reload
  useEffect(() => {
    if (candidates.length > 0) {
      const lastCandidate = candidates[candidates.length - 1];
      setCurrentCandidate(lastCandidate);
      setCurrentQIndex(lastCandidate.currentQuestion || 0);
      setScore(lastCandidate.score || 0);

      if (lastCandidate.status === "completed") {
        setInterviewComplete(true);
      } else {
        setResumeUploaded(true);
        if (!lastCandidate.interviewStarted) {
          setShowWelcomeBack(true);
        } else {
          setReadyToStart(true);
        }
      }
    }
  }, [candidates]);

  // File change
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      if (candidates.length > 0) {
        // Show Welcome Back modal if previous candidate exists
        const lastCandidate = candidates[candidates.length - 1];
        setCurrentCandidate(lastCandidate);
        setShowWelcomeBack(true);
      }
    }
  };

  // Welcome Back Modal handlers
  const handleResume = () => {
    if (currentCandidate) {
      dispatch(
        updateCandidate({
          id: currentCandidate.id,
          data: { interviewStarted: true },
        })
      );
      setResumeUploaded(true);
    }
    setShowWelcomeBack(false);
    setReadyToStart(true);
  };

  const handleStartNew = () => {
    setShowWelcomeBack(false);
    setCurrentCandidate(null);
    setCurrentQIndex(0);
    setScore(0);
    setReadyToStart(false);
    setResumeUploaded(false);
    setInterviewComplete(false);

    if (file) {
      handleUpload();
    }
  };

  // Extract Name/Email/Phone
  const extractDetails = (text) => {
    let name = "", email = "", phone = "";
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/);
    if (emailMatch) email = emailMatch[0];
    const phoneMatch = text.match(/(\+?\d{1,4}[\s-]?)?(\(?\d{3}\)?[\s-]?)?\d{3}[\s-]?\d{4}/);
    if (phoneMatch) phone = phoneMatch[0];
    const lines = text.split("\n");
    for (let line of lines) {
      const cleaned = line.trim();
      if (cleaned && /^[A-Za-z ]+$/.test(cleaned) && cleaned.length > 2) {
        name = cleaned;
        break;
      }
    }
    return { name, email, phone };
  };

  // Upload resume
  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    let text = "";
    const fileName = file.name.toLowerCase();

    try {
      if (file.type === "application/pdf" || fileName.endsWith(".pdf")) {
        const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item) => item.str).join(" ") + "\n";
        }
      } else if (
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        fileName.endsWith(".docx")
      ) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else return alert("Invalid file type. Only PDF or DOCX allowed.");

      const { name, email, phone } = extractDetails(text);

      dispatch(
        addCandidate({
          resumeText: text,
          name: name || "",
          email: email || "",
          phone: phone || "",
          chat: [],
          currentQuestion: 0,
          score: 0,
          summary: "",
          status: "pending",
          interviewStarted: false,
        })
      );

      setResumeUploaded(true);
      setFile(null);
    } catch (err) {
      console.error("Error reading file:", err);
      alert("Failed to read file. Make sure it is a valid PDF or DOCX.");
    }
  };

  // Submit missing field
  const handleMissingFieldSubmit = (field) => {
    if (!fieldValue) return;
    dispatch(
      updateCandidate({
        id: currentCandidate.id,
        data: { [field]: fieldValue },
      })
    );
    setFieldValue("");
  };

  // Start interview
  const handleStartInterview = () => {
    if (currentCandidate) {
      dispatch(
        updateCandidate({
          id: currentCandidate.id,
          data: { interviewStarted: true },
        })
      );
    }
    setReadyToStart(true);
  };

  // Submit answer
  const handleSubmitAnswer = () => {
    if (!currentCandidate) return;

    const currentQ = questions[currentQIndex];
    const isCorrect = answer === currentQ.correctAnswer;

    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);

    const updatedChat = [...(currentCandidate.chat || []), { question: currentQ.text, answer, correct: isCorrect }];
    const isLastQuestion = currentQIndex + 1 === questions.length;

    let updateData = { chat: updatedChat, currentQuestion: currentQIndex + 1, score: newScore };

    if (isLastQuestion) {
      updateData = { ...updateData, status: "completed", summary: "AI summary not available (offline)" };
      setInterviewComplete(true);
    }

    dispatch(updateCandidate({ id: currentCandidate.id, data: updateData }));
    setAnswer("");
    setCurrentQIndex((prev) => prev + 1);
  };

  // Timer
  useEffect(() => {
    if (readyToStart && currentCandidate && currentQIndex < questions.length) {
      setTimer(getTimerForLevel(questions[currentQIndex].level));
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            handleSubmitAnswer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentQIndex, currentCandidate, readyToStart]);

  // Missing field prompts
  const missingFieldsPrompt = currentCandidate
    ? ["name", "email", "phone"].filter((f) => !currentCandidate[f]).map((field) => (
        <div key={field} className="p-3">
          <h5>Please provide your <strong>{field}</strong>:</h5>
          <Form.Control type="text" value={fieldValue} onChange={(e) => setFieldValue(e.target.value)} placeholder={`Enter ${field}`} />
          <Button className="mt-2" onClick={() => handleMissingFieldSubmit(field)}>Submit</Button>
        </div>
      ))
    : null;

  const canStartInterview = currentCandidate && currentCandidate.name && currentCandidate.email && currentCandidate.phone;

  return (
    <>
      {/* Welcome Back Modal */}
      <WelcomeBackModal
        show={showWelcomeBack}
        candidateName={currentCandidate?.name}
        onResume={handleResume}
        onStartNew={handleStartNew}
        onClose={() => setShowWelcomeBack(false)}
      />

      <div className="p-3">
        <h5>Upload your resume to start</h5>
        <Form.Group className="mb-3">
          <Form.Control type="file" accept=".pdf,.docx" onChange={handleFileChange} disabled={resumeUploaded} />
        </Form.Group>
        <Button className="mb-3" onClick={handleUpload} disabled={!file || resumeUploaded}>Upload Resume</Button>

        {missingFieldsPrompt}

        {canStartInterview && !readyToStart && !interviewComplete && (
          <Button className="mb-3" onClick={handleStartInterview}>Start Interview</Button>
        )}

        {readyToStart && currentCandidate && currentQIndex < questions.length && !interviewComplete && (
          <div className="mt-3">
            <p><strong>Question {currentQIndex + 1} ({questions[currentQIndex].level})</strong></p>
            <p>{questions[currentQIndex].text}</p>
            <p>Time left: {timer}s</p>

            {questions[currentQIndex].options.map((opt, idx) => (
              <Form.Check key={idx} type="radio" name="answer" label={opt} checked={answer === opt} onChange={() => setAnswer(opt)} />
            ))}

            <Button className="mt-2" onClick={handleSubmitAnswer} disabled={!answer}>Submit Answer</Button>
          </div>
        )}

        {interviewComplete && (
          <div className="mt-3">
            <h5>Interview Complete!</h5>
            <p>Final Score: {score} / {questions.length}</p>
            <p><strong>AI Summary:</strong> AI summary not available (offline)</p>
          </div>
        )}
      </div>
    </>
  );
}

export default Interviewee;


