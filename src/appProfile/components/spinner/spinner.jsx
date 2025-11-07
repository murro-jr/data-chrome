'use client';
import './spinner.css';

export const Spinner = () => {
  return (
    <div className={'wrapper_loading_search'}>
      <div className={'wrapper_preloader'}>
        <div className={'loader'} />
      </div>
    </div>
  );
};
