import './error.css';

import PropTypes from 'prop-types';

export function Error({text, shown, children}) {
  return shown ? (
    <div className={'error'}>
      {text}
      {children}
    </div>
  ) : null;
}

Error.propTypes = {
  shown: PropTypes.bool.isRequired,
  text: PropTypes.string,
};
