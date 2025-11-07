import './profileDataRow.css';

import PropTypes from 'prop-types';

import {Tags} from '../tags/tags.jsx';

export function ProfileDataRowTags({title, items, className}) {
  if (!Boolean(items?.length)) {
    return null;
  }

  return (
    <div className={`profile-data-row ${className}`}>
      <div className={`profile-data-row-title`}>{title}</div>
      <Tags items={items} />
    </div>
  );
}

ProfileDataRowTags.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
};
