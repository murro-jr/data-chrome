import './personItem.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Button} from '../../../common/components/button/button.jsx';
import {checkIsAccountFree} from '../../lib/user.js';
import {Checkbox} from '../checkbox/checkbox.jsx';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {EmailModal} from '../emailModal/emailModal.jsx';
import {BookmarkFill, FileCheckFill, MailCheckFill} from '@thesgpgridapp/grid-icons';

export function PersonItem({
  accountType,
  person,
  credit,
  creditMonthly,
  selected,
  setSelected,
  handleViewEmail,
  sendEmail,
}) {
  const {id, fullName, jobTitle, jobFunction, countryName, validity, workEmail, saved, exported, emailed} = person;
  const [checked, setChecked] = useState(selected.includes(id));
  const [validated, setValidated] = useState(validity === 'VALIDATED');
  const [emailBtnEnabled, setEmailBtnEnabled] = useState(
    !!workEmail?.length &&
      (credit > 0 ||
        credit === INFINITY_CREDITS ||
        creditMonthly === INFINITY_CREDITS ||
        creditMonthly === 0 ||
        workEmail !== '***'),
  );
  const [useBlur, setUseBlur] = useState(checkIsAccountFree(accountType));
  const [emailPopup, setEmailPopup] = useState(false);

  useEffect(() => {
    setValidated(validity === 'VALIDATED');
  }, [validity]);

  useEffect(() => {
    setChecked(selected.includes(id));
  }, [selected]);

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

  useEffect(() => {
    setUseBlur(checkIsAccountFree(accountType));
  }, [accountType]);

  const handleToggle = () => {
    const newSelected = new Set(selected);

    if (checked) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }

    setSelected([...newSelected]);
  };

  const handleViewEmailClick = async () => {
    await handleViewEmail(id);
  };

  const handleOpenEmailClick = async () => {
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

  const getEmailClassName = () => {
    if (saved && exported && emailed) {
      return 'person-item-email-short';
    } else if (saved || exported || emailed) {
      return 'person-item-email-medium';
    } else return null;
  };

  return (
    <div className={'person-item-wrapper'}>
      <div>
        <Checkbox handleToggle={handleToggle} checked={checked} />
      </div>

      <div className={'person-item-info-block'}>
        <div className={`person-item-name`}>{fullName}</div>
        <div className={'person-item-job-title person-item-info-small'}>{jobTitle}</div>
        <div className={`person-item-info-small `}>
          {jobFunction} | {countryName}
        </div>
        <div className={'person-item-email-block'}>
          <div className={'person-item-email-primary'}>
            {Boolean(workEmail) && (
              <>
                {!!validated && <img src="/images/icons/validated.svg" />}
                <img
                  src="/images/icons/email-small.svg"
                  onClick={!!emailBtnEnabled ? handleOpenEmailClick : () => ''}
                />
                {workEmail !== '***' ? (
                  <div className={`person-item-work-email ${getEmailClassName()}`}>
                    {workEmail}
                  </div>
                ) : (
                  <Button
                    enabled={emailBtnEnabled}
                    text={'View email'}
                    className={'person-item-email-btn'}
                    disabledClassName={'person-item-email-btn-disabled'}
                    onClick={handleViewEmailClick}
                  />
                )}
              </>
            )}
          </div>
          <div className={'person-item-tooltips-block'}>
            {saved && <BookmarkFill width={16} height={16} viewBox={'0 0 20 20'} color={'#000'} />}
            {exported && <FileCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#000'} />}
            {emailed && <MailCheckFill width={16} height={16} viewBox={'0 0 20 20'} color={'#000'} />}
          </div>
          <EmailModal isOpen={emailPopup} workEmail={workEmail} sendEmail={() => sendEmail(person)} />
        </div>
      </div>
    </div>
  );
}

PersonItem.propTypes = {
  accountType: PropTypes.string.isRequired,
  person: PropTypes.object.isRequired,
  selected: PropTypes.arrayOf(PropTypes.string).isRequired,
  setSelected: PropTypes.func.isRequired,
  handleViewEmail: PropTypes.func.isRequired,
  sendEmail: PropTypes.func.isRequired,
};
