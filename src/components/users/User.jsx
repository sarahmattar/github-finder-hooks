import React, { useEffect, Fragment, useContext } from 'react';
import { Link, useParams } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
	faCheckCircle,
	faTimesCircle,
} from '@fortawesome/free-solid-svg-icons';
import GithubContext from '../../context/github/githubContext';

import Spinner from '../layout/Spinner';
import Repos from '../repos/Repos';

const User = () => {
	const { login: loginParam } = useParams();
	//establish context and then destructure
	const githubContext = useContext(GithubContext);
	const { getUser, loading, user, repos, getUserRepos } = githubContext;

	//useEffect hook replaces the lifecycle method for componentDidMount().
	useEffect(() => {
		getUser(loginParam);
		getUserRepos(loginParam);
		// getUser/getUserRepos are recreated on every GithubState render, so
		// listing them would refetch in a loop. Refetch only when the URL changes.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [loginParam]);

	const {
		name,
		avatar_url,
		location,
		bio,
		blog,
		login,
		html_url,
		followers,
		following,
		public_repos,
		public_gists,
		hireable,
		company,
	} = user;

	if (loading) return <Spinner />;

	return (
		<Fragment>
			<Link to='/' className='btn btn-light'>
				Back to Search
			</Link>
			Hireable: {'  '}{' '}
			{hireable ? (
				<FontAwesomeIcon
					icon={faCheckCircle}
					className='text-success'
				/>
			) : (
				<FontAwesomeIcon icon={faTimesCircle} className='text-danger' />
			)}
			<div className='card grid-2'>
				<div className='all-center'>
					<img
						src={avatar_url}
						className='round-img'
						style={{ width: '150px' }}
						alt='Avatar for User'
					/>
					<h1>{name}</h1>
					<p>Location: {location}</p>
				</div>
				<div>
					{bio && (
						<Fragment>
							<h3>Bio</h3>
							<p>{bio}</p>
						</Fragment>
					)}
					<a href={html_url} className='btn btn-dark my-1'>
						Visit GitHub Profile
					</a>
					<ul>
						<li>
							{login && (
								<Fragment>
									<strong>Username: {login}</strong>
								</Fragment>
							)}
						</li>
						<li>
							{company && (
								<Fragment>
									<strong>Company: {company}</strong>
								</Fragment>
							)}
						</li>
						<li>
							{blog && (
								<Fragment>
									<strong>Website: {blog}</strong>
								</Fragment>
							)}
						</li>
					</ul>
				</div>
			</div>
			<div className='card text-center'>
				<div className='badge badge-primary'>
					Followers: {followers}
				</div>
				<div className='badge badge-success'>
					Following: {following}
				</div>
				<div className='badge badge-light'>
					Public Repos: {public_repos}
				</div>
				<div className='badge badge-dark'>
					Public Gists: {public_gists}
				</div>
			</div>
			<Repos repos={repos} />
		</Fragment>
	);
};

export default User;
