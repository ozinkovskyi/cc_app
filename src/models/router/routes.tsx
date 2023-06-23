import SignUp from '../../pages/SignUp/SignUp'
import Login from '../../pages/Login/Login'
import { IRoute, ROUTES } from './IRoute'
import Home from '../../pages/Home/Home'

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
]

export default routes
