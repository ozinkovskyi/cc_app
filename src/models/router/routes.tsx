import RecoveryPass from '../../pages/RecoveryPass'
import ForgotPass from '../../pages/ForgotPass'
import SignUp from '../../pages/SignUp/SignUp'
import Login from '../../pages/Login/Login'
import { IRoute, ROUTES } from './IRoute'
import Home from '../../pages/Home'

const routes: IRoute[] = [
   {
      path: ROUTES.HOME,
      component: Home,
      exact: true,
   },
   {
      path: ROUTES.LOGIN,
      component: Login,
   },
   {
      path: ROUTES.SIGNUP,
      component: SignUp,
   },
   {
      path: ROUTES.FORGOT_PASS,
      component: ForgotPass,
   },
   {
      path: ROUTES.RECOVERY_PASS,
      component: RecoveryPass,
   },
]

export default routes
