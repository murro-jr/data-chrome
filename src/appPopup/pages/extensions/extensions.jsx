import './extensions.css';

import {useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Extension} from '../../components/extension/extension.jsx';
import {VIEW_LOGIN, VIEW_MANAGE_EXCLUSIONS} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';
import {saveExtensionSettings} from '../../lib/user.js';

export function Extensions() {
  const setUser = useContextSelector(Context, (c) => c.setUser);
  const setView = useContextSelector(Context, (c) => c.setView);
  const extensionSettings = useContextSelector(Context, (c) => c.user.extensionSettings);

  if (!Boolean(extensionSettings)) {
    return setView(VIEW_LOGIN);
  }

  const [linkedinEnabled, setLinkedinEnabled] = useState(extensionSettings?.linkedinEnabled ?? false);
  const [otherEnabled, setOtherEnabled] = useState(extensionSettings?.otherEnabled ?? false);

  const toggleLinkedin = async () => {
    const newLinkedinEnabled = !linkedinEnabled;
    setLinkedinEnabled(newLinkedinEnabled);

    const user = await saveExtensionSettings({
      ...extensionSettings,
      linkedinEnabled: newLinkedinEnabled,
    });

    if (user) {
      setUser(user);
    }
  };

  const toggleOther = async () => {
    const newOtherEnabled = !otherEnabled;
    setOtherEnabled(newOtherEnabled);

    const user = await saveExtensionSettings({
      ...extensionSettings,
      otherEnabled: newOtherEnabled,
    });

    if (user) {
      setUser(user);
    }
  };

  const openManageExclusions = () => setView(VIEW_MANAGE_EXCLUSIONS);

  return (
    <div className={'extensions-wrapper'}>
      <a className="extensions-href" href={`https://sgpgrid.com/filter`} target={'_blank'} rel={'noreferrer'}>
        <div className="extensions-discovery">
          <div className="discovery-search">Search on Lead Discovery</div>
          <img alt={'discovery-icon'} className="discovery-icon" src="/images/icons/open-external.svg" />
        </div>
      </a>

      <div className={'extensions-block'}>
        <p className={'extensions-block-title'}>The Grid Extensions</p>
        <div className={'extensions-block-content'}>
          <div className={'extensions-block-list'}>
            <Extension
              img={'/images/icons/linkedin.svg'}
              title={'Linkedin'}
              checked={linkedinEnabled}
              handleToggle={toggleLinkedin}
            />
            <Extension
              img={'/images/icons/websites.svg'}
              title={'All websites'}
              subtitle={'Enable on companies website'}
              checked={otherEnabled}
              handleToggle={toggleOther}
            />
          </div>
        </div>
      </div>

      {otherEnabled && (
        <div className={'extensions-exclusion'} onClick={openManageExclusions}>
          <img alt={'settings-icon'} src="/images/icons/settings.svg" />
          <div className={'extensions-exclusion-label'}>Manage Exclusions</div>
        </div>
      )}
    </div>
  );
}
