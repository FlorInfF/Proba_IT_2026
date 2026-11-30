import Button from "./components/ui/Button"
import iconUrl from "./assets/filter.svg"
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Button
        label="test"
        size="big"
        icon={iconUrl}
        onClick={() => {console.log(count); setCount((prev) => prev + 1); setCount((prev) => prev + 1);}}
      />
    </>
  )
}