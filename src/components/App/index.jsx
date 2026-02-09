import React from "react";
import { Routes, Route } from "react-router-dom";

import Navigation from "../Navigation";
import LandingPage from "../Landing/LandingPage";
import SignInPage from "../SignIn/SignInPage"
import SignUpPage from "../SignUp/SignUp";
import PasswordForgetPage from "../PasswordForget/PasswordForgetPage";
import HomePage from "../Home/HomePage";
import AccountPage from "../Account/AccountPage";
import AdminPage from "../Admin/AdminPage";

import * as ROUTES from '../../constants/routes'

const App = () => (
  <>
    <Navigation />
    <hr />

    <Routes>
      <Route path={ROUTES.LANDING} element={<LandingPage />} />
      <Route path={ROUTES.SIGN_IN} element={<SignInPage />} />
      <Route path={ROUTES.SIGN_UP} element={<SignUpPage />} />
      <Route
        path={ROUTES.PASSWORD_FORGET}
        element={<PasswordForgetPage />}
      />
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />
      <Route path={ROUTES.ADMIN} element={<AdminPage />} />
    </Routes>
  </>
);

export default App;

