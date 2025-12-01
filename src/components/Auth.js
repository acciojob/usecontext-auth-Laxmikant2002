import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const Auth = () => {
    const { isAuthenticated, toggleAuth } = useContext(AuthContext);

    return (
        <div>
            <h2>Authentication Check</h2>
            <p>Status: {isAuthenticated ? 'Authenticated (Not a robot)' : 'Not Authenticated (Robot)'}</p>
            <label>
                <input
                    type='checkbox'
                    checked={isAuthenticated}
                    onChange={toggleAuth}
                />
                I am not a robot
            </label>
        </div>
    );
};

export default Auth;