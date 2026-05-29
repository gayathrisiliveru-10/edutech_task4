
import "./App.css";

import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Counter from "./components/Counter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="container">
      <Header />

      <h2>Student Information</h2>

      <StudentCard
        name="Gayathri"
        course="Computer Science"
        year="4th Year"
      />

      <StudentCard
        name="Rahul"
        course="Artificial Intelligence"
        year="3rd Year"
      />

      <Counter />

      <Footer />
    </div>
  );
}

export default App;