import './login.css';

import {Button} from '../../../common/components/button/button.jsx';
import {CLIENT_URL} from '../../../common/constants/env.js';
import {openLink} from '../../../common/util/helpers.js';

export function Login() {
  const redirect2login = () => openLink({href: `${CLIENT_URL}/login`});

  return (
    <div className="login-container">
      <div className="login-welcome">Welcome Back!</div>
      <div className="login-no-account">
        Don't have an account yet?{' '}
        <a className="login-signup" href={`${CLIENT_URL}/signup`} target={'_blank'} rel="noreferrer">
          Sign up here
        </a>
      </div>
      <Button className={'login-email'} onClick={redirect2login}>
        Login with email
        <img className="login-open-external" src="/images/icons/open-external.svg" alt={'email-btn'} />
      </Button>
      <div className="login-continue">or continue with work email</div>
      <Button className={'login-google'} onClick={redirect2login}>
        <img className="login-icon" src="/images/icons/google.svg" alt={'google-btn'} />
        Google
      </Button>
      <Button className={'login-office'} onClick={redirect2login}>
        <img className="login-icon" src="/images/icons/office-365.svg" alt={'ms-btn'} />
        Office 365
      </Button>
    </div>
  );
}
