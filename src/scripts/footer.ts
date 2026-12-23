export function initFooter(): void {
  const form = document.querySelector<HTMLFormElement>('#footer .foot-form');
  const message = form?.querySelector<HTMLElement>('.foot-form__msg');
  if (!form || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const field = form.elements.namedItem('email') as HTMLInputElement | null;
    if (!field) return;
    if (!field.checkValidity()) {
      message.textContent = message.dataset.invalid ?? '';
      field.focus();
      return;
    }
    message.textContent = message.dataset.done ?? '';
    form.reset();
  });
}
