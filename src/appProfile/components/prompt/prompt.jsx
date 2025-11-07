'use client';
import './prompt.css';

import PropTypes from 'prop-types';
import React, {useEffect, useState} from 'react';
import ReactDOM from 'react-dom';
import {Tooltip} from 'react-tooltip';

export const Prompt = ({
  children,
  popupPosition = 'top',
  parentId,
  promptMessage,
  promptClassName,
  childrenClassName,
  handleClick,
  onHover = false,
  childrenStyles,
  disabled,
  show = false,
  iconImg,
  iconClassName,
}) => {
  const [shown, setShown] = useState(show);

  const listener = ({target}) => {
    setShown(false);
    window.removeEventListener('click', listener);
  };

  const handleMouseEnter = (e) => {
    e.stopPropagation();
    setShown(!shown);
    setTimeout(() => window.addEventListener('click', listener), 100);
  };
  useEffect(() => () => window.removeEventListener('click', listener), []);

  const tooltipContainer = typeof document !== 'undefined' ? document.getElementById('tooltip-container') : null;

  return (
    <>
      {children ? (
        <div
          id={parentId}
          className={childrenClassName}
          style={childrenStyles}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={listener}
        >
          {children}
        </div>
      ) : (
        <div
          className={`prompt_icon ${iconClassName}`}
          id={parentId}
          onClick={!onHover ? handleMouseEnter : () => ''}
          onMouseEnter={onHover ? handleMouseEnter : () => ''}
          onMouseLeave={onHover ? listener : () => ''}
        >
          <img
            src={iconImg ? iconImg : '/images/icons/info-circle.svg'}
            alt="info-icon"
            className={`info-icon info_icon`}
          />
        </div>
      )}

      {tooltipContainer &&
        ReactDOM.createPortal(
          <Tooltip
            anchorSelect={`#${parentId}`}
            isOpen={disabled ? false : shown}
            style={{
              padding: 0,
              background: 'none',
              zIndex: 501,
            }}
            noArrow
            place={popupPosition}
            opacity={1}
          >
            <div className={`prompt_popup tooltip-prompt ${promptClassName}`}>
              <span className={`prompt_text`}>{promptMessage}</span>
            </div>
          </Tooltip>,
          tooltipContainer,
        )}
    </>
  );
};

Prompt.propTypes = {
  parentId: PropTypes.string.isRequired,
  popupPosition: PropTypes.oneOf(['top', 'right', 'bottom', 'left']),
  promptMessage: PropTypes.string,
  promptClassName: PropTypes.string,
  onHover: PropTypes.bool,
  disabled: PropTypes.bool,
};
