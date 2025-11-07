import './profileHeaderContent.css';

import {Prompt} from '../../prompt/prompt.jsx';
import {AccountType} from '../../../constants/accountType.js';
import PropTypes from 'prop-types';

export function PromptedIcon({promptMessage, parentId, children, accountType}) {
  if (accountType === AccountType.FREE) {
    return children;
  }

  return (
    <Prompt
      disabled={accountType === AccountType.FREE}
      popupPosition="bottom"
      promptClassName={`contact-tooltip`}
      parentId={parentId}
      promptMessage={promptMessage}
      onHover
    >
      {children}
    </Prompt>
  );
}

PromptedIcon.propTypes = {
  promptMessage: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  parentId: PropTypes.string.isRequired,
  accountType: PropTypes.string.isRequired,
};
