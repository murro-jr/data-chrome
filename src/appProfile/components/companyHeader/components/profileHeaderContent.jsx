import './profileHeaderContent.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {openLink} from '../../../../common/util/helpers.js';
import {Context} from '../../../ContextWrapper.js';
import {checkIsAccountFree} from '../../../lib/user.js';
import {formatLink} from '../../../util/helpers.js';
import {Prompt} from '../../prompt/prompt.jsx';
import {AccountType} from '../../../constants/accountType.js';
import {PromptedIcon} from './promptedIcon.jsx';
import {Copy2clipboard} from '../../copy2clipboard/copy2clipboard.jsx';
import {CheckboxCircleFill, GlobalLine, LinkedinBoxFill, MailLine, PhoneLine} from '@thesgpgridapp/grid-icons';

export function ProfileHeaderContent({company}) {
  const {email, contactNumber, companyWebsite, socialLinkedin, businessDescription} = company;
  const accountType = useContextSelector(Context, (c) => c.user?.accountType);
  const [useBlur, setUseBlur] = useState(checkIsAccountFree(accountType));

  useEffect(() => {
    setUseBlur(checkIsAccountFree(accountType));
  }, [accountType]);

  const handleLinkedinClick = () => openLink({href: socialLinkedin});
  const handleWebsiteClick = () => openLink({href: companyWebsite});
  const expandContent = () => {
    const content = document.getElementById('business-description');
    content.style.height = 'auto';
    content.style.overflow = 'visible';
    content.style.textOverflow = 'initial';
    content.style.webkitLineClamp = 'initial';

    const readMore = document.getElementById('read-more');
    readMore.style.display = 'none';

    const readLess = document.getElementById('read-less');
    readLess.style.display = 'inline';
  };

  const shrinkContent = () => {
    const content = document.getElementById('business-description');
    content.style.height = '30px';
    content.style.overflow = 'hidden';
    content.style.textOverflow = 'ellipsis';
    content.style.webkitLineClamp = '2';

    const readMore = document.getElementById('read-more');
    readMore.style.display = 'inline';

    const readLess = document.getElementById('read-less');
    readLess.style.display = 'none';
  };

  const upgradePlan = () => {
    if (!useBlur) {
      return;
    }

    openLink({href: `${process.env.REACT_APP_CLIENT_URL}/change-plan`});
  };

  return (
    <div className={'profile-header-content'}>
      <div className={'profile-header-content-wrapper'}>
        <div className={'profile-header-contact-block'}>
          {Boolean(socialLinkedin) && (
            <div className={'profile-header-contact profile-linkedin'} onClick={handleLinkedinClick}>
              <LinkedinBoxFill width={12} height={12} viewBox={'0 0 20 20'} color={'#10A6EA'} />
              <div className={'profile-header-label'}>Linkedin</div>
            </div>
          )}

          {Boolean(email) && (
            <Copy2clipboard text={email} disabled={useBlur}>
              <div className={'profile-header-contact'} onClick={upgradePlan}>
                <MailLine width={12} height={12} viewBox={'0 0 20 20'} color={'#26345E'} />
                <div className={'profile-header-label'}>{useBlur ? 'View Email' : email}</div>
                <CheckboxCircleFill width={12} height={12} viewBox={'0 0 15 15'} color={'#13976C'} />
              </div>
            </Copy2clipboard>
          )}

          {Boolean(contactNumber) && (
            <Copy2clipboard text={contactNumber} disabled={useBlur}>
              <div className={'profile-header-contact'} onClick={upgradePlan}>
                <PhoneLine width={12} height={12} viewBox={'0 0 20 20'} color={'#26345E'} />
                <div className={'profile-header-label'}>{useBlur ? 'View Phone' : contactNumber}</div>
                <CheckboxCircleFill width={12} height={12} viewBox={'0 0 15 15'} color={'#13976C'} />
              </div>
            </Copy2clipboard>
          )}

          {Boolean(companyWebsite) && (
            <div className={'profile-header-contact'} onClick={handleWebsiteClick}>
              <GlobalLine width={12} height={12} viewBox={'0 0 20 20'} color={'#26345E'} />
              <div className={'profile-header-label'}>{formatLink(companyWebsite)}</div>
            </div>
          )}
        </div>
        <div className={'profile-header-description'}>
          <div id={'business-description'} className={'description-content'}>
            {businessDescription}
          </div>
          <a href={'#'} id={'read-more'} onClick={expandContent}>
            Read More
          </a>
          <a href={'#'} id={'read-less'} onClick={shrinkContent}>
            Less
          </a>
        </div>
      </div>
    </div>
  );
}

ProfileHeaderContent.propTypes = {
  company: PropTypes.object.isRequired,
};
