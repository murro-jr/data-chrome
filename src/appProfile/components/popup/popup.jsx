import './popup.css';

import PropTypes from 'prop-types';

import {Button} from '../../../common/components/button/button.jsx';

export function Popup({
  title,
  titleClassName,
  handleClose,
  leftBtnTitle,
  leftBtnClassName,
  handleLeftBtnClick,
  rightBtnEnabled,
  rightBtnTitle,
  rightBtnClassName,
  handleRightBtnClick,
  verticalAlign,
  children,
  noLineSeparator,
}) {
  return (
    <div className={'popup-wrapper'}>
      <div className={'popup-container'}>
        <div className={'popup-title-block'}>
          <div className={`popup-title ${titleClassName}`}>{title}</div>
          <img alt={'close-btn'} className={'popup-close'} onClick={handleClose} src="/images/icons/close-x.svg" />
        </div>

        {!noLineSeparator && <div className={'popup-line-separator'} />}
        <div>{children}</div>

        {verticalAlign ? (
          <div className={'popup-btn-vertical-align-block'}>
            {rightBtnTitle ? (
              <Button
                className={rightBtnClassName}
                enabled={rightBtnEnabled ?? true}
                text={rightBtnTitle}
                onClick={handleRightBtnClick}
              />
            ) : null}
            <Button className={leftBtnClassName} text={leftBtnTitle} onClick={handleLeftBtnClick} />
          </div>
        ) : (
          <div className={'popup-btn-block'}>
            <Button className={leftBtnClassName} text={leftBtnTitle} onClick={handleLeftBtnClick} />
            {rightBtnTitle ? (
              <Button
                className={rightBtnClassName}
                enabled={rightBtnEnabled ?? true}
                text={rightBtnTitle}
                onClick={handleRightBtnClick}
              />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

Popup.propTypes = {
  title: PropTypes.string.isRequired,
  leftBtnTitle: PropTypes.string.isRequired,
  rightBtnTitle: PropTypes.string,
  rightBtnEnabled: PropTypes.bool,
  verticalAlign: PropTypes.bool,

  handleClose: PropTypes.func.isRequired,
  handleLeftBtnClick: PropTypes.func.isRequired,
  handleRightBtnClick: PropTypes.func,
};
