import './account.css';

import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';
import {openLink} from '../../../common/util/helpers.js';
import {AccountOptions} from '../../constants/accountType.js';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {Context} from '../../ContextWrapper.js';
import {calculateCompanyExports, calculatePeopleExports} from '../../lib/user.js';

export function Account() {
  const user = useContextSelector(Context, (c) => c.user);

  const {
    firstName,
    lastName,
    accountType,
    credit,
    creditMonthly,
    companyExportCount,
    companyExportUsed,
    contactExportCount,
    contactExportUsed,
  } = user;
  if (!Boolean(firstName)) {
    return null;
  }

  const [companyExports, setCompanyExports] = useState(
    calculateCompanyExports(accountType, companyExportCount, companyExportUsed),
  );
  const [peopleExports, setPeopleExports] = useState(
    calculatePeopleExports(accountType, contactExportCount, contactExportUsed),
  );

  useEffect(() => {
    setCompanyExports(calculateCompanyExports(accountType, companyExportCount, companyExportUsed));
  }, [companyExportUsed, companyExportCount]);

  useEffect(() => {
    setPeopleExports(calculatePeopleExports(accountType, contactExportCount, contactExportUsed));
  }, [contactExportUsed, contactExportCount]);

  return (
    <div className={'account-container'}>
      <div className={'account-header'}>
        <div className={'account-primary'}>
          <div className={'account-name'}>
            {firstName} {lastName}
          </div>
          <div className={'account-type'}>{AccountOptions[accountType]?.label}</div>
        </div>
        <img
          className={'account-overview'}
          src="/images/icons/account-overview.svg"
          onClick={() => openLink({href: `${CLIENT_URL}/account-overview`})}
        />
      </div>

      <div className={'account-block-list'}>
        <div className={'account-block'}>
          <p className={'account-block-title'}>Plan usage</p>
          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>Email credits</div>
            <div className={'account-block-row-value'}>
              {creditMonthly === INFINITY_CREDITS || credit === INFINITY_CREDITS
                ? 'Unlimited'
                : `${credit}/${creditMonthly} left`}
            </div>
          </div>

          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>Company exports</div>
            <div className={'account-block-row-value'}>
              {companyExports === INFINITY_CREDITS ? 'Unlimited' : `${companyExports}`}
            </div>
          </div>

          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>Personnel exports</div>
            <div className={'account-block-row-value'}>
              {peopleExports === INFINITY_CREDITS ? 'Unlimited' : `${peopleExports}`}
            </div>
          </div>
        </div>

        <div className={'account-block'}>
          <p className={'account-block-title'}>Quicklinks</p>
          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>
              <img src={'/images/icons/dashboard.svg'} />
              <div className="row-label">Dashboard</div>
            </div>
            <img
              className={'account-block-link'}
              src={'/images/icons/open-external.svg'}
              onClick={() => openLink({href: `${CLIENT_URL}/dashboard`})}
            />
          </div>

          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>
              <img src={'/images/icons/my-list.svg'} />
              <div className="row-label">My Lists</div>
            </div>
            <img
              className={'account-block-link'}
              src={'/images/icons/open-external.svg'}
              onClick={() => openLink({href: `${CLIENT_URL}/filter`})}
            />
          </div>

          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>
              <img src={'/images/icons/my-exports.svg'} />
              <div className="row-label">My Exports</div>
            </div>
            <img
              className={'account-block-link'}
              src={'/images/icons/open-external.svg'}
              onClick={() => openLink({href: `${CLIENT_URL}/export-history`})}
            />
          </div>

          <div className={'account-block-row'}>
            <div className={'account-block-row-cell'}>
              <img src={'/images/icons/discovery.svg'} />
              <div className="row-label">Discovery</div>
            </div>
            <img
              className={'account-block-link'}
              src={'/images/icons/open-external.svg'}
              onClick={() => openLink({href: `${CLIENT_URL}/filter`})}
            />
          </div>
        </div>

        <Button
          className={'account-get-help-btn'}
          text={'Get Help'}
          onClick={() => openLink({href: `${CLIENT_URL}/contact-us`})}
        >
          <img className={'account-open-external'} src="/images/icons/open-external-white.svg" />
        </Button>
      </div>
    </div>
  );
}
