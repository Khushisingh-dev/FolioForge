import React from "react";
import TemplateOne from "../templates/TemplateOne";
import "./PreviewPane.css";

export default function PreviewPane({ selectedTemplate = "template1" }) {
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "template1":
        return <TemplateOne />;
      default:
        return <TemplateOne />;
    }
  };

  return (
    <div className="preview-pane">
      {renderTemplate()}
    </div>
  );
}
