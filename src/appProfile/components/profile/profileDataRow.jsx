import './profileDataRow.css';

import PropTypes from 'prop-types';

export function ProfileDataRow({title, text}) {
  if (!Boolean(text)) {
    return null;
  }

  return (
    <div className={'profile-data-row'}>
      <div className={'profile-data-row-title'}>{title}</div>
      <div className={'profile-data-row-text'}>{text}</div>
    </div>
  );
}

ProfileDataRow.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string,
};
