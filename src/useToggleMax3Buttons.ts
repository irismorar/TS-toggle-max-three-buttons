import { useCallback, useState } from "react";

export type ButtonState = {
  name: string;
  isActive: boolean;
};

type ButtonsState = ButtonState[];

export function useToggleMax3Buttons() {
  const [buttons, setButtons] = useState<ButtonsState>([
    {
      name: "A",
      isActive: false,
    },
    {
      name: "B",
      isActive: false,
    },
    {
      name: "C",
      isActive: false,
    },
    {
      name: "D",
      isActive: false,
    },
    {
      name: "E",
      isActive: false,
    },
    {
      name: "F",
      isActive: false,
    },
    {
      name: "G",
      isActive: false,
    },
  ]);

  const toggleButton = useCallback((index: number) => {
    const afterToggle = (prevButtons: ButtonsState) => {
      const numberOfActiveButtons = prevButtons.filter((button) => {
        return button.isActive === true;
      }).length;

      const isPressedButtonActive = prevButtons[index].isActive;

      if (isPressedButtonActive) {
        return prevButtons.map((button, currentIndex) => {
          if (currentIndex === index) {
            return { ...button, isActive: false };
          }
          return button;
        });
      }

      if (numberOfActiveButtons >= 3) {
        return prevButtons;
      }

      return prevButtons.map((button, currentIndex) => {
        if (currentIndex === index) {
          return { ...button, isActive: true };
        }
        return button;
      });
    };
    setButtons(afterToggle);
  }, []);

  return {
    buttons,
    toggleButton,
  };
}
