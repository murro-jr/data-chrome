import {useContextSelector} from 'use-context-selector';
import {Button} from '../../../common/components/button/button';
import './onboarding.css';
import {VIEW_LOGIN} from '../../constants/views';
import {Context} from '../../ContextWrapper';

export function Onboarding() {
  const setView = useContextSelector(Context, (c) => c.setView);

  const finishOnboarding = () => {
    chrome.storage.local.set({gridOnboarding: 'true'}, () => {
      setView(VIEW_LOGIN);
    });
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-title">
        Pin <span>TheGrid</span> for easier and faster access
      </div>
      <div className="onboarding-step">
        <span>
          1. Click the <strong>puzzle icon</strong>
        </span>
        <img src="/images/onboarding/puzzle-icon.svg" />
      </div>
      <div className="onboarding-step">
        <span>
          2. Click the <strong>pin</strong>
        </span>
        <img src="/images/onboarding/click-pin.svg" />
      </div>
      <Button text={'All Set'} className={'onboarding-confirm'} onClick={finishOnboarding} />
    </div>
  );
}
