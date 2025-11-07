import './exportOptionsPopup.css';

import PropTypes from 'prop-types';
import {useState} from 'react';

import {ExportOptions} from '../../../constants/exportOptions.js';

export function ExportOptionsPopup({className, handleDefaultExportClick, handleLeadEngagementClick}) {
  const [hoveredOption, setHoveredOption] = useState(ExportOptions.HUBSPOT);
  const [hoveredState, setHoveredState] = useState(false);

  const handleHover = (option) => {
    if (option === hoveredOption) {
      setHoveredState(!hoveredState);
    } else {
      setHoveredOption(option);
      setHoveredState(true);
    }
  };

  return (
    <div className={`export-popup-options-wrapper ${className}`}>
      <div
        className={'export-popup-option'}
        onMouseEnter={() => handleHover(ExportOptions.HUBSPOT)}
        onMouseLeave={() => handleHover(ExportOptions.HUBSPOT)}
        onClick={() => handleDefaultExportClick(ExportOptions.HUBSPOT)}
      >
        {hoveredOption === ExportOptions.HUBSPOT && hoveredState ? (
          <img alt={'hs-btn'} src="/images/icons/export-hubspot-active.svg" />
        ) : (
          <img alt={'hs-btn'} src="/images/icons/export-hubspot.svg" />
        )}
        <div className={'export-label'}>Export to Hubspot</div>
      </div>
      <div
        className={'export-popup-option'}
        onMouseEnter={() => handleHover(ExportOptions.SALESFORCE)}
        onMouseLeave={() => handleHover(ExportOptions.SALESFORCE)}
        onClick={() => handleDefaultExportClick(ExportOptions.SALESFORCE)}
      >
        {hoveredOption === ExportOptions.SALESFORCE && hoveredState ? (
          <img alt={'sf-btn'} src="/images/icons/export-salesforce-active.svg" />
        ) : (
          <img alt={'sf-btn'} src="/images/icons/export-salesforce.svg" />
        )}
        <div className={'export-label'}>Export to Salesforce</div>
      </div>
      <div
        className={'export-popup-option'}
        onMouseEnter={() => handleHover(ExportOptions.CSV)}
        onMouseLeave={() => handleHover(ExportOptions.CSV)}
        onClick={() => handleDefaultExportClick(ExportOptions.CSV)}
      >
        {hoveredOption === ExportOptions.CSV && hoveredState ? (
          <img alt={'csv-btn'} src="/images/icons/export-csv-active.svg" />
        ) : (
          <img alt={'csv-btn'} src="/images/icons/export-csv.svg" />
        )}
        <div className={'export-label'}>Export to CSV</div>
      </div>
      {Boolean(true) && (
        <div
          className={'export-popup-option'}
          onMouseEnter={() => handleHover(ExportOptions.LEAD_ENGAGEMENT)}
          onMouseLeave={() => handleHover(ExportOptions.LEAD_ENGAGEMENT)}
          onClick={handleLeadEngagementClick}
        >
          {hoveredOption === ExportOptions.LEAD_ENGAGEMENT && hoveredState ? (
            <img alt={'ac-btn'} src="/images/icons/export-lead-engagement-active.svg" />
          ) : (
            <img alt={'ac-btn'} src="/images/icons/export-lead-engagement.svg" />
          )}
          <div className={'export-label'}>Export to Lead Engagement</div>
        </div>
      )}
    </div>
  );
}

ExportOptionsPopup.propTypes = {
  handleCSVExportClick: PropTypes.func.isRequired,
  handleLeadEngagementClick: PropTypes.func.isRequired,
};
