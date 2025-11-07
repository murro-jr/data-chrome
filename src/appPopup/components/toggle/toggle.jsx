import './toggle.css';

import PropTypes from 'prop-types';

export function Toggle({checked, toggle}) {
  return (
    <div className={`toggle_container ${checked ? 'checked' : ''}`} onClick={toggle}>
      <div className={'toggle_item'}></div>
    </div>
  );
}

Toggle.propTypes = {
  checked: PropTypes.bool.isRequired,
  toggle: PropTypes.func.isRequired,
  scale: PropTypes.number,
};
