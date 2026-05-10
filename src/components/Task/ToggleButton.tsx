import { useState } from "react";

type Props = {};

const ToggleButton = ({}: Props) => {
  const [toggle, setToggle] = useState(false);
  const changeToggle = () => {
    setToggle((pre) => !pre);
  };

  return (
    <div className="form-check form-switch">
      <input
        className="form-check-input"
        type="checkbox"
        id="flexSwitchCheckDefault"
        onClick={changeToggle}
      />
      <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
        Toggle is : {toggle ? "ON" : "OFF"}
      </label>
    </div>
  );
};

export default ToggleButton;
