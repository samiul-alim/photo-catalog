import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router'
import store from './store'
import { appInit } from './actions'
import App from './components/app'

import './index.css'

store.dispatch(appInit())

createRoot(document.querySelector('#root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
)
