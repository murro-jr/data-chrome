import './creatable.css';

import PropTypes from 'prop-types';
import CreatableSelect from 'react-select/creatable';

export function Creatable({selectedValues, handleCreateOption, handleSelect, options, placeholder}) {
  const createStyle = {
    control: (provided) => ({
      ...provided,
      borderRadius: '50px',
      border: '1px solid rgba(128, 128, 131, 1)',
      paddingLeft: '10px',
    }),
    placeholder: (provided) => ({
      ...provided,
      fontSize: '14px',
      fontWeight: '700',
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: 'none',
    }),
  };

  return (
    <CreatableSelect
      isMulti
      isClearable
      controlShouldRenderValue
      styles={createStyle}
      options={options}
      placeholder={placeholder}
      onChange={handleSelect}
      onCreateOption={handleCreateOption}
      value={selectedValues}
      createOptionPosition={'first'}
      formatCreateLabel={(value) => {
        return value.trim().length && options.every((i) => i.label !== value) ? (
          <span>{`+ Create list “${value}”`}</span>
        ) : null;
      }}
    />
  );
}

Creatable.propTypes = {
  selectedValues: PropTypes.array.isRequired,

  options: PropTypes.array.isRequired,
  placeholder: PropTypes.string,

  handleSelect: PropTypes.func.isRequired,
  handleCreateOption: PropTypes.func.isRequired,
};
