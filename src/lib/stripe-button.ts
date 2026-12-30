export type ButtonState = "idle" | "busy" | "done";

/** Changes the state of a StripeButton. All the motion lives in the CSS. */
export function setButtonState(button: HTMLElement, state: ButtonState) {
  button.dataset.state = state;
  for (const label of button.querySelectorAll<HTMLElement>("[data-for]")) {
    label.ariaHidden = String(label.dataset.for !== state);
  }
}
