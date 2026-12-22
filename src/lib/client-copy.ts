import type { Dictionary } from "./dictionaries/types";

/* O que vai para um componente do navegador também vai escrito no HTML. Por isso
   cada um recebe só os textos que usa, e não o dicionário inteiro. */

export function headerProps({ lang, nav, person, ui }: Dictionary) {
  const { back, copyEmail, emailCopied, mainNav, resume, switchLang, switchLangLabel, toggleTheme } =
    ui;
  return {
    lang,
    nav,
    email: person.email,
    cv: person.cv,
    ui: {
      back,
      copyEmail,
      emailCopied,
      mainNav,
      resume,
      switchLang,
      switchLangLabel,
      toggleTheme,
    },
  };
}

export function formCopy({
  openForm,
  formName,
  formEmail,
  formMessage,
  formSend,
  formSending,
  formSent,
  formError,
  formNoConfig,
}: Dictionary["ui"]) {
  return {
    openForm,
    formName,
    formEmail,
    formMessage,
    formSend,
    formSending,
    formSent,
    formError,
    formNoConfig,
  };
}
