import logo from './logo.svg';
import './App.css';

function App() {
  let greetingStyle = {"color":"red"};
  let greeting = "Hello World";
  return (
    <div>
    <h1 style={greetingStyle}>{greeting}</h1>
    </div>
  );
}
export default App;
