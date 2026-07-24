import React from 'react';
import {Route, Router} from 'react-router-dom';
import {history} from './config/RouterConfiguration';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css'
import configureStore from "./config/StoreConfiguration"
import App from './ui/App';

const store = configureStore();

const root = createRoot(document.getElementById('root'));

root.render(
    <Provider store={store}>
        <Router history={history}>
            <Route path="/" component={App}/>
        </Router>
    </Provider>
);