import './button.css';

import PropTypes from 'prop-types';

export function Button({text, enabled = true, className, disabledClassName, onClick, children}) {
  const handleClick = (e) => {
    if (enabled && onClick) {
      onClick(e);
    }
  };

  return (
    <div
      className={`button-wrapper ${className} ${!enabled ? (!!disabledClassName ? disabledClassName : 'button-disabled') : ''}`}
      onClick={handleClick}
    >
      {text}
      {children}
    </div>
  );
}

Button.propTypes = {
  text: PropTypes.string,
  enabled: PropTypes.bool,
  className: PropTypes.string,

  onClick: PropTypes.func,
};
