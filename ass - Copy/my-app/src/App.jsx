import { Container, Tab, Tabs } from 'react-bootstrap';
import Interviewee from './components/Interviewee';
import Interviewer from './components/Interviewer';
import './App.css';
function App() {
  return (
    <Container id='app' className="mt-4">
      <Tabs defaultActiveKey="interviewee" id="main-tabs">
        <Tab eventKey="interviewee" title="Interviewee">
          <Interviewee />
        </Tab>
        <Tab eventKey="interviewer" title="Interviewer">
          <Interviewer />
        </Tab>
      </Tabs>
    </Container>
  );
}

export default App;
