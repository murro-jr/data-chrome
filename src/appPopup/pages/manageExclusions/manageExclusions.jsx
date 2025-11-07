import './manageExclusions.css';

import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {Error} from '../../../common/components/error/error.jsx';
import {Input} from '../../../common/components/input/input.jsx';
import {RegExps} from '../../../common/constants/regExps.js';
import {VIEW_LOGIN} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';
import {saveExtensionSettings} from '../../lib/user.js';

export function ManageExclusions() {
  const setUser = useContextSelector(Context, (c) => c.setUser);
  const setView = useContextSelector(Context, (c) => c.setView);
  const extensionSettings = useContextSelector(Context, (c) => c.user.extensionSettings);

  if (!Boolean(extensionSettings)) {
    return setView(VIEW_LOGIN);
  }

  const {excludedSites} = extensionSettings ?? [];

  const [error, setError] = useState('');
  const [saveEnabled, setSaveEnabled] = useState(false);
  const [newExcludedSite, setNewExcludedSite] = useState('');
  const [innerExcludedSites, setInnerExcludedSites] = useState(excludedSites?.length ? excludedSites : []);

  useEffect(() => {
    setInnerExcludedSites(excludedSites?.length ? excludedSites : []);
  }, [excludedSites]);

  useEffect(() => {
    const innerSet = new Set(innerExcludedSites);
    const outerSet = new Set(excludedSites);

    for (const domain of innerSet) {
      if (!outerSet.has(domain)) {
        setSaveEnabled(true);
        return;
      }
    }

    for (const domain of outerSet) {
      if (!innerSet.has(domain)) {
        setSaveEnabled(true);
        return;
      }
    }

    setSaveEnabled(false);
  }, [innerExcludedSites]);

  const handleNewExcludedSiteChange = (value) => {
    setError('');
    setNewExcludedSite(value);
  };

  const handleNewExcludedSiteKeyDown = (e) => {
    setError('');
    if (e.keyCode !== 13) {
      return;
    }

    const excludedSite2add = newExcludedSite.trim();

    if (!excludedSite2add) {
      return;
    }
    if (!RegExps.DOMAIN.test(excludedSite2add)) {
      return setError(`Domain isn't valid`);
    }
    if (innerExcludedSites.includes(excludedSite2add)) {
      return setError(`Domain already added`);
    }

    const newDomainList = [...innerExcludedSites, newExcludedSite];
    setInnerExcludedSites(newDomainList);
    setNewExcludedSite('');
  };

  const handleRemoveExcludedSite = (domain) => {
    setError('');
    const domainSet = new Set(innerExcludedSites);
    domainSet.delete(domain);
    setInnerExcludedSites([...domainSet]);
  };

  const handleClearAll = async () => {
    setError('');
    setInnerExcludedSites([]);
  };

  const handleSaveExcludedSites = async () => {
    setError('');
    const user = await saveExtensionSettings({...extensionSettings, excludedSites: innerExcludedSites});
    if (user) {
      setUser(user);
    }
  };

  return (
    <div className={'manage-exclusions-container'}>
      <div className={'manage-exclusions-header'}>
        Exclude certain websites from displaying extension, but keep it active everywhere else. To enable the extension
        on site from this list, just remove them from the exclusions.
      </div>

      <div className={'manage-exclusion-search'}>
        <Input
          className={'enter-domain'}
          placeholder={'Enter domain'}
          value={newExcludedSite}
          onChange={handleNewExcludedSiteChange}
          onKeyDown={handleNewExcludedSiteKeyDown}
        />
      </div>
      <div className={'manage-exclusion-example'}>Eg: domain.com, domain.io, domain.net, etc.</div>
      <Error shown={Boolean(error)} text={error} />

      <div className={'manage-exclusion-list'}>
        {innerExcludedSites.map((i, j) => (
          <div key={j} className={'domain-item'} onClick={() => handleRemoveExcludedSite(i)}>
            <div className="domain-item-label">{i}</div>
            <img alt={'remove-domain-btn'} className={'remove-domain'} src="/images/icons/remove-domain.svg" />
          </div>
        ))}
      </div>

      <div className={'manage-exclusions-buttons'}>
        <Button
          className={'clear-all'}
          enabled={Boolean(innerExcludedSites?.length)}
          text={'Clear all'}
          onClick={handleClearAll}
        />
        <Button className={'save-exclusion'} enabled={saveEnabled} text={'Save'} onClick={handleSaveExcludedSites} />
      </div>
    </div>
  );
}
