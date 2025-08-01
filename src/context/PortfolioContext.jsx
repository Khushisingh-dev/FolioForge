import React, { createContext, useState } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState({
    name: "",
    subheading: "",
    description: "",
    profileImage: "",
    about: "",
    education: [{ institution: "", degree: "", year: "" }],
    skills: "",
    projects: [{ title: "", description: "", link: "" }],
    email: "",
    github: "",
    linkedin: "",
    instagram: "",
    resume: ""
  });

  // ✅ General field update (e.g. name, email, profileImage, etc.)
  const updateField = (field, value) => {
    setPortfolioData((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ Project methods
  const updateProject = (index, field, value) => {
    const updatedProjects = [...portfolioData.projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };
    setPortfolioData((prev) => ({
      ...prev,
      projects: updatedProjects,
    }));
  };

  const addProject = () => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", description: "", link: "" }],
    }));
  };

  // ✅ Education methods
  const updateEducation = (index, field, value) => {
    const updatedEducation = [...portfolioData.education];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value,
    };
    setPortfolioData((prev) => ({
      ...prev,
      education: updatedEducation,
    }));
  };

  const addEducation = () => {
    setPortfolioData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { institution: "", degree: "", year: "" },
      ],
    }));
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolioData,
        updateField,
        updateProject,
        addProject,
        updateEducation,
        addEducation,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
