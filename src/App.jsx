import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import GithubState from './context/github/GithubState';
import AlertState from './context/alert/AlertState';

import Home from './components/pages/Home';
import About from './components/pages/About';
import NotFound from './components/pages/NotFound';
import Navbar from './components/layout/Navbar';
import Alert from './components/layout/Alert';
import User from './components/users/User';

const App = () => {
	return (
		<GithubState>
			<AlertState>
				<Router>
					<div className='app'>
						<Navbar title='GitHub Finder' icon={faGithub} />
						<div className='container'>
							<Alert />
							<Routes>
								<Route path='/' element={<Home />} />
								<Route path='/about' element={<About />} />
								<Route path='/user/:login' element={<User />} />
								<Route path='*' element={<NotFound />} />
							</Routes>
						</div>
					</div>
				</Router>
			</AlertState>
		</GithubState>
	);
};

export default App;
