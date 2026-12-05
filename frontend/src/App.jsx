import { useState } from "react";

import Button from "./components/ui/Button"
import Input from "./components/ui/Input.jsx";

import iconUrl from "./assets/clip_icon.svg"
import Container from "./components/ui/Container.jsx";
import Navbar from "./components/layout/Navbar.jsx";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Navbar isLogged={false} page="register" />
      <Container bgColor="sea">
        <Button
          label=""
          bgColor="dark"
          icon={iconUrl}
          className="p-5"
          onClick={() => {console.log(count); setCount((prev) => prev + 1); setCount((prev) => prev + 1);}}
        />
        <Input placeholder="test"/>

      </Container>
    </>
  )
}