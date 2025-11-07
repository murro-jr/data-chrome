import './financials.css';

import PropTypes from 'prop-types';
import {useContextSelector} from 'use-context-selector';

import {Context} from '../../ContextWrapper.js';
import {checkComponentVisibility} from '../../util/helpers.js';
import {ProfileDataRow} from './profileDataRow.jsx';

export function Financials({company}) {
  const {cspCategory, fundingStatus, legalEntities} = company;
  const popupActive = useContextSelector(Context, (c) => c.popupActive);

  if (!checkComponentVisibility(cspCategory, fundingStatus, legalEntities)) {
    return null;
  }

  const ending = legalEntities?.length === 1 ? 'Entity' : 'Entities';

  return (
    <div className={`financials-container ${popupActive && 'popup-active'}`}>
      <p className={'financials-title'}>Financials</p>
      <div className={'financials-details-list'}>
        <ProfileDataRow title={'Spending Power:'} text={cspCategory} />
        <ProfileDataRow title={'Funding Status:'} text={fundingStatus} />

        {Boolean(legalEntities?.length) && (
          <div className={'legal-entities-block'}>
            <div className={'legal-entities-block-title'}>
              {legalEntities.length} Associated Legal {ending}
            </div>

            {legalEntities
              ?.filter((i, j) => j < 3)
              .map(({entityName, registrationCountry}, j) => (
                <div className={'legal-entity-item'} key={j}>
                  <div className={'legal-entity-name'}>{entityName}</div>
                  <div className={'registration-country'}>{registrationCountry}</div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

Financials.propTypes = {
  company: PropTypes.object.isRequired,
};
