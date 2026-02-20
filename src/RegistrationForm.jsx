import { useState } from "react";

export default function RegistrationForm() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");


  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [ageError, setAgeError] = useState("");

  const [success, setSuccess] = useState(false);

  const validateName = (value) => {
    if (!value) return "Name is required";
    if (value.length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateEmail = (value) => {
    if (!value) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Invalid email format";
    return "";
  };

  const validateAge = (value) => {
    if (!value) return "Age is required";
    if (isNaN(value)) return "Age must be a number";
    if (Number(value) < 18) return "Must be at least 18";
    return "";
  };


  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    setNameError(validateName(value));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  const handleAgeChange = (e) => {
    const value = e.target.value;
    setAge(value);
    setAgeError(validateAge(value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const ageErr = validateAge(age);

    setNameError(nameErr);
    setEmailError(emailErr);
    setAgeError(ageErr);

    if (nameErr || emailErr || ageErr) {
      return;
    }

    setSuccess(true);


    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={handleNameChange}
      />
      {nameError && <p style={{ color: "red" }}>{nameError}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={handleEmailChange}
      />
      {emailError && <p style={{ color: "red" }}>{emailError}</p>}

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={handleAgeChange}
      />
      {ageError && <p style={{ color: "red" }}>{ageError}</p>}

      <button type="submit">Submit</button>

      {success && (
        <p style={{ color: "green" }}>
          Registration successful!
        </p>
      )}
    </form>
  );
}