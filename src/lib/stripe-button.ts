export type ButtonState = "idle" | "busy" | "done";

/** Troca o estado de um StripeButton. O movimento fica todo no CSS. */
export function setButtonState(button: HTMLElement, state: ButtonState) {
  button.dataset.state = state;
  for (const label of button.querySelectorAll<HTMLElement>("[data-for]")) {
    label.ariaHidden = String(label.dataset.for !== state);
  }
}
