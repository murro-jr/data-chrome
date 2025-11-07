import PropTypes from 'prop-types';

import {Error} from '../../../../common/components/error/error.jsx';
import {Popup} from '../../popup/popup.jsx';

export function ExportPopupError({error, handleClose}) {
  return (
    <Popup title={'Export Results'} handleClose={handleClose} leftBtnTitle={'Close'} handleLeftBtnClick={handleClose}>
      <Error shown>
        Error occurred! Please, try again later, or contact us.
        <br />
        Code: {error}
      </Error>
    </Popup>
  );
}

ExportPopupError.propTypes = {
  error: PropTypes.string.isRequired,

  handleClose: PropTypes.func.isRequired,
};
