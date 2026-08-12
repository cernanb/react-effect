import { useEffect, useRef, useState } from "react";

function Form() {
  const [ssn, setSSN] = useState("");
  const [dob, setDOB] = useState("");
  const dobInputRef = useRef(null);
  const addressInputRef = useRef(null);

  useEffect(() => {
    if (ssn.length === 9) {
      dobInputRef.current.focus();
    }
  }, [ssn]);

  useEffect(() => {
    if (dob.length === 8) {
      addressInputRef.current.focus();
    }
  }, [dob]);

  function handleInputFocus() {
    inputRef.current.focus();
  }

  function handleSSNChange(e) {
    setSSN(e.target.value);
  }
  function handleDobChange(e) {
    setDOB(e.target.value);
  }

  return (
    <div>
      <div>
        <label>Social Security Number</label>
        <input value={ssn} onChange={handleSSNChange} />
      </div>
      <div>
        <label>DOB</label>
        <input ref={dobInputRef} value={dob} onChange={handleDobChange} />
      </div>
      <div>
        <label>Address</label>
        <input ref={addressInputRef} />
      </div>
      <div>
        <button onClick={handleInputFocus}>Focus Input</button>
      </div>
    </div>
  );
}

export default Form;
