import './keyPersonItem.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {checkIsAccountFree} from '../../lib/user.js';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {EmailModal} from '../emailModal/emailModal.jsx';

export function KeyPersonItem({person, accountType, credit, creditMonthly, handleViewEmail, sendEmail}) {
  const {fullName, jobSeniority, id, workEmail, validity} = person;
  const [emailPopup, setEmailPopup] = useState(false);
  const [emailBtnEnabled, setEmailBtnEnabled] = useState(
    !!workEmail?.length &&
      (credit > 0 ||
        credit === INFINITY_CREDITS ||
        creditMonthly === INFINITY_CREDITS ||
        creditMonthly === 0 ||
        workEmail !== '***'),
  );
  const [useBlur, setUseBlur] = useState(checkIsAccountFree(accountType));
  const [highlighted, setHighlighted] = useState(false);
  const [validated, setValidated] = useState(validity === 'VALIDATED');
  const [copyClicked, setCopyClicked] = useState(false);

  useEffect(() => {
    setValidated(validity === 'VALIDATED');
  }, [validity]);

  useEffect(() => {
    setUseBlur(checkIsAccountFree(accountType));
  }, [accountType]);

  useEffect(() => {
    setEmailBtnEnabled(
      !!workEmail?.length &&
        (credit > 0 ||
          credit === INFINITY_CREDITS ||
          creditMonthly === INFINITY_CREDITS ||
          creditMonthly === 0 ||
          workEmail !== '***'),
    );
  }, [workEmail, credit]);

  const handleViewEmailClick = async () => {
    if (workEmail !== '***') {
      setEmailPopup(true);
    } else {
      await handleViewEmail(id);
      if (workEmail !== '***') {
        setEmailPopup(true);
      }
    }
    setTimeout(() => setEmailPopup(false), 5000);
  };

  const handleClick = () => {
    navigator.clipboard.writeText(workEmail);
    setCopyClicked(true);

    setTimeout(() => setCopyClicked(false), 3000);
  };

  return (
    <div className={'key-person-item-container'}>
      <div className={'key-person-item-info-block'}>
        <div className={`key-person-item-name ${useBlur ? 'key-person-item-blur' : ''}`}>{fullName}</div>
        <div className={`key-person-item-title ${useBlur ? 'key-person-item-blur' : ''}`}>{jobSeniority}</div>
      </div>
      {workEmail?.length ? (
        <div
          className={'key-person-item-email-popup-block'}
          onClick={!!emailBtnEnabled ? handleViewEmailClick : () => ''}
          onMouseEnter={() => setHighlighted(!!emailBtnEnabled)}
          onMouseLeave={() => setHighlighted(false)}
        >
          <div
            className={`key-person-item-email-block ${emailPopup || highlighted ? 'key-person-item-email-highlighted' : ''}`}
          >
            <img
              alt={'email-icon'}
              src={emailPopup || highlighted ? '/images/icons/email-2-blue.svg' : '/images/icons/email-2.svg'}
            />
          </div>
          <EmailModal isOpen={emailPopup} workEmail={workEmail} sendEmail={() => sendEmail(person)} />
        </div>
      ) : null}
    </div>
  );
}

KeyPersonItem.propTypes = {
  accountType: PropTypes.string.isRequired,
  person: PropTypes.object.isRequired,
  credit: PropTypes.number.isRequired,
  handleViewEmail: PropTypes.func.isRequired,
};
