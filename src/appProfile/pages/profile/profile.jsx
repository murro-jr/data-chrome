import './profile.css';

import {useContextSelector} from 'use-context-selector';

import {CompanyHeader} from '../../components/companyHeader/companyHeader.jsx';
import {CompanyDetails} from '../../components/profile/companyDetails.jsx';
import {Financials} from '../../components/profile/financials.jsx';
import {KeyDecisionMakers} from '../../components/profile/keyDecisionMakers.jsx';
import {VIEW_PROFILE} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';

export function Profile() {
  const company = useContextSelector(Context, (c) => c.company);
  return (
    <div>
      <CompanyHeader company={company} view={VIEW_PROFILE} />
      <div className="profile-content">
        <KeyDecisionMakers company={company} />
        <CompanyDetails company={company} />
        <Financials company={company} />
      </div>
    </div>
  );
}
