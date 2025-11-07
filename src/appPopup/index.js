import '../common/index.css';

import React from 'react';
import {createRoot} from 'react-dom/client';

import {App} from './App.js';
import {ContextWrapper} from './ContextWrapper.js';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <ContextWrapper>
    <App />
  </ContextWrapper>,
);
