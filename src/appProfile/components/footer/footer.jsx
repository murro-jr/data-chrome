import './footer.css';

import {useContextSelector} from 'use-context-selector';

import {VIEW_ACCOUNT, VIEW_EMAIL_COMPOSER, VIEW_INSIGHTS, VIEW_PEOPLE, VIEW_PROFILE} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';

export function Footer() {
  const view = useContextSelector(Context, (c) => c.view);
  const setView = useContextSelector(Context, (c) => c.setView);
  const showEmailOptions = useContextSelector(Context, (c) => c.showEmailOptions);
  const setShowEmailOptions = useContextSelector(Context, (c) => c.setShowEmailOptions);

  const handleProfileClick = () => view !== VIEW_PROFILE && setView(VIEW_PROFILE);
  const handlePeopleClick = () => view !== VIEW_PEOPLE && setView(VIEW_PEOPLE);
  const handleInsightsClick = () => view !== VIEW_INSIGHTS && setView(VIEW_INSIGHTS);
  const handleMoreClick = () => {
    if (view === VIEW_EMAIL_COMPOSER) {
      setShowEmailOptions(!showEmailOptions);
    } else {
      return view !== VIEW_ACCOUNT && setView(VIEW_ACCOUNT);
    }
  };

  return (
    <div className={'footer-wrapper'}>
      <div className={'footer-buttons'}>
        <div className={`footer-btn ${view === VIEW_PROFILE ? 'footer-btn-enabled' : ''}`} onClick={handleProfileClick}>
          <img
            alt={'btn-profile'}
            className={'footer-btn-icon'}
            src={`/images/icons/profile${view === VIEW_PROFILE ? '-blue' : ''}.svg`}
          />
          Profile
        </div>
        <div className={`footer-btn ${view === VIEW_PEOPLE ? 'footer-btn-enabled' : ''}`} onClick={handlePeopleClick}>
          <img
            alt={'btn-ppl'}
            className={'footer-btn-icon'}
            src={`/images/icons/people${view === VIEW_PEOPLE ? '-blue' : ''}.svg`}
          />
          People
        </div>
        <div
          className={`footer-btn ${view === VIEW_INSIGHTS ? 'footer-btn-enabled' : ''}`}
          onClick={handleInsightsClick}
        >
          <img
            alt={'btn-insights'}
            className={'footer-btn-icon'}
            src={`/images/icons/insights${view === VIEW_INSIGHTS ? '-blue' : ''}.svg`}
          />
          Insights
        </div>
        <div className={`footer-btn ${view === VIEW_ACCOUNT ? 'footer-btn-enabled' : ''}`} onClick={handleMoreClick}>
          <img alt={'btn-account'} className={'footer-btn-icon'} src={`/images/icons/more-button.svg`} />
          More
        </div>
      </div>
    </div>
  );
}
