import './extension.css';

import PropTypes from 'prop-types';

import {Toggle} from '../toggle/toggle.jsx';

export function Extension({img, title, subtitle = '', checked, handleToggle}) {
  return (
    <div className={'extension-container'}>
      <div className={'extension-icon-title'}>
        <img alt={'extension-icon'} className={'extension-icon'} src={img} />
        <div className={'extension-title-block'}>
          <div className={'extension-title'}>{title}</div>
          <div className={'extension-subtitle'}>{subtitle}</div>
        </div>
      </div>
      <Toggle className={'extension-toggle'} checked={checked} toggle={handleToggle} />
    </div>
  );
}

Extension.propTypes = {
  title: PropTypes.string.isRequired,
  checked: PropTypes.bool.isRequired,

  handleToggle: PropTypes.func.isRequired,

  subtitle: PropTypes.string,
};
