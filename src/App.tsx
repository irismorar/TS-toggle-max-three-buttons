import "./App.css";
import { Button } from "./Button";
import { useToggleMax3Buttons } from "./useToggleMax3Buttons";

export default function App() {
  const { buttons, toggleButton } = useToggleMax3Buttons();
  return (
    <main>
      <h1>Toggle maximum 3 buttons</h1>
      <section>
        {buttons.map((button, index) => {
          return (
            <Button
              key={index}
              currentButton={button}
              onToggle={() => {
                toggleButton(index);
              }}
            />
          );
        })}
      </section>
    </main>
  );
}
