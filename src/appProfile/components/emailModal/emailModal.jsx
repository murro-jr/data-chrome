'use client';

import PropTypes from 'prop-types';
import {useState} from 'react';

import './emailModal.css';

export function EmailModal({isOpen, workEmail, sendEmail}) {
  if (!isOpen) {
    return null;
  }

  const [copyClicked, setCopyClicked] = useState(false);
  const handleClick = () => {
    navigator.clipboard.writeText(workEmail);
    setCopyClicked(true);

    setTimeout(() => setCopyClicked(false), 3000);
  };

  return (
    <div className={'modal-email-popup'}>
      <div className={'modal-email-popup-header'}>Personnel</div>
      <div className={'modal-work-email'}>
        <img src={'/images/icons/checkbox-circle-fill.svg'} />
        <span>{workEmail}</span>
      </div>
      <div className={'modal-email-actions'}>
        <button
          className={`modal-copy ${copyClicked && 'copy-disabled'}`}
          onClick={!copyClicked ? handleClick : () => ''}
        >
          {copyClicked ? 'Copied' : 'Copy Email'}
        </button>
        <button className={'modal-send'} onClick={sendEmail}>
          Send Email
        </button>
      </div>
    </div>
  );
}

EmailModal.propTypes = {
  isOpen: PropTypes.bool,
  workEmail: PropTypes.string,
  sendEmail: PropTypes.func,
};
