import './peopleLocationFilterPanel.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Button} from '../../../../../common/components/button/button.jsx';
import {Input} from '../../../../../common/components/input/input.jsx';
import {CountryList} from '../../../../constants/countryList.js';
import {Popup} from '../../../popup/popup.jsx';
import {FilterPanelCountryList} from '../filterPanelCountryList.jsx';

const countryListTarget = CountryList.filter((i) =>
  ['036', '360', '458', '554', '608', '702', '764', '704'].includes(i.code),
);
const countryListOthers = CountryList.filter(
  (i) => !['036', '360', '458', '554', '608', '702', '764', '704', '000'].includes(i.code),
);

export function PeopleLocationFilterPanel({filters, handleClose, handleFetch}) {
  const [search, setSearch] = useState('');
  const [countryBasedIn, setCountryBasedIn] = useState(filters.countryBasedIn || []);
  const [firstLocationList, setFirstLocationList] = useState(countryListTarget);
  const [secondLocationList, setSecondLocationList] = useState(countryListOthers);
  const [showSecondLocationList, setShowSecondLocationList] = useState(false);

  useEffect(() => {
    setCountryBasedIn(filters.countryBasedIn || []);
  }, [filters]);

  const handleClear = () => {
    if (!countryBasedIn.length) {
      return;
    }

    handleInputChange('');

    const newFilters = {...filters};
    delete newFilters.countryBasedIn;

    handleFetch(newFilters);
  };

  const handleSelect = (item) => {
    const newCountryBasedIn = new Set(countryBasedIn);

    if (countryBasedIn.includes(item)) {
      newCountryBasedIn.delete(item);
    } else {
      newCountryBasedIn.add(item);
    }

    const newFilters = {...filters, countryBasedIn: [...newCountryBasedIn]};
    handleFetch(newFilters);
  };

  const handleInputChange = (value) => {
    setSearch(value);
    const newFirstLocationList = countryListTarget.filter((i) => i.name.includes(value));
    setFirstLocationList(newFirstLocationList);

    const newSecondLocationList = countryListOthers.filter((i) => i.name.includes(value));
    setSecondLocationList(newSecondLocationList);
  };

  const handleAlsoBasedInClick = () => setShowSecondLocationList(!showSecondLocationList);

  return (
    <Popup
      titleClassName={'people-location-header-title'}
      handleLeftBtnClick={handleClear}
      handleClose={handleClose}
      leftBtnTitle={'Clear'}
      leftBtnClassName={'clear-filter'}
      title={`Select people's country`}
      noLineSeparator
    >
      <div className={'people-location-input-block'}>
        <img src={'/images/icons/magnifier.svg'} />
        <Input
          className={'people-location-input'}
          value={search}
          onChange={handleInputChange}
          placeholder={'Search country'}
        />
      </div>
      <FilterPanelCountryList handleSelect={handleSelect} items={firstLocationList} selectedItems={countryBasedIn} />
      <Button className={'people-location-second-list-btn'} text={'Also based in'} onClick={handleAlsoBasedInClick}>
        <img src={'/images/icons/chevron-right.svg'} />
      </Button>
      {showSecondLocationList && (
        <FilterPanelCountryList handleSelect={handleSelect} items={secondLocationList} selectedItems={countryBasedIn} />
      )}
    </Popup>
  );
}

PeopleLocationFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleFetch: PropTypes.func.isRequired,
};
