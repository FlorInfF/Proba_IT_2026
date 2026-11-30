import Button from "./components/ui/Button"
import iconUrl from "./assets/react.svg"

export default function App() {
  return (
    <>
      <Button
        label="test"
        size="big"
        icon={iconUrl}
      />
    </>
  )
}