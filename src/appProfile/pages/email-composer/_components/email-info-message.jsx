import PropTypes from 'prop-types';

import './email-info-message.css';
import {useContextSelector} from 'use-context-selector';
import {Context} from '../../../ContextWrapper';
import {useEffect} from 'react';

export function EmailInfoMessage({messageState}) {
  const user = useContextSelector(Context, (c) => c.user);
  const {
    credit,
    creditMonthly,
    aiTokensUsed,
    aiTokensPlan,
    companyExportUsed,
    companyExportCount,
    contactExportUsed,
    contactExportCount,
  } = user;

  const companyExportRemaining = companyExportCount > 0 ? companyExportCount - companyExportUsed : -1;
  const contactExportRemaining = contactExportCount > 0 ? contactExportCount - contactExportUsed : -1;
  const aiTokensRemaining = aiTokensPlan > 0 ? aiTokensPlan - aiTokensUsed : -1;
  const creditsRemaining = creditMonthly > 0 ? credit : -1;

  return (
    <div className={'email-info-container'}>
      <img src="/images/icons/mail-check-fill.svg" />
      <div className={'email-info-title'}>
        {messageState === 'sent' ? 'Email has been sent successfully' : 'Email has been added to queue'}
      </div>
      <div className={'email-info-subtitle'}>Your remaining balance is:</div>
      <div className={'email-info-balance'}>
        <div className={'email-balance-header'}>Credit Balance</div>
        <div className={'email-balance-item'}>
          <span className={'email-balance-label'}>Monthly Key Personnel Emails</span>
          <span className={'email-balance-value'}>
            {creditsRemaining < 0 ? 'Unlimited' : `${credit}/${creditMonthly} left`}
          </span>
        </div>
        <div className={'email-balance-item'}>
          <span className={'email-balance-label'}>Monthly Company Export</span>
          <span className={'email-balance-value'}>
            {companyExportRemaining < 0 ? 'Unlimited' : `${companyExportRemaining}/${companyExportCount} left`}
          </span>
        </div>
        <div className={'email-balance-item'}>
          <span className={'email-balance-label'}>Monthly Key Personnel Export</span>
          <span className={'email-balance-value'}>
            {contactExportRemaining < 0 ? 'Unlimited' : `${contactExportRemaining}/${contactExportCount} left`}
          </span>
        </div>
        <div className={'email-balance-item'}>
          <span className={'email-balance-label'}>Monthly AI/LLM Tokens</span>
          <span className={'email-balance-value'}>
            {aiTokensRemaining < 0 ? 'Unlimited' : `${aiTokensRemaining}/${aiTokensPlan} left`}
          </span>
        </div>
      </div>
    </div>
  );
}

EmailInfoMessage.propTypes = {
  messageState: PropTypes.string,
};
