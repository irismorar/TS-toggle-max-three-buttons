import type { ButtonState } from "./useToggleMax3Buttons";

type Props = {
  currentButton: ButtonState;
  onToggle: () => void;
};

export function Button({ currentButton, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      style={{
        backgroundColor: currentButton.isActive ? "yellow" : "#444",
        color: currentButton.isActive ? "#222" : "#aaa",
      }}
    >
      {currentButton.name}
    </button>
  );
}
