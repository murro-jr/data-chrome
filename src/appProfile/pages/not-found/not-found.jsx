import './not-found.css';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';

export function NotFound() {
  return (
    <div className={'not-found-wrapper'}>
      <img alt={'find-prospect-btn'} className={'find-prospect'} src="/images/icons/find-prospect.svg" />
      <div className={'not-found-title'}>We couldn't find data on this prospect</div>
      <div className={'not-found-text'}>Try to search for another prospect</div>
      <a href={`${CLIENT_URL}/filter`} target={'_blank'} rel={'noreferrer'}>
        <Button className={'search-prospect'} text={'Search for prospect'} />
      </a>
    </div>
  );
}
