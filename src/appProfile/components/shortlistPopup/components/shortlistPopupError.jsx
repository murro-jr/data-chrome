import './shortlistPopupError.css';

import PropTypes from 'prop-types';

import {Error} from '../../../../common/components/error/error.jsx';
import {Popup} from '../../popup/popup.jsx';

export function ShortlistPopupError({error, errorStatusCode, handleClose}) {
  return (
    <Popup
      title={'Add to Shortlist'}
      handleClose={handleClose}
      leftBtnTitle={'Close'}
      leftBtnClassName={'shortlist-cancel'}
      handleLeftBtnClick={handleClose}
    >
      <Error shown>
        <p>Error occurred!</p>
        <p>Status code: {errorStatusCode}</p>
        <p>Error message: {error}</p>
      </Error>
    </Popup>
  );
}

ShortlistPopupError.propTypes = {
  error: PropTypes.string.isRequired,
  errorStatusCode: PropTypes.number.isRequired,

  handleClose: PropTypes.func.isRequired,
};
