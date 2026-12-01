import { Title } from "@solidjs/meta";
import { paths, Router } from "./router";
import "./assets/global.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          <nav>
            <a href={paths()}>Home</a>
            <a href={paths.users()}>Users</a>
          </nav>
          {props.children}
        </>
      )}
    </Router>
  );
}
