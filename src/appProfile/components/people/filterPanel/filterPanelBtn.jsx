import './filterPanelBtn.css';

import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

import {Button} from '../../../../common/components/button/button.jsx';

export function FilterPanelBtn({type, enabled, text, filters, handleOpenPanel}) {
  const [count, setCount] = useState(filters[type]?.length || 0);

  useEffect(() => {
    const newCount = filters[type]?.length || 0;
    if (count !== newCount) {
      setCount(newCount);
    }
  }, [filters]);

  return (
    <Button
      enabled={enabled}
      className={`filter-panel-btn ${count ? 'filter-panel-btn-active' : ''}`}
      onClick={() => handleOpenPanel(type)}
    >
      <div>{text}</div>
      {Boolean(count) && <div className={'filter-panel-btn-count'}>{count}</div>}
    </Button>
  );
}

FilterPanelBtn.propTypes = {
  enabled: PropTypes.bool.isRequired,
  text: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  filters: PropTypes.object.isRequired,
  handleOpenPanel: PropTypes.func.isRequired,
};
