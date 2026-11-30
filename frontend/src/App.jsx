import Button from "./components/ui/Button"
import iconUrl from "./assets/clip_icon.svg"
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Button
        label=""
        bgColor="dark"
        icon={iconUrl}
        className="p-5"
        onClick={() => {console.log(count); setCount((prev) => prev + 1); setCount((prev) => prev + 1);}}
      />
    </>
  )
}