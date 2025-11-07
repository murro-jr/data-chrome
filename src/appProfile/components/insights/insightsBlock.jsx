import './insightsBlock.css';

import PropTypes from 'prop-types';

export function InsightsBlock({title, subtitle, points}) {
  if (points.every((i) => !i.value)) {
    return null;
  }

  return (
    <div className={'insights-block'}>
      <div className={'insights-block-title'}>{title}</div>
      {Boolean(subtitle) && <div className={'insights-block-subtitle'}>{subtitle}</div>}
      <ul className="insights-block-point-list">
        {points.map((i, j) => (
          <li key={j} className={'insights-block-point'}>
            {i.key}
          </li>
        ))}
      </ul>
    </div>
  );
}

InsightsBlock.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string.isRequired,
  points: PropTypes.arrayOf(PropTypes.object).isRequired,
};
