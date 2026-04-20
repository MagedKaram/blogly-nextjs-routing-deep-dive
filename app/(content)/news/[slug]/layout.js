import React from "react";

export default function ModalLayout({ children, modal }) {
  return (
    <>
      {modal}
      {children}
    </>
  );
}
