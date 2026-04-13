function Greeting(props) {
  return <p>Hello, {props.user}!</p>;
}


function App() {
  return <Greeting user="Carlos" />;
}
