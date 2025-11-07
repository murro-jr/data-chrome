import './copy2clipboard.css';
import PropTypes from 'prop-types';
import {useState} from 'react';

import {Button} from '../../../common/components/button/button.jsx';

export function Copy2clipboard({children, text, disabled}) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (disabled) {
      return;
    }

    navigator.clipboard.writeText(text);
    setClicked(true);

    setTimeout(() => setClicked(false), 3000);
  };

  return (
    <div className="copy-2-clipboard-wrapper" onClick={handleClick}>
      {children || <img src={'/images/icons/copy.svg'} alt={'copy'} />}
      {/* Tooltip "Copied!" */}
      {clicked && <div className="copied-text">Copied!</div>}
    </div>
  );
}

Copy2clipboard.propTypes = {
  text: PropTypes.string.isRequired,
  children: PropTypes.node,
  disabled: PropTypes.bool,
};
