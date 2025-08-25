import React from 'react';
import '../style/Ex2_LoginStatus.css';

interface State {
  isLoggedIn: boolean;
}

class LoginStatus extends React.Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false
    };
  }

  handleToggle = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn
    }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div className="login-status-container">
        <div className="login-status-box">
          <div className="login-status-message">
            {isLoggedIn ? (
              <>
                <span className="icon" role="img" aria-label="check">✅</span>
                <span><b>Xin chào, User!</b></span>
              </>
            ) : (
              <>
                <span className="icon" role="img" aria-label="lock">🔒</span>
                <span><b>Vui lòng đăng nhập để tiếp tục.</b></span>
              </>
            )}
          </div>
          <button
            className="login-status-btn"
            onClick={this.handleToggle}
          >
            {isLoggedIn ? 'Đăng xuất' : 'Đăng nhập'}
          </button>
        </div>
                <div >
          <button onClick={this.handleToggle}>
            Toggle trạng thái 
          </button>
        </div>
      </div>
      
    );
  }
}

export default LoginStatus;