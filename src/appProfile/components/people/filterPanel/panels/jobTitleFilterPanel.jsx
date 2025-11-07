import './jobTitleFilterPanel.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Input} from '../../../../../common/components/input/input.jsx';
import {Popup} from '../../../popup/popup.jsx';
import {Tags} from '../../../tags/tags.jsx';

export function JobTitleFilterPanel({filters, handleClose, handleFetch}) {
  const [inputValue, setInputValue] = useState('');
  const [jobTitle, setJobTitle] = useState(filters.jobTitle || []);

  useEffect(() => {
    setJobTitle(filters.jobTitle || []);
  }, [filters]);

  const handleClear = () => {
    if (!jobTitle.length) {
      return;
    }

    const newFilters = {...filters};
    delete newFilters.jobTitle;

    handleFetch(newFilters);
  };

  const handleChange = (value) => setInputValue(value);
  const handleKeyDown = ({keyCode}) => {
    if (keyCode === 13) {
      const newJobTitleValue = inputValue.trim();
      if (!newJobTitleValue) {
        return;
      }
      if (jobTitle.includes(newJobTitleValue)) {
        return;
      }

      const newJobTitle = [...jobTitle, newJobTitleValue];
      const newFilters = {...filters, jobTitle: newJobTitle};
      handleFetch(newFilters);
      setInputValue('');
    }
  };
  const handleTagClick = (value) => {
    const newJobTitle = new Set(jobTitle);
    newJobTitle.delete(value);
    const newFilters = {...filters, jobTitle: [...newJobTitle]};
    handleFetch(newFilters);
  };

  return (
    <Popup
      titleClassName={'job-title-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={'Search Job Title'}
      noLineSeparator
    >
      <p className={'job-title-header-subtitle'}>Enter single or multiple keyword(s)</p>
      <Input
        className={'job-title-input'}
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={'e.g. CEO'}
      />
      {Boolean(jobTitle.length) && (
        <Tags tagsClassName={'job-title-tags-list'} items={jobTitle} handleClick={handleTagClick} />
      )}
    </Popup>
  );
}

JobTitleFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};
