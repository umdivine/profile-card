import divinePicture from "./assets/Divine.jpeg";
import ProfileCard from "./ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Profile Cards</h1>

      <ProfileCard
        name="Divine"
        age={21}
        picture={divinePicture}
      />

      <ProfileCard
        name="Alice"
        age={5}
        picture="https://i.pravatar.cc/150?img=2"
      />

      <ProfileCard
        name="John"
        age={35}
        picture="https://i.pravatar.cc/150?img=3"
      />
    </div>
  );
}

export default App;