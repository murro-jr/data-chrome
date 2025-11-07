import './input.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

export function Input({value, placeholder, className, onChange, onKeyDown}) {
  const [innerValue, setInnerValue] = useState(value ?? '');
  useEffect(() => {
    if (value !== innerValue) {
      setInnerValue(value);
    }
  }, [value]);

  const handleChange = ({target: {value}}) => {
    setInnerValue(value);
    if (onChange) {
      onChange(value);
    }
  };
  const handleKeyDown = (e) => {
    e.stopPropagation();
    if (onKeyDown) {
      onKeyDown(e);
    }
  };

  return (
    <input
      className={`input ${className ?? ''}`}
      placeholder={placeholder ?? ''}
      value={innerValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
    />
  );
}

Input.propTypes = {
  disabled: PropTypes.bool,

  value: PropTypes.string,
  placeholder: PropTypes.string,
  className: PropTypes.string,

  onChange: PropTypes.func,
  onKeyDown: PropTypes.func,
};
