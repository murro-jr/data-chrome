import './tags.css';

import PropTypes from 'prop-types';
import {useContextSelector} from 'use-context-selector';

import {Context} from '../../ContextWrapper';
import {Prompt} from '../prompt/prompt';

export function Tags({tagsClassName, items, handleClick}) {
  const popupActive = useContextSelector(Context, (c) => c.popupActive);

  const onClick = (item) => {
    if (handleClick) {
      handleClick(item);
    }
  };

  return (
    <div className={`tags-wrapper ${tagsClassName}`}>
      {items.map((i, j) => (
        <div
          className={`tag-item ${popupActive && 'popup-active'} ${Boolean(handleClick) ? 'tag-item-clickable' : ''}`}
          key={j}
          onClick={() => onClick(i)}
        >
          <Prompt
            popupPosition="bottom"
            childrenClassName={'tag-text'}
            promptClassName={`tag-tooltip`}
            parentId={`prompt-tag-${j}`}
            promptMessage={i}
            onHover
          >
            {i}
          </Prompt>
        </div>
      ))}
    </div>
  );
}

Tags.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  handleClick: PropTypes.func,
};
