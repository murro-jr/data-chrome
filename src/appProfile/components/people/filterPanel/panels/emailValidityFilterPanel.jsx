import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Popup} from '../../../popup/popup.jsx';
import {FilterPanelList} from '../filterPanelList.jsx';

const items = ['Validated', 'Probable'];

export function EmailValidityFilterPanel({filters, handleClose, handleFetch}) {
  const [emailValidity, setEmailValidity] = useState(filters.emailValidity || []);

  useEffect(() => {
    setEmailValidity(filters.emailValidity || []);
  }, [filters]);

  const handleClear = () => {
    if (!emailValidity.length) {
      return;
    }

    const newFilters = {...filters};
    delete newFilters.emailValidity;

    handleFetch(newFilters);
  };

  const handleSelect = (item) => {
    const newEmailValidity = new Set(emailValidity);

    if (emailValidity.includes(item)) {
      newEmailValidity.delete(item);
    } else {
      newEmailValidity.add(item);
    }

    const newFilters = {...filters, emailValidity: [...newEmailValidity]};
    handleFetch(newFilters);
  };

  return (
    <Popup
      titleClassName={'email-validity-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={'Select email validity'}
      noLineSeparator
    >
      <FilterPanelList handleSelect={handleSelect} items={items} selectedItems={emailValidity} />
    </Popup>
  );
}

EmailValidityFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};
