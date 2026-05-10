import React, { useState } from "react";

type Props = {};

const NameChange = (props: Props) => {
  const [name, setName] = useState("");
  const [headerName, setHeaderName] = useState("");
  const nameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const onClickButtonName = () => {
    setHeaderName(name);
  };
  return (
    <div className="input-group mb-3">
      <h1>Name: {headerName}</h1><br />
      
      <input
        type="text"
        className="form-control"
        placeholder="Recipient's username"
        aria-label="Recipient's username"
        aria-describedby="button-addon2"
        value={name}
        onChange={nameChange}
      />
      <button
        className="btn btn-outline-secondary"
        type="button"
        id="button-addon2"
        onClick={onClickButtonName}
      >
        Change
      </button>
    </div>
  );
};

export default NameChange;
