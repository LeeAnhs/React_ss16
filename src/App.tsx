import SubjectList from "./component/Ex01_SubjectList"
import LoginStatus from "./component/Ex2_LoginStatus"
import ButtonDemo from "./component/Ex3"
import ClickCounter from "./component/Ex4_ClickCounter"
import UserForm from "./component/Ex5_UserFrom"
import ThemeSwitcher from "./component/Ex6_ThemeSwitcher"
import Web from "./component/Ex7,8,9"
function App() {
  return (
    <>
      <SubjectList />
      <hr style={{ margin: '40px 0' }} />
      <LoginStatus />
      <hr style={{ margin: '40px 0' }} />
      <ButtonDemo />
      <hr style={{ margin: '40px 0' }} />
      <ClickCounter />
      <hr style={{ margin: '40px 0' }} />
      <UserForm />
      <hr style={{ margin: '40px 0' }} />
      <ThemeSwitcher />
      <hr style={{ margin: '40px 0' }} />
      <Web />

    </>
  )
}

export default App;
