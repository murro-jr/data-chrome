import './checkbox.css';

import {CheckBox} from '@mui/icons-material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import PropTypes from 'prop-types';

export function Checkbox({checked, handleToggle}) {
  const checkedStyles = {
    fontSize: 26,
    '& .MuiSvgIcon-root': {
      color: 'white', // Color of the check icon
    },
  };

  return (
    <div onClick={handleToggle}>
      {checked ? <CheckBox sx={checkedStyles} /> : <CheckBoxOutlineBlankIcon sx={{fontSize: 26}} />}
    </div>
  );
}

Checkbox.propTypes = {
  checked: PropTypes.bool.isRequired,
  handleToggle: PropTypes.func.isRequired,
};
